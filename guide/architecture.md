# Architecture

Galaxy Blackhole is a plugin tree assembled at boot. There is no privileged core to patch: the model
adapter, the tool registry, the session store and the agent loop are all plugins, mounted from
configuration. This page explains the pieces and how a turn moves through them.

## The shape of the system

```
 terminal browser desktop
    │        │        │
    ▼        ▼        ▼
┌──────────────────────────────────────────────┐
│ COMPOSITION: a profile = ordered bundles      │
│  base → web-app | headless | sdk-app | acp-app│
│  → profile patch → home patch → --patch       │
└───────────────────────┬──────────────────────┘
                        ▼  the loader mounts the tree
┌──────────────────────────────────────────────┐
│ CORE      session · system-prompt · tools ·   │
│           agent · agent-loop · scope          │
├──────────────────────────────────────────────┤
│ SEAMS     llm · fs · shell · subprocess ·     │
│           sandbox · web · skill · subagent ·  │
│           jobs · terminal · lsp · ssh · mcp   │
├──────────────────────────────────────────────┤
│ HOST                              CLIENT      │
│  webserver, frontend-static,      71 packages:│
│  directory-picker                 connection, │
│                                  modules, ui-*│
└───────────────────────┬──────────────────────┘
                        ▼
        append-only session log on disk
```

Measured from the repository: 52 package groups, 9 vendored framework packages, 37 `tool-*`
packages exposing 75 model-visible tool names, and a core event vocabulary of 14 session event
types. The current session format version is **4**.

## Profiles

A profile is a directory under `$GBH_HOME/profiles/<name>/` holding two things:

```
profiles/web/
├── package.json        # "gbh": { "profile": { "bundles": [...] } }
└── cordis.patch.yml    # this profile's own overrides
```

The `bundles` list is ordered. It answers "what runs here, in what order".

Shipped templates: `web`, `headless`, `sdk`, `sdk-minimal`, `acp`. The name `desktop` is reserved by
the desktop shell.

Boot a profile with the launcher:

```sh
gbh web                          # boot the web profile
gbh headless "run the tests"     # one task, print the result, exit
gbh --profile mine --patch ./x.yml
```

## Bundles

A bundle is an npm package that publishes **a layer of configuration** plus the code those rows
mount. It is not a plugin itself and it is not a profile.

```json
{
  "name": "gbh-experimental-terminal-bundle",
  "gbh": {
    "bundle": {
      "patch": "./cordis.patch.yml",
      "platforms": ["darwin", "linux", "win32"],
      "listedByDefault": true
    }
  }
}
```

`patch` may also be an array of files, applied in order. A package that declares no bundle can
still be installed, but it activates no layer and the harness warns about it.

The nine bundles that ship enabled or available are catalogued in
[Official bundles](/plugins/bundles).

## The patch format

`cordis.patch.yml` is a YAML array. Each element is an operation on the configuration tree:

| Key | Meaning |
| --- | --- |
| `insert` | Add rows. Without an `id` it appends to the end; with an `id` it must name a group row, and the rows go into that group |
| `id` | Target an existing row for override |
| `name` | An assertion when paired with `id`: a mismatch warns and skips rather than silently retargeting |
| `config` | Replaces the row's config **wholesale** — there is no deep merge |
| `disabled` | Turn a row off without removing it |
| `group`, `isolate`, `inject`, `intercept` | Structural controls |

Layers apply in this order, later winning per row:

1. Each bundle's patch, in `profile.bundles` order
2. The profile's own `cordis.patch.yml`
3. `$GBH_HOME/cordis.patch.yml` — machine-local, above the profile
4. Each `--patch <file>` overlay in argv order

A patch that matches no row is a warning on stderr. A patch file that does not parse, or is not an
array, fails the boot loudly.

Because `config` replaces wholesale, overriding one field means restating the others. That is
deliberate: a partial merge would make the effective configuration depend on which layer happened
to run first.

## Capability seams

A **capability seam** is one replaceable capability in three roles — never a bare TypeScript
interface:

1. **Service Definition** — a Cordis `Service` class owning `ctx.<key>` plus the type vocabulary.
2. **Service Provider** — a plugin that installs an implementation.
3. **Consumer** — usually a tool, which programs against the definition rather than a provider.

The canonical example:

```
packages/shell/          shell (definition)
   ├── bash-local        provider
   ├── bash-sandbox      provider
   └── pwsh-local        provider
tool-bash, tool-pwsh     consumers
```

