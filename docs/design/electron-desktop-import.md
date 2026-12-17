# Electron desktop shell import

[English](electron-desktop-import.md) | [简体中文](electron-desktop-import.zh-CN.md)

## Problem and scope

Bring the Electron shell from the adjacent `qwen-code-app` project into this
repository so the Italian branch can produce a standalone macOS application.
The existing Tauri app remains separate. No CLI, daemon protocol, or Web Shell
changes are needed.

## Implementation

Store the imported main process, daemon supervisor, supervisor tests, icon and
builder configuration under `electron/`. Use ESM and an isolated npm manifest
and lockfile, following the repository's existing standalone desktop projects.
Root scripts expose installation, launch, build and tests.

The build compiles and bundles the current checkout, copies the generated assets
and the installed native dependency closure into an ignored runtime directory,
and includes the build host's Node binary and license. Native dependencies and
Node remain outside ASAR. Build and runtime use the same Node and architecture;
only host-architecture macOS builds are supported. Node must come from a full
Node.js 22.12+ distribution with its license, such as nvm.

The main process starts a dedicated loopback daemon on an ephemeral port and
waits for its Web Shell HTML before showing a sandboxed window. It discovers the
local workspace from Qwen registrations, falling back to app data. Quitting owns
and stops only that daemon's process group. Navigation remains on the owned
origin and popups are denied.

Remove the source project's translation injection preload because Italian is
already native to this checkout. Remove its npm updater because replacing the
runtime with a published package would discard branch changes.

## Constraints and risks

The local output is an unsigned `.app`; universal builds are not configured.
Installers, signing, notarization and updates are described in
[Electron releases and updates](electron-release-updates.md). Dependencies must
already be installed from the repository lockfile. Runtime preparation copies local
build artifacts; `--skip-build` is a development option and can reuse stale
artifacts. The daemon keeps the existing trusted-loopback access model.

## Verification and acceptance

Run supervisor tests covering readiness, spawn failure, early exit, cancellation,
unexpected exit and graceful or forced process-group cleanup. Build and typecheck
the repository, package the Electron application, launch its packaged executable,
verify Italian assets are available from the owned daemon, and verify quitting
cleans up that daemon while pre-existing listeners remain available. Audit the
complete diff twice and check formatting.

Acceptance: all source and configuration live in this repository; a documented
root command produces a launchable macOS app with this branch's Web Shell and
Italian catalog, without requiring the adjacent project or a system runtime on
the destination computer.
