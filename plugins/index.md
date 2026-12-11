# How plugin composition works

Three words get used loosely elsewhere; here they mean specific things.

| Term | What it is | Who owns it |
| --- | --- | --- |
| **Plugin** | A module exporting `apply(ctx, config)`, or a class extending `Service` | Its own npm package |
| **Bundle** | A package publishing one or more patch files plus the code they mount | Its author |
| **Profile** | An ordered list of bundles plus user overrides — the thing you boot | The user |

Nothing is both. A bundle is not a row; a profile is not a package.

## How the tree is built

```
profile.package.json          "gbh": { "profile": { "bundles": [a, b, c] } }
        │
        ├── a/cordis.patch.yml      applied first
        ├── b/cordis.patch.yml
        ├── c/cordis.patch.yml
        ├── profiles/<name>/cordis.patch.yml      the profile's own overrides
        ├── $GBH_HOME/cordis.patch.yml            machine-local, above the profile
        └── --patch <file> …                      argv overlays, last
                    │
                    ▼
            the loader mounts the resulting tree
```

Later layers win per row. `config` replaces wholesale — no deep merge.

## What a bundle declares

```json
{
  "name": "gbh-experimental-terminal-bundle",
  "version": "0.2.39",
  "gbh": {
    "bundle": {
      "patch": "./cordis.patch.yml",
      "platforms": ["darwin", "linux", "win32"],
      "listedByDefault": true
    }
  }
}
```

| Field | Effect |
| --- | --- |
| `patch` | One path or an ordered array; relative to the package root |
| `platforms` | Node platform names it supports; omitted means everywhere |
| `listedByDefault` | `false` hides it from the GUI until the profile enables it |

Bundles may also ship `icon` and `locale/*.json` with `meta.title`, `meta.description` and
`meta.detail` for their card.

## What a patch looks like

```yaml
- insert:
    - id: optional-ralph
      name: cordis:group
      group: true
      isolate:
        workflowEngine: true
      config:
        - id: optional-ralph-workflow
          name: '@galaxy-blackhole/gbh-workflow-ptc'
          config: { provider: spawn }
        - id: tool-ralph
          name: '@galaxy-blackhole/gbh-tool-ralph'
          config: { subagentProvider: spawn, maxRounds: 64 }
```

`insert` without an `id` appends at the end. `insert` with an `id` must name a group, and the rows go
inside it. Overriding an existing row uses its `id`; adding `name` alongside turns a mismatch into a
warning instead of a silent retarget.

## Turning things on and off

Three ways, in increasing order of durability:

1. **The switchboard** — [Plugins](/plugins/switchboard), one toggle per bundle. Writes
   `profile.bundles` and takes effect on reload when hot reload is available.
2. **The agent** — the `plugin_manager` tool, actions `set_bundle` and `set_plugin`.
3. **The file** — edit `profile.bundles`, or disable a single row:

   ```yaml
   # $GBH_HOME/profiles/<name>/cordis.patch.yml
   - id: tool-ralph
     disabled: true
   ```

Some bundles are **protected**: the plugin manager refuses to disable them because the app cannot
start without them, for example the plugin manager itself, the API gateway, the host web server,
the tool registry and hot reload.

## Where to go next

- [Official bundles](/plugins/bundles) — what each shipped bundle does.
- [The bundle switchboard](/plugins/switchboard) — the GUI, group by group.
- [Install third-party plugins](/plugins/discover) — the Discover tab and index format.
- [Write a plugin](/plugins/authoring) — package layout, manifest, testing.
