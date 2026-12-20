// Checks two things about the search box on a built copy of the site (BL-17581):
//
// 1. Closing the search dialog leaves the reader where they were on the page, also after they
//    scrolled since the dialog was last open. @docsearch/modal 5.2.0 scrolled back to where the
//    dialog was first opened; patches/@docsearch__modal@5.2.0.patch fixes that.
//
// 2. Ask AI shows an answer without the red "Chat error" box when Algolia's Agent Studio
//    replies with its search and its answer in one step. DocSearch 4 took such a reply for a
//    finished browser-side tool call and sent the whole conversation to Algolia again. That
//    second request ended with the assistant's answer, so Algolia refused it with HTTP 422 and
//    the page showed "Chat error: Conversation must end with a user message or resolved tool
//    results" above the good answer.
//
// Every Agent Studio request is answered here, so nothing reaches Algolia's AI. Keyword search
// still goes to Algolia. A second request is answered with the 422 that Algolia gives. So the
// check tests how DocSearch handles such a reply, not whether Algolia's real replies still
// take this form.
//
// Usage: pnpm build, then `pnpm serve` in another terminal, then
//   pnpm check-search [site url, default http://localhost:3000]
// Exits 1 when closing search moves the page, or when Ask AI sends more than one request,
// shows the red box, or shows no answer.
import { setTimeout as sleep } from "node:timers/promises";
import puppeteer from "puppeteer";

const siteUrl = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const answer =
  "Talking Books let readers hear the text read aloud while each sentence is highlighted.";

// One step that holds both the server-side search and the answer, in the AI SDK 5 UI message
// stream that Agent Studio sends with compatibilityMode=ai-sdk-5.
const oneStepReply = [
  { type: "start", messageId: "m1" },
  { type: "start-step" },
  { type: "tool-input-start", toolCallId: "call_1", toolName: "algolia_search_index" },
  {
    type: "tool-input-available",
    toolCallId: "call_1",
    toolName: "algolia_search_index",
    input: { query: "talking books" },
  },
  {
    type: "tool-output-available",
    toolCallId: "call_1",
    output: { hits: [{ url: `${siteUrl}/talking-books/`, title: "Talking Books" }] },
  },
  { type: "text-start", id: "t1" },
  { type: "text-delta", id: "t1", delta: answer },
  { type: "text-end", id: "t1" },
  { type: "finish-step" },
  { type: "finish" },
];

const cors = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "*",
  "access-control-allow-methods": "POST, OPTIONS",
};

const browser = await puppeteer.launch();
const failures = [];
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  await page.setRequestInterception(true);
  const lastRoles = [];
  page.on("request", (request) => {
    if (!/\/agent-studio\/.*\/completions/.test(request.url())) {
      request.continue();
      return;
    }
    if (request.method() === "OPTIONS") {
      request.respond({ status: 204, headers: cors });
      return;
    }
    const messages = JSON.parse(request.postData() || "{}").messages || [];
    const lastRole = messages.at(-1)?.role;
    lastRoles.push(lastRole);
    if (lastRole !== "user") {
      request.respond({
        status: 422,
        headers: cors,
        contentType: "application/json",
        body: JSON.stringify({
          message: "Conversation must end with a user message or resolved tool results",
        }),
      });
      return;
    }
    request.respond({
      status: 200,
      headers: {
        ...cors,
        "content-type": "text/event-stream",
        "x-vercel-ai-ui-message-stream": "v1",
      },
      body:
        oneStepReply.map((part) => `data: ${JSON.stringify(part)}\n\n`).join("") +
        "data: [DONE]\n\n",
    });
  });

  await page.goto(`${siteUrl}/talking-books/`, { waitUntil: "networkidle0" });

  const openSearch = async () => {
    await page.click(".DocSearch-Button");
    return page.waitForSelector(".DocSearch-Modal input");
  };
  const openAndCloseSearch = async () => {
    await openSearch();
    await page.keyboard.press("Escape");
    await page.waitForSelector(".DocSearch-Modal", { hidden: true });
  };
  await openAndCloseSearch();
  // Two positions, so that the check also fails when only the second opening reads where the
  // reader is.
  for (const readingAt of [2000, 3000]) {
    await page.evaluate((y) => window.scrollTo(0, y), readingAt);
    const before = await page.evaluate(() => window.scrollY);
    await openAndCloseSearch();
    // The dialog scrolls the page back as it closes, in the frame after it goes.
    await sleep(500);
    const after = await page.evaluate(() => window.scrollY);
    if (after !== before) {
      failures.push(`Closing search moved the page from ${before} px to ${after} px`);
    }
  }

  const input = await openSearch();
  await input.type("talking books");
  // The first row of the results is the Ask AI row.
  await page.waitForFunction(
    () => /Ask AI/i.test(document.querySelector(".DocSearch-Modal")?.textContent ?? ""),
    { timeout: 15000 }
  );
  await input.press("Enter");
  await page
    .waitForFunction((text) => document.body.innerText.includes(text), { timeout: 15000 }, answer)
    .catch(() => failures.push("Ask AI did not show the answer"));
  // Give DocSearch time to send a second request, as DocSearch 4 did straight after the answer.
  await sleep(5000);

  const text = await page.evaluate(() => document.body.innerText);
  if (/Chat error|Conversation must end/i.test(text)) {
    failures.push('Ask AI showed the red "Chat error" box');
  }
  if (lastRoles.length !== 1) {
    failures.push(
      `Ask AI sent ${lastRoles.length} requests to Agent Studio (last message roles: ${lastRoles.join(", ")}), where it should send 1`
    );
  }
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(`Search check FAILED on ${siteUrl}:\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log(
  `Search check passed on ${siteUrl}: closing search keeps the reading position, and Ask AI sends one request and shows the answer with no error box.`
);
