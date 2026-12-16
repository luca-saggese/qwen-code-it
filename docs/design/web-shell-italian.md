# Italian localization for Web Shell

[English](web-shell-italian.md) | [简体中文](web-shell-italian.zh-CN.md)

## Problem and scope

Web Shell does not offer Italian. Add `it` to the existing UI language list and
translate the web app, including settings and the independent authentication,
search, status, and diagnostic copy. CLI localization and model output language
are outside this change.

## Implementation

Use the existing catalog loader and English fallback. Register the Italian
catalog in both lazy and eager catalog maps. Display `Italiano [it]` in settings
and command completions, which already consume the shared language list.
Recognize `it`, regional tags such as `it-IT` and `it_CH`, `italian`, and `italiano`
in browser and stored language resolution. Italian uses left-to-right layout.

Keep translations in a dedicated catalog and extend existing independent copy
tables. Preserve variable interpolation, commands, technical identifiers, and
singular/plural meaning. Keep the existing settings persistence and daemon APIs. Add Italian to the
daemon’s accepted language codes so validation accepts the selected code. This
list feeds capability advertisement and both user- and workspace-scoped language
routes. Keep the CLI and model-output language lists unchanged.
Exported transcripts use the English fallback for Italian, following the existing
interactive-only locale stubs, to preserve export size limits.

Affected areas: `packages/web-shell/client/i18n*`, independent localized copy
tables, and focused localization/settings tests. Register `it` in
`packages/cli/src/serve/server/serve-features.ts` and extend the Web Shell
public language props.

## Validation and acceptance

Italian must appear in the UI language settings and command completions. Selecting
it must update the interface and survive reload through the existing settings
path. Browser language detection must accept Italian regional tags. Test lazy
loading, English fallback, interpolation, plural forms, and switching back to
English. Run focused Web Shell tests, formatting, build, and typecheck. Record
E2E steps and any environment limitations in
`.qwen/e2e-tests/italian-localization.md`.

## Decisions and risks

Reuse existing infrastructure; no new dependencies or settings. Future missing
translations continue to fall back to English. Longer Italian labels may wrap
and should be checked in settings and the composer. There are no open design
questions.
