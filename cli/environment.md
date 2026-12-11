# Environment variables

Everything here is read by the CLI. The harness itself reads the credential references named in
configuration, which is a different mechanism — see [API keys](/models/keys).

## Paths and identity

| Variable | Effect |
| --- | --- |
| `GBH_HOME` | Harness home. Default `~/.galaxy/blackhole` |
| `GBH_CREDENTIALS` | Credential document path. Default `~/.galaxy/credentials.yaml` |
| `GBH_GALAXY_API_KEY` | The key itself, out of file. Beats the credential document |
| `GBH_GALAXY_BASE_URL` | Override the search endpoint, for staging |

## Finding the harness

In order, first hit wins:

| Variable | Effect |
| --- | --- |
| `GBH_TAURI_ROOT` | Point at an existing harness checkout. Highest priority |
| `GBH_HARNESS_PACKAGE` | Rename the npm package the CLI installs |
| `GBH_HARNESS_SPEC` | Pin a version or dist-tag |
| `GBH_TAURI_REPO`, `GBH_TAURI_ARCHIVE`, `GBH_TAURI_BRANCH` | Change a download source |
| `GBH_NPM` | Path to npm when the CLI cannot find it |

## Runtimes

| Variable | Effect |
| --- | --- |
| `GBH_NODE` | Pin the node binary the launcher uses |
| `GBH_BUN` (or `BUN_BIN`) | Pin the bun binary |

## Web and logging

| Variable | Effect |
| --- | --- |
| `GBH_WEB_PORT` | Default port for `blackhole web`, below `--port` |
| `GBH_WEB_VERBOSE` | Enable favicon, credential-ref and host-fix notices |
| `GBH_LOG=debug` | Verbose launcher logging |
| `GBH_MCP_SOURCE=npm` | Take MCP servers from npm instead of the bundled copies |

## Variables the CLI cleans up

`GBH_PROFILE`, `GBH_DESKTOP_PORT`, `GBH_PORT`, `GBH_REPO_ROOT`, `GBH_REPO`, `GBH_CLI` and
`GBH_PACKAGED` are stripped from the child environment when booting web, so a nested boot cannot
inherit the parent's profile by accident. `GBH_PACKAGED=1` is set when the runtime is already
present.
