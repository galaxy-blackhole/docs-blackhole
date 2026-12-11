# Settings

Open with **Cmd+,** on desktop, **Cmd+Alt+,** in the browser, the launcher menu at the foot of the
sidebar, or the gear button. The dialog is a fixed 800×800 panel that goes full-screen below 768px.

![The settings dialog with the General tab open](/shots/settings-general.png)

## The five tabs

| Tab | Order | Covers |
| --- | --- | --- |
| [General](/settings/general) | 0 | Access, language, appearance, fonts, work detail, shortcuts, send behaviour |
| [Models](/settings/models) | 10 | Provider routes, API keys, model lists |
| [Plugins](/settings/plugins) | 15 | Which plugins are loaded, session and global |
| [Agent presets](/settings/presets) | 20 | Which presets exist and what they include |
| [About](/settings/about) | 100 | Author, license, contact |

There is no Appearance tab and no Advanced tab — appearance lives on General as a row, and advanced
controls belong to the plugin that owns them.

## The chrome

Fixed regardless of tab:

- **Open config file** — offered only when the host is on loopback and can confirm a local document
  exists.
- **Connection indicator** — *Disconnected*, *Reconnecting*, *Connected*. It reports the transport,
  not the model.
- **Update indicator** — desktop only.

## Adding a sixth tab

Tabs are not hard-coded. Any plugin registering a `settings.section` entry gets a tab, ordered by its
`order` field. A plugin can also add rows to General through `settings.general.item`. So the list
above is what the shipped bundles contribute — not a constraint of the product.

::: tip Where plugin configuration actually lives
Subagent, web search, agent loop and shell settings are **not** tabs here. They are pages on the
[Plugins](/plugins/switchboard) screen, under *Built-in plugin settings*, because they belong to the
capability being configured rather than to the application shell.
:::