Why the split matters: those three concerns change at different rates. Moving from a local executor
to a sandboxed one must not churn the JSON schema the model sees. Because `fs` and `subprocess`
share one execution world, pointing them at a remote sandbox also redirects bash, PTY and LSP — no
provider forks required.

The repository generates a table of 34 seams, 60 core services, 7 services and 1 bundle, with a
completeness guard, so an undeclared service fails a gate.

## The turn cycle

```
turn/start
  → claim input, snapshot the model
  → agent/pre-step          (waterfall: accept, rewrite or reject)
  → step/start
      → assemble prompt, append user/message + request/header
      → llm/stream          (waterfall)
      → assistant/message  or  assistant/attempt
      → tool/call → tools/pre-execute → tools/execute → tools/post-execute → tool/result
  → step/end
  → repeat while requests are owed
  → agent/turn-stopping
turn/end
```

A **step** is one model call plus the tools it invokes. A **turn** is zero or more steps.
`agent/pre-step`, `agent/request`, `llm/stream` and the three `tools/*` events are waterfalls —
listeners must call `next()` to delegate.

## The session log

A session is an append-only list of typed events, and it is the only source of truth for history.

Every event carries an envelope:

```json
{ "type": "user/message", "seq": 42, "time": 1796585447960, "data": { ... } }
```

The optional `ignorable: true` marker means "an unrecognising reader may skip this". Its **absence**
means the event is required: a reader that does not understand the type must refuse to reconstruct
the session rather than silently drop it. That asymmetry is why a plugin adding an event type must
declare it — an undeclared type makes every log containing it unreadable.

Fourteen event types are core — `turn/start|end`, `step/start|end`, `user/message`,
`developer/message`, `system/message`, `assistant/message`, `assistant/attempt`, `tool/call`,
`tool/result`, `request/header`, `request/context`, `session/end-seed` — and the map is
merge-extensible, so plugins add their own.

::: warning Model-visible implies logged
Anything that reaches a model request must be reconstructable from the log. Message history is
*derived* from it, never stored beside it. `assistant/message` embeds the compressed stream that
produced the content; `assistant/attempt` keeps failed, retried or cancelled attempts **without**
adding them to model history.
:::

On disk, under `<home>/sessions/--<cwd>--/<id>/`:

- `session.v4.jsonl.zstd` — the current generation, zstd-compressed as a chain of independent
  frames with checksums, one frame per append batch. `compression: 'none'` writes plain JSONL.
- `session.lock` — a single-writer lease. Opening the same session for write twice throws
  `SessionAlreadyOwnedError`.
- Committed generations are immutable. Reading an older one decodes it and applies the adjacent
  migration chain; a newer generation is only ever written by a fresh write-open.

A log that dies mid-turn keeps its `turn/start` with no `turn/end`. Persistence does not cut it;
resume appends synthetic closers before publishing. Only a physically torn tail fragment is
dropped.

## The apps

| App | Bin | Role |
| --- | --- | --- |
| `apps/cli` | `gbh` | The only launcher for every Node app. Modes: profile boot, plugin (pnpm forwarding), dump-config |
| `apps/web` | — | The browser shell build: `index.html` plus a Vite bundle. Not runnable alone — it needs `window.__GBH_BOOT__` injected by the host |
| `apps/desktop` | — | Tauri 2 / Rust window. Finds Node and the host, spawns the launcher, reads the `?token=` marker, loads the webview |

The `blackhole` CLI is a separate artifact that owns the terminal experience, harness discovery and
repair, credentials and `doctor`. The harness owns sessions, models, tools and the GUI host.

## Concepts you will meet

- **Profile** — what runs, in what order.
- **Bundle** — a package publishing one configuration layer.
- **Plugin** — a module mounted by one row of the configuration tree.
- **Tool** — what the model can call, executed through a guarded pipeline and logged in pairs.
- **Session** — an append-only event log plus a metadata header; the unit of resume, fork and export.
- **Workspace** — a durable record of one working directory, with a stable id, a canonical path and
  the sessions that belong to it. Invisible to the model.
- **Preset** — a composition of tools, prompt and skills for a class of sessions. Stored in the
  session header because resume must restore the same capability set.

## Known gaps

Two places where the documentation and the code disagree today, recorded here rather than hidden:

- The harness's own `docs/ARCHITECTURE.md` still describes the desktop shell as Electron. The
  shipped `apps/desktop` is Tauri 2.
- `apps/bh-cli` and `apps/desktop-windows` read as older boot-contract variants. The release
  workflow currently builds only `apps/desktop`.
