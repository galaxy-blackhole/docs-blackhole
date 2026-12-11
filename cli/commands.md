# blackhole commands

### `chat`

The default command. Boots a harness host on a loopback port, exchanges a token, and drives a
terminal UI over it.

| Flag | Effect |
| --- | --- |
| `--once "<text>"` | Run one turn, print prompt, answer and log, then exit |
| `--continue` | Resume the newest session in this workspace |
| `--session <id>` | Resume a specific session |
| `--harness-profile <name>` | Which harness profile to boot (default `blackhole`) |
| `--approval full\|balanced` | `full` never prompts; `balanced` asks before risky tools |
| `--tools-mode native\|ptc\|both` | How the model calls tools |
| `--thinking <level>` | `auto`, `off`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max` — availability depends on the model |
| `--profile coding\|assistant\|research` | The agent's operating assumptions |
| `--allow-tool <id>` | Permit one tool by canonical id; repeatable |
| `--research` | Enable web search and fetch |

Without `--once`, a TTY is required.

### `run "task"`

One task, one final result. The same flag set as `chat`, plus:

| Flag | Default | Effect |
| --- | --- | --- |
| `--json` | off | Write a single machine-readable result |
| `--max-turns <n>` | 48 | Model turns allowed in one run, 1–10000 |
| `--run-minutes <n>` | 15 | Wall-clock deadline, 1–1440; bounds every tool call |

### `flow <file.json>`

Run a sequence of prompts in one session, logging each step.

| Flag | Effect |
| --- | --- |
| `--flow-from <step>` | Resume at a step, same session and workspace |
| `--flow-until <step>` | Stop after a step |
| `--flow-step-retries <n>` | Extra attempts for a step killed by transport failure, 0–10, default 1 |
| `--flow-stop-on-error` | Halt instead of continuing |
| `--flow-out <dir>` | Where to write per-step output |

### `web`

Open the browser GUI.

| Flag | Effect |
| --- | --- |
| `--port <p>` | Default 55906; `GBH_WEB_PORT` also sets it |
| `--host <h>` | Bind address |
| `--no-open` | Do not launch a browser |
| `--verbose` | More startup detail |
| `--profile <name>` | Harness profile, default `web` |
| `--patch <file>` | Extra overlay, repeatable |
| `--fix` | Repair the profile before booting |
| `--dry-run` | Print what would happen |

### `harness`

| Subcommand | Effect |
| --- | --- |
| `install` | Install a harness to `~/.galaxy/harness/blackhole-harness`. Order: `--from`, then the published npm package, then `git clone`, then the branch archive. Reports success only when the engine entry exists |
| `status` | Print harness in use, its source, version, node/bun, and whether the runtime is present |
| `remove` | Delete `~/.galaxy/harness` after confirmation (`--yes` skips) |

`install` flags: `--force`, `--dir <path>`, `--from <npm|zip-url|git-repo>`, `--no-deps`.

### `skills`

| Subcommand | Effect |
| --- | --- |
| `list` (default) | Discover available skills |
| `show <id>` | Inspect one skill |
| `installed` | List installed skills |
| `search <query>` | Search a configured index |
| `install <id>` | Install, optionally `--skill-version <range>` |
| `update` | Update installed skills |
| `remove <id>` | Uninstall one |

Index flags: `--skills-index`, `--skills-dir`, `--skills-public-key`.

### `memory`

| Subcommand | Effect |
| --- | --- |
| `list` | Notes, candidates included |
| `search <query>` | Recall confirmed notes |
| `remember <key> <text>` | Store a user-confirmed note |
| `confirm <key>` | Promote the current candidate |
| `history <key>` | Revisions and provenance |
| `forget <key>` | Delete every revision of a key |
| `consolidate` | Prune superseded revisions and orphan vectors |
| `import-quasar <db>` | Import from another store |

### `mcp`

`mcp` connects the configured servers and lists their tools. `mcp login <server>` and
`mcp logout <server>` manage OAuth tokens for servers declared with `auth: oauth` over HTTP.

### `sessions` / `logs [n]`

`sessions` lists sessions for the current workspace. `logs` prints the last *n* runtime log entries,
default 20, clamped 1–200.

### `setup`

Prompt for the API key and store it under `GBH_GALAXY_API_KEY`. `--reset` replaces an existing key;
`--no-input` refuses to prompt and exits 3 when no key is available.

### `config`

| Subcommand | Effect |
| --- | --- |
| `doctor` (default) | Inspect the shared credential document |
| `migrate` | Migrate it, with `--dry-run` and `--force` |
| `path` | Print the path in use |

### `doctor`, `migrate`, `update`

`doctor` checks the key and the endpoint. `migrate` copies `sessions/`, `storages/` and
`attachments/` from an older home (`--from`, default `~/.galaxy/gbh`) to the app home. `update`
updates the harness dependency, then the CLI from npm.

## Global flags

| Flag | Effect |
| --- | --- |
| `--workspace <dir>` | Work in a directory without cd-ing |
| `--state-dir <dir>` | Keep state outside the workspace; must be outside |
| `--session <id>` | Target a specific session |
| `--agent-config <json>` | Inline agent configuration |
| `--embedding-model`, `--embedding-base-url` | Semantic memory endpoint |
| `--system-prompt-in-history` / `--no-...` | Force the system prompt into history on or off |

## Not a blackhole command

`blackhole plugin` does not exist — the CLI reports an unknown command. Plugin management is
`gbh plugin --profile <name> …`, described in [gbh launcher](/cli/launcher).
