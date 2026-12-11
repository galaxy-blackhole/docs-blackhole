# Official bundles

Twenty-four packages in the repository declare a bundle manifest. Six are the layers that build an
application; the rest add a capability you switch on.

## Foundation

These are not optional — a profile stacks them to become an application.

| Bundle | Role |
| --- | --- |
| `gbh-base` | The shared core: model adapter, tools, persistence, sandbox and approval, settings, credentials |
| `gbh-web-app` | The browser surface on top of base |
| `gbh-headless` | One-shot runner, no server |
| `gbh-acp-app` | ACP over stdio, for automation clients |
| `gbh-sdk-app` | SDK JSON-RPC over stdio |
| `gbh-sdk-minimal` | A self-contained SDK tree that does not use base |

## Capability bundles

Each adds something and is switched on independently.

### Terminal

Six global terminal tools plus two read-only tools for the user's own terminals. The backend opens
terminals as sidebar tabs you can watch and take over.

### Ralph

An iterative loop that reruns the same objective in fresh subagents until the work is done. Owns an
isolated workflow engine, so its state cannot collide with the main loop.

### Voice input

Speech to text: a service definition, a local provider, and a browser-side microphone control. Audio
never leaves the machine.

### Session titles

Names a session from every prompt rather than the first one. Replaces the default titler and applies
to every preset.

### Reasoning translation

Machine-translates the reasoning trace shown in the UI. Two anonymous providers — Bing by
default, Google as an alternative. The untranslated original stays in the session log, so the
translation is presentation only.

### Forge

A change-request panel beside the conversation plus worktree sessions and a `create_worktree` tool.
Six rows: worktree management, the worktree tool, the forge service, a GitHub provider, session
binding, and the panel.

### Computer use

Drives the macOS desktop — windows, clicks, typing. Declares `platforms: ["darwin"]` and only runs
inside PTC mode.

### Plugin market

Adds the Discover tab and a host service that reads plugin indexes you supply. Also registers a
read-only `plugin_market` tool for the Creator preset.

### Badge skill

A skill provider that emits the "Powered by Galaxy Blackhole" attribution. Adds no model tool.

### Session search

Five read-only tools that search and read past sessions in the same workspace.

### Auto review

Adds an **Auto review** permission mode: before each tool call the current model judges whether it
should proceed.

### Inspector

Raw session log inspection, a Node inspector attachment, and a statistics tab.

### Worktree tool

The standalone `create_worktree` tool without the forge panel.

### Recommendations

A composite bundle: a personalised page, plugin recommendations and action cards — six rows.

## What the profile shows

The web profile template lists eleven bundles in this order:

```
base, web-app, session-search, session-titles, terminal, plugin-market,
inspector-profile, auto-review, tool-worktree, cot-translation, ralph
```

That list is a starting point, not a ceiling — [the switchboard](/plugins/switchboard) edits it.

## Naming

Package names are prefixed `gbh-`. Experimental ones carry `gbh-experimental-`; a couple keep an
older `gbh-` prefix and are still switchable. The bundle id you type into a patch is the package
name.
