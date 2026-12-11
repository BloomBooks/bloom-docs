import React from "react";
import SearchBar from "@theme-original/SearchBar";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

// The assistant in themeConfig.algolia.askAi is an Algolia Agent Studio agent, and DocSearch only
// talks to Agent Studio when askAi has `agentStudio: true`. Docusaurus's config schema for askAi
// has no `agentStudio` key, so it is added here, where SearchBar's props override the config.
export default function SearchBarWrapper(props: Record<string, unknown>) {
  const { siteConfig } = useDocusaurusContext();
  const askAi = (siteConfig.themeConfig.algolia as { askAi?: object }).askAi;
  return (
    <SearchBar {...props} askAi={{ ...askAi, agentStudio: true }} />
  );
}
