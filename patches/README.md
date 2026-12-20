# Patches

This directory contains patches for npm packages that are automatically applied during `pnpm install` using pnpm's native `patchedDependencies` support.

## @docusaurus/utils

**File**: `@docusaurus__utils@3.10.2.patch`

**Purpose**:
1. Forces Docusaurus' markdown image `urlLoaderLimit` to `0`, so markdown images are emitted as regular asset files instead of inline `data:image` blobs.

**Why**:

Algolia's crawler can reject records when the page HTML becomes too large. Docusaurus was inlining markdown images into the rendered HTML, which inflated records enough to trip that limit. This patch keeps those images as normal asset URLs.

**Implementation note**:

The published `@docusaurus/utils` package only ships the compiled webpack helper in `lib/webpackUtils.js`, so that is the file patched here even though the corresponding upstream Docusaurus source lives in its webpack utils source file.

This native pnpm patch is referenced from `pnpm-workspace.yaml` under `patchedDependencies`.

**Maintenance**: This patch will need to be recreated if/when `@docusaurus/utils` is upgraded to a version that doesn't include this fix upstream.

## @docsearch/modal

**File**: `@docsearch__modal@5.2.0.patch`

**Purpose**: Makes the search dialog leave the reader where they were on the page when it closes.

**Why**:

`DocSearchModal` and `DocSearchAskAiModal` read `window.scrollY` once, when they first mount, and hand it to the dialog, which scrolls back to it on close. `@docsearch/docusaurus-adapter` keeps them mounted between openings, so after the reader scrolls and opens search again, closing it jumps the page back to where search was first opened. The patch reads the scroll position again each time the dialog opens (`isModalActive` changes). 5.3.0 still has the fault.

**Maintenance**: Recreate or drop this patch when `@docsearch/modal` is upgraded. `pnpm check-search` fails when the fault is back.

These patches can be regenerated with `pnpm patch` and `pnpm patch-commit`.
