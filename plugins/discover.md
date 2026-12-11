# Install third-party plugins

The **Discover** tab installs bundles that are not part of Galaxy Blackhole. It is opt-in twice
over: the plugin-market bundle must be enabled, and you must add an index source yourself. There is
no official index.

![The Discover tab before any index is added](/shots/plugins-discover.png)

## Why there is no default index

Installing a bundle runs code from whoever published it. Rather than curate a default feed, the
product ships the mechanism and leaves the source to you. The empty state says exactly that:
*"Add a plugin index to browse and install its plugins here."*

## Two steps

### 1. Enable the plugin market

[Settings → Plugins](/settings/plugins) or the switchboard: turn on **Custom plugin store**. That
mounts the host service and registers the Discover tab.

### 2. Add an index source

Press **Add index source** and paste a URL to an `index.json`. The host fetches it with a timeout
and a byte ceiling, validates it, and shows one card per entry with its install state, compatibility
and exact install spec.

## Installing

Pressing **Install** on a card:

1. Shows a confirmation with icon, version, author, source and a trust notice.
2. Runs the install against the profile — `pnpm add` with the resolved spec.
3. Approves build scripts if the package needs them.
4. Rolls back `package.json` and the lockfile if anything fails.
5. Enables the bundle.

Updates work only for bundles installed from a Git commit; npm-sourced bundles update through the
profile's own package manager.

## The index format

```json
{
  "format": 1,
  "title": { "en": "My plugins", "vi": "Plugin của tôi" },
  "plugins": [
    {
      "name": "gbh-hello-plugin",
      "title": { "en": "Hello" },
      "description": { "en": "Prints a line when loaded." },
      "versions": [
        {
          "version": "0.1.0",
          "publishTimestamp": 1796585447960,
          "source": { "type": "npm" },
          "engines": { "dsh": ">=0.2.0 <0.3.0" }
        },
        {
          "version": "0.2.0",
          "publishTimestamp": 1796595447960,
          "source": { "type": "git", "url": "https://github.com/me/plugin", "commit": "0123456789abcdef0123456789abcdef01234567" }
        }
      ]
    }
  ]
}
```

| Field | Note |
| --- | --- |
| `format` | Must be `1` |
| `title`, `metadata` | Localised text; `metadata` carries categories, labels and sort keys |
| `versions[].source` | `{ "type": "npm", "registry"? }` or `{ "type": "git", "url", "commit", "path"? }` |
| `versions[].engines.dsh` | Compatibility range the installer checks before downloading |
| Icons | Inline `data:` URIs, or URLs relative to the index URL |

Resolved install specs: npm becomes `name@version`; git becomes
`git+<url>.git#<40-hex commit>` plus `&path:/<dir>` when the package sits in a subdirectory.

## Discover is not the same as recommendations

Two similarly named things:

- **Discover** installs third-party bundles from an index you choose.
- **Plugin recommendations** suggests *official* plugins you already have, inline in the
  conversation, as an action card. Accepting it enables the bundle — nothing is downloaded.

## Generating an index

The repository ships a standalone Node tool, `apps/plugin-market-generator`, that reads a list of npm
packages and Git URLs and emits a valid `index.json`. It never installs or runs what it describes.
