# Electron desktop app

This directory imports the desktop shell from `qwen-code-app` into this
repository. It starts its own loopback daemon and displays the Web Shell built
from the current checkout, including the Italian locale. It does not depend on
`../qwen-code-app` or install a published Qwen CLI.

The existing Tauri app under `packages/desktop` remains available separately.

## Build and run on macOS

Install the repository dependencies using the pinned pnpm version first:

```sh
corepack pnpm install --frozen-lockfile
npm run electron:install
npm run electron:build
open "electron/dist/mac-arm64/Qwen Code.app"
```

The output is `electron/dist/mac-arm64/Qwen Code.app` on Apple Silicon and
`electron/dist/mac/Qwen Code.app` on Intel. The build targets the current Mac's
architecture. Universal builds and cross compilation are not configured.

Use a Node.js 22.12+ distribution with its `LICENSE` file next to the installation's
`bin` directory, such as an nvm installation. The build includes that Node binary
and its license, the local CLI bundle, Web Shell assets, and the installed native
runtime dependencies. The resulting app runs without a system Node or Qwen
installation. Runtime files are outside ASAR so native modules can load normally.

To run the imported shell without packaging, after preparing the runtime:

```sh
npm --prefix electron run prepare:runtime
npm run electron:start
```

To reuse an existing `npm run build && npm run bundle` output during development:

```sh
npm --prefix electron run prepare:runtime -- --skip-build
npm run electron:start
```

Tests for startup, readiness, cancellation, and process cleanup:

```sh
npm run electron:test
```

## Lifecycle

The shell starts a dedicated `qwen serve --web` on an OS-assigned loopback port;
it neither adopts nor stops pre-existing daemons. It waits for the owned Web
Shell before showing the window. Closing the window or quitting stops its daemon
process group, including when quitting during startup. The workspace is the most
recently registered local Qwen workspace, or an app-owned directory when no
workspace is available.

The renderer uses a sandbox and context isolation, with Node integration
disabled. Navigation stays on the daemon origin and new windows are blocked,
as in the imported shell. Italian uses this repository's native catalog; the
original translation injection preload and npm runtime updater are omitted.

With no saved appearance preference, Electron selects **Follow system** in
settings. The existing OS color-scheme change listener updates the UI immediately;
manual light/dark choices override it, and reset restores system mode.

Local `.app` builds are unsigned. Generated runtimes, dependencies and packaged
applications are ignored by Git.

## GitHub releases and application updates

The Electron weekly release workflow runs on Mondays at 04:23 UTC. The workflow
must also exist on the fork's default `main` branch; it checks out and updates
`italian`. Manual dispatch can force a release. Upstream merge conflicts stop the
run without pushing; compilation or signing failures prevent publication.
Type and translation completeness checks are advisory: failures produce a warning
and do not block desktop releases. Electron Web Shell declarations build with
--noCheck via QWEN_ELECTRON_BUILD=true; strict typecheck commands and the main CI
remain available.

Configure these repository **Actions secrets** before the first release:

| Secret                        | Value                                                                            |
| ----------------------------- | -------------------------------------------------------------------------------- |
| `UPSTREAM_SYNC_TOKEN`         | Fine-grained GitHub token for this repository: Contents and Workflows read/write |
| `CSC_LINK`                    | Base64-encoded Developer ID Application `.p12` certificate                       |
| `CSC_KEY_PASSWORD`            | Password for the `.p12` certificate                                              |
| `APPLE_ID`                    | Apple developer account email                                                    |
| `APPLE_APP_SPECIFIC_PASSWORD` | Apple app-specific password for notarization                                     |
| `APPLE_TEAM_ID`               | Apple developer team ID                                                          |

The sync token is required because upstream merges can change workflow files;
the automatic GitHub token cannot push those changes. It is used only by the
sync checkout. Release publication uses the automatic token.

The workflow creates signed, notarized Intel and Apple Silicon DMG/ZIP downloads
under `electron-vX.Y.Z` GitHub releases. Desktop patch versions increment
independently of the bundled CLI. Both architecture builds must succeed. Missing
releases retry on the next run. GitHub's scheduled-workflow inactivity rules
still apply.

Installed apps check their architecture's static JSON feed at startup, ask before
downloading, and offer **Riavvia e installa** when ready. Help → About Qwen Code
shows the app version and a **Controlla aggiornamenti** button. Help also exposes
that check directly. The owned daemon stops before the native installer takes
over; signature verification and relaunch are handled by Electron/Squirrel.Mac.
Use the same Apple team for initial installation and subsequent updates.

For a signed local distribution with those environment variables configured:

```sh
npm --prefix electron run dist
```

Unsigned development builds do not exercise real signed installation. Run the
packaged UI and shutdown-handoff smoke test with:

```sh
node electron/scripts/smoke-packaged.mjs "electron/dist/mac/Qwen Code.app"
```
