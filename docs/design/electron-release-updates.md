# Electron releases and updates

[English](electron-release-updates.md) | [简体中文](electron-release-updates.zh-CN.md)

## Goal

Automatically merge the fork parent's main branch into italian weekly, publish
Qwen Code for both Mac architectures, and offer signed application updates.

## Release pipeline

The scheduled workflow runs every Monday at 04:23 UTC and can also be dispatched
manually. Its copy on the fork's default main branch activates GitHub scheduling;
all source and merge operations target italian. Only luca-saggese/qwen-code-it
can run the workflow. The parent is QwenLM/qwen-code, verified via GitHub.

Preflight requires UPSTREAM_SYNC_TOKEN, CSC_LINK, CSC_KEY_PASSWORD, APPLE_ID,
APPLE_APP_SPECIFIC_PASSWORD and APPLE_TEAM_ID repository Actions secrets. No
credential is committed. UPSTREAM_SYNC_TOKEN is a fine-grained GitHub token
limited to this repository with Contents and Workflows read/write permissions.
The sync checkout uses it because the automatic token cannot push upstream
workflow changes; publication uses the automatic token. A normal merge preserves
fork customizations; conflicts abort without pushing. If upstream is already merged and the current desktop
version has a published release, scheduled runs stop. Missing releases retry
failed builds; manual force releases also build without upstream changes.

Each build increments the independent Electron patch version in its manifest and
lockfile, commits it, and pushes italian without force. Matrix jobs build the
exact resulting commit on native x64 and arm64 macOS runners. They verify tests,
workflow contracts, repository build and bundle, then sign and notarize
DMG and ZIP artifacts. The packaged app smoke checks the menu, Italian UI and
update shutdown handoff. Publishing requires both matrix jobs to pass and both
architecture feeds to exist. Assets upload to a draft before it becomes the
latest public release. Failure publishes no release; a failed build may
leave an incremented source version that the next run retries.

Tags use electron-vX.Y.Z; desktop versions are independent of the bundled CLI.
Each architecture has a static Squirrel JSON feed containing currentRelease and
an immutable ZIP URL, SHA-256 and size. GitHub latest points to the fully built
desktop release. No external update server or runtime update dependency is needed.

Type and translation completeness checks are advisory in the desktop workflow:
failures emit a warning and do not prevent publication. Electron Web Shell
declaration builds use TypeScript --noCheck via QWEN_ELECTRON_BUILD=true; explicit
typecheck commands and the main CI still perform strict checks. Desktop releases remain gated by compilation, Electron
tests, packaged smoke checks, signing and notarization. Missing localized text
can fall back to English without requiring catalog completion for every release.

A separate Ubuntu workflow listens for completed release runs and retries only
unstarted macOS builds whose check annotations confirm hosted runner acquisition
failure. It waits five minutes and permits at most three retries (four total
attempts), checking that no manual retry has already changed the run. All other
unsuccessful jobs suppress automatic retry, including compilation, tests, signing
and manual cancellation without a runner acquisition annotation. GitHub reruns
failed jobs and their dependents, preserving successful builds and prepare outputs;
there is no new merge or version bump. The workflow uses the automatic token with
Actions write and Checks read permissions, without checking out source or executing
release artifacts. Its copy must also be installed on the default main branch.
Already completed runs are not retried retroactively.

## Application behavior

Electron defaults to the system appearance when no browser preference is saved.
The existing matchMedia change hook follows OS light/dark changes immediately;
manual light/dark choices override it, and reset restores system mode. Electron's
native theme source also follows the OS. Ordinary browser defaults are unchanged. On
macOS Electron, the default light and dark presets use neutral Mac-style colors:
a white canvas with a light gray sidebar, or an anthracite canvas with slightly
lighter panels, plus a blue accent. The initial window background matches the
canvas. Shared theme tokens cover the composer, cards, menus and portal dialogs.
Alternative presets, custom color overrides and Care Mode remain authoritative;
normal browsers retain their existing palettes. This is a fixed macOS-style
palette, not a binding to the user's system accent color or window translucency.

The app name is explicitly Qwen Code. Help contains About Qwen Code and a manual
update check. About shows the running application version and a check button.
Packaged apps check their architecture's feed once after startup. Current or
offline startup checks are quiet; manual checks report their result. Newer
versions require download consent, then offer restart after the native updater
finishes. Checks cannot start duplicate downloads or downgrade stable versions.

Electron's macOS autoUpdater validates the downloaded ZIP and Apple signature.
Before quitAndInstall, the app awaits its owned daemon shutdown and allows native
updater quit events through, preserving installer relaunch. Ordinary quit still
cleans up the daemon. Development builds do not install updates.

## Constraints and acceptance

The first distributed build and all updates require a Developer ID certificate
from the same Apple team and successful notarization. Local unsigned builds can
exercise the UI and mocked installation handoff, but cannot prove a signed
upgrade. Configure secrets before dispatching the first release. GitHub scheduling
requires the workflow on the default branch and enabled Actions.

Acceptance: weekly conflict-safe sync, gated two-architecture release, About
version/check button, startup consent, native restart handoff, and explicit
credential failures. Verify controller and feed tests, real Git merge fixtures,
workflow meta-tests, packaging and Electron smoke. A full signed install/relaunch
remains a release-environment check requiring the owner's Apple credentials.
