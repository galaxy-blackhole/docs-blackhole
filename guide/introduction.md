# What Galaxy Blackhole is

Galaxy Blackhole is an agent harness: a runtime that puts a language model in a loop with tools, a
durable conversation log, and a set of interfaces on top — a terminal UI, a browser GUI, and a
desktop app. It is not a single model and not a single chat window. It is the machinery underneath
them, assembled from plugins you can replace.

Three pieces ship together:

| Piece | npm package | What it is |
| --- | --- | --- |
| `blackhole` | `@galaxy-stack/blackhole-cli` | The terminal experience: TUI, task runner, flow runner, skills, memory, MCP, and the launcher for the GUI |
| the harness | `@galaxy-blackhole/blackhole-harness` | The runtime itself — plugin tree, agent loop, session log, tool pipeline, model adapters, web host |
| the desktop app | `blackhole-desktop` | A native window (Tauri) around the same harness, with its own bundled Node runtime |

`blackhole` depends on the harness, so installing the CLI installs both. You never install the
harness by hand.

## The model is included

Blackhole Auto is the default model. It runs on Galaxy Blackhole's own inference and is included
with the product:

- **No token metering.** You are not charged per token and there is no token ledger to watch.
- **No plan tier cap.** There is no credit balance and no monthly token quota that a long session
  can exhaust.
- **Large context.** 655,360 tokens of context window and 32,768 output tokens per request, as
  declared in the shipped configuration.
- **Reasoning levels.** `off`, `low`, `high` and `max` are selectable per session.

That default is a starting point, not a cage. The same harness will drive Claude, ChatGPT, Gemini,
OpenRouter, a self-hosted gateway, or anything speaking the OpenAI, Anthropic or Google protocol —
see [Add another provider](/models/providers). You can run different providers side by side and
switch per session.

## Why it is built as plugins

Most agent products hard-code a loop and bolt features onto it. Here the loop itself is a plugin,
and so is the model adapter, the tool registry and the session store. The practical consequences:

- **Swapping a model does not change the tools.** The model adapter is a seam; the tools the model
  sees do not move when you change providers.
- **Turning a feature off is a configuration change**, not an uninstall. Bundles are switched from
  the GUI and take effect on reload.
- **A third party can add a capability without a fork.** A bundle ships a layer of configuration
  and the code it mounts; the harness composes it beside what is already there.

## The session log is the source of truth

Every conversation is an append-only list of typed events on disk. The messages sent to the model
are *derived* from that log rather than stored separately alongside it. So:

- Resuming a session cannot disagree with what the model saw.
- Forking a session is a copy of a prefix of the log, not a re-serialization of chat history.
- Export, replay and inspection all read the same records.

This is why [Sessions and workspaces](/guide/sessions) is worth reading early: understanding the
log explains most of the product's behaviour.

## What this documentation covers

- [Install](/guide/install) — npm package, desktop download, requirements.
- [Architecture](/guide/architecture) — profiles, bundles, seams, the turn cycle.
- [CLI](/cli/commands) — every command and flag.
- [Models](/models/) — Blackhole Auto, adding providers, API keys.
- [Plugins](/plugins/) — official bundles, the switchboard, Discover, authoring.
- [Settings](/settings/general) — each row of the settings dialog explained.
