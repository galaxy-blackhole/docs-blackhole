# Settings: Plugins

The Plugins tab is an inventory, not a control panel. It answers *what is loaded right now* — turning
things on and off happens on the [Plugins screen](/plugins/switchboard).

![The Plugins tab listing every loaded plugin](/shots/settings-plugins.png)

## What it shows

A searchable table of every plugin the running tree mounted, grouped in two sections:

| Section | Meaning |
| --- | --- |
| Session plugins | Contributed by the agent preset in force |
| Global plugins | Mounted regardless of preset |

Each row carries:

| Element | Meaning |
| --- | --- |
| Tag | Enabled, Disabled, Conditional, or Error |
| Reason | Why it is off, when the loader recorded one |
| Runtime status | What the plugin reported |
| Retry sync | Re-attempts a load that failed |

The preset selector at the top switches which preset's session plugins you are looking at — it
changes the view, not the session.

## Enabled versus Conditional

**Conditional** is worth understanding, because it is not a failure: the row is mounted but its
plugin declined to activate. A `disabled` expression evaluated false, or a required service never
appeared, so the plugin installed nothing. The row is present and honest about it.

## Why search and grouping matter here

A full tree mounts well over a hundred rows. Searching by name is usually faster than scrolling to a
section.

## This tab versus the other Plugins page

Two surfaces, easily confused:

| | Settings → Plugins | The Plugins screen (sidebar) |
| --- | --- | --- |
| Purpose | Inspect what loaded | Change what loads |
| Groups | Session and global plugin inventory | Built-in settings, official, experimental, more |
| Actions | Retry a failed sync | Toggle bundles, add plugins, browse Discover |

If you are looking for a switch, you are on the wrong surface.
