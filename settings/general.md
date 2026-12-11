# Settings: General

The General tab is a stack of independent rows, each contributed by whichever plugin owns that
setting. Nothing here is drawn by the tab itself, which is why the order looks arbitrary — it is
the order each plugin declared.

![The General tab with every row visible](/shots/settings-general.png)

## Access

**Label:** Access · **Description:** *Choose the default permission mode for new sessions.*

Three choices:

| Mode | What the agent may do |
| --- | --- |
| Read only | Read files and run read-only commands; every write is refused |
| Write in workspace | Write inside the workspace directory; writes outside it are refused |
| Full access | No sandbox restriction |

Choosing **Full access** requires ticking a risk acknowledgement first.

The value applies to sessions created afterwards, not to the one you are in. The default comes from
how the sandbox and approval plugins are configured — the shipped bundle sets workspace-write with
prompting, which is why this reads **Write in workspace** on a fresh install.

## Language

**Description:** switches the interface locale.

Two locales ship: English and Vietnamese. With no saved preference the GUI follows the browser's
language and falls back to English.

This row's own label is still English in the Vietnamese locale — one of the few strings not yet
translated.

## Appearance

**Label:** Appearance · three options: **Light**, **Dark**, **System**.

**System** is the default. It follows the OS setting and updates live when the OS switches, rather
than pinning whatever was active at first load.

## Font size

**Description:** *Affects conversation content only.*

Default **14px**, range **10–22px**. Chat text only — the sidebar, menus and settings dialog keep
their own sizing, so the interface does not become unusable at either extreme.

Press the disclosure to reveal four more fields:

| Field | Default | Range |
| --- | --- | --- |
| Content font family | empty — uses the built-in stack | comma-separated list |
| Code font family | empty | comma-separated list |
| Code font size | 11px | 10–16px |
| Terminal font family / size | 13px | 10–20px |

An empty family means "use what ships", not "use a fallback".

## Work detail

Three related rows that control how much of the agent's work is shown.

**Work detail** — *Choose the detail level for tool calls.*

| Level | Shows |
| --- | --- |
| Compact | One line per call |
| Standard | One line plus a short result summary |
| Detailed | Arguments and result previews |
| Full | Everything, untruncated |

The web app defaults to **Detailed**; the desktop app defaults to **Standard**, because screen space
is tighter there.

**When to collapse work detail** — *When completed* (default) or *On the next message*. Collapsing
keeps finished work compact so a long session stays readable.

**Answers after collapsing** — *All answers* (default) or *Last answer only*. This row is hidden
while the detail level is **Full**, because Full never collapses.

## Show coding view

**Description:** *Show trajectory, code diffs and every agent preset.*

**On by default.** Turning it off hides the diagnostic surfaces — the trajectory view, the diff
view, and the full preset list — to leave a simpler interface. It does not disable the features,
only their display.

## Keyboard shortcuts

**Description:** *View and edit available shortcuts and input actions.*

Press **Edit shortcuts** to open a reference where you can rebind actions, see which shortcuts are
global, restore defaults, and be warned about conflicts. The dialog also documents input actions
that have no default binding.

## Open chat links in

**Options:** *In-app sidebar* (default) or *Default browser*.

This row appears only when the in-app browser tab is registered. Without that plugin there is
nothing to choose between, so the row renders nothing rather than offering a dead option.

## Send behaviour while busy

**Description:** *What Enter and the Send button do while the agent is running; Cmd/Ctrl+Enter uses
the other behaviour.*

| Option | Enter does |
| --- | --- |
| Queue (default) | Adds the message to the inbox, delivered when the current turn ends |
| Steer | Interrupts and redirects the agent immediately |

Whichever you pick, the modifier chord gives you the other one — so the setting is really "which
behaviour is the default gesture".

## Performance and usage

**Description:** *Choose how much performance and usage information to show.*

**Compact** or **Detailed** (default). Detailed shows token counts, timing and cache figures beside
each turn.

## Update channel

**Desktop only.** *Stable* is for daily use; *Development* ships new features early and may be
unstable.

The channel is stored by the desktop shell, not by the harness, and a change shows a toast. If the
shell cannot read it, the row reports that a restart is needed rather than silently doing nothing.

## Current version

Shows the product version. A build whose version reads like a harness stamp is replaced with the
product constant, so you see the version you installed rather than an internal one.

## Two rows that exist in code but are not shown

For completeness, since people find them by reading the source:

- **Upload session logs when using the official model API** — the package is present and defaults to
  on, but no shipped bundle mounts it, and the packaged profile disables it. It does not appear.
- An update-channel row is compiled in but only registers on desktop.
