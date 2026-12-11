# The bundle switchboard

The Plugins page is where bundles get turned on and off. This page explains what the groups mean
and what a toggle actually does.

![The Plugins page: built-in settings at the top, then the experimental plugin list with a toggle per row](/shots/plugins-installed.png)

## Two tabs

| Tab | Shows |
| --- | --- |
| **Installed** | Built-in plugin settings, then the official and experimental bundles with a toggle each |
| **Discover** | Plugin indexes you have added yourself — see [Install third-party plugins](/plugins/discover) |

## The groups

The Installed tab is not one list. It is four sections with different meanings, and the difference
matters when you are deciding whether a toggle is safe.

### Built-in plugin settings

Not bundles — these are configuration pages for capabilities that are already running. Clicking one
opens its own panel:

| Page | What it configures |
| --- | --- |
| **Subagent** | Recursion depth, how many subagents may run in parallel, whether the agent may pick their model |
| **Agent loop** | Maximum parallel tool calls in one step |
| **Web search** | Search on/off, and the key it uses |
| **Shell** | Command timeout and output ceiling per stream |

These appear only when the host serves the matching service, so a fresh install may show fewer.

### Official bundles

The layers that ship enabled: the base runtime, the web application, terminal support, session
search, session titles, plugin market, inspector, auto review, worktree tooling, reasoning
translation and Ralph. See [Official bundles](/plugins/bundles) for each one.

### Experimental plugins

Capabilities that work but carry no product-support promise. They ship **off** and you turn them on
yourself. The list you see depends on the profile:

| Bundle | Card title | What it adds |
| --- | --- | --- |
| voice-input | Voice input | Local speech-to-text that types into the composer |
| plugin-market | Custom plugin store | Adds the Discover tab and lets you add index sources |
| auto-review | Automatic approval review | A permission mode where the model judges each tool call first |
| forge | Change requests and worktrees | Tracks GitHub pull requests beside the conversation, shows diffs, sends review answers to the agent |
| inspector-profile | Developer tools | Raw session log inspection, Node inspector, statistics |
| cot-translation | Reasoning translation | Machine-translates the displayed reasoning trace; the original stays in the session |
| session-search | Session search | Searches across past sessions and their events |
| session-titles | Session titles | Names a session from its content |

### More

A collapsed group at the bottom for bundles that are installable but rarely wanted on a first
machine. Same toggle semantics.

## What a toggle does

Turning a bundle **on**:

1. Checks the package actually declares a bundle manifest.
2. Checks `platforms` matches this machine.
3. Checks version compatibility with the running harness.
4. Appends the package name to `profile.bundles`.

Turning it **off** filters the name out of `profile.bundles` but leaves the dependency installed, so
re-enabling is instant and needs no download.

With hot reload the change applies immediately; without it the GUI reports that a restart is
required.

::: tip Toggling one row inside a bundle
A bundle toggle moves a whole layer. To disable a single plugin inside one, write a row override in
the profile patch instead:

```yaml
- id: tool-ralph
  disabled: true
```
:::

## Why some bundles are missing

Three reasons a bundle may not appear even though it is installed:

- **`listedByDefault: false`** — hidden from both lists until the profile explicitly enables it.
  Add the package name with **Add plugin** and choose **Enable now**.
- **Platform mismatch** — for example the computer-use bundle declares macOS only. It is reported
  as unsupported and hidden on other systems, but can still be deselected.
- **Protected** — the plugin manager refuses to disable anything the app cannot boot without.

A bundle that fails to load still appears in the list, carrying an error, with `enabled` reflecting
the saved choice rather than what is running.

## Doing it without the GUI

```sh
# add a bundle and enable it
gbh plugin --profile web add gbh-experimental-terminal-bundle

gbh --profile web --dump-config | head -60
```

`gbh plugin` forwards to pnpm inside the profile directory, then reconciles `profile.bundles` after a
successful run. It has no separate enable/disable verb — for that, edit the list or use a row
override.
