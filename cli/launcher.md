# gbh launcher

`gbh` boots a profile. That is its whole job, plus one escape hatch for package management.

```
gbh [--profile] <name> [options] [app-args...]
gbh plugin --profile <name> <pnpm-args...>
```

## Why a launcher exists

The tree that runs is not one program. It is a stack of patch layers composed into a plugin tree.
Composing that tree, then handing the remaining argv to whatever app the profile boots, is what
`gbh` does.

## Booting

```sh
gbh web                                 # boot the web profile
gbh headless "run the tests"            # one task, print, exit
gbh tui --patch ./extra.yml             # custom profile plus one overlay
gbh tui --resume <session>              # arguments after the flags reach the app
```

Anything the launcher does not recognise is treated as the booted app's argv, so app flags and
launcher flags sit side by side without an escape token.

## Options

| Option | Effect |
| --- | --- |
| `--profile <name>` | Which profile under `$GBH_HOME/profiles` to boot |
| `--from-default-profile <name>` | Replace a custom profile with a fresh copy of a shipped template, then boot |
| `--patch <path>` | Extra overlay applied after the profile layer, repeatable |
| `--dump-config` | Print the composed tree and exit |
| `--dump-config-schema` | Print the JSON schema for entries and patches, without mounting |
| `--dump-default-config` | Print the tree without the user layer or overlays |
| `-V`, `--version` | Version |

`--dump-config` is the fastest way to answer "did my patch apply". It shows the composed result
rather than the file you edited.

## Plugin management

```sh
gbh plugin --profile tui add some-package
```

This forwards to pnpm inside the profile directory, then reconciles `profile.bundles` after a
successful run. It has no enable or disable verb — for that, edit the bundle list or disable a
single row:

```yaml
# $GBH_HOME/profiles/<name>/cordis.patch.yml
- id: tool-ralph
  disabled: true
```

## Profiles and templates

Templates ship in the harness under `profiles/`. A profile that does not exist yet is seeded from its
template on first boot. `--from-default-profile` re-seeds an existing one, discarding local edits —
useful when a profile has drifted.

| Template | Boots |
| --- | --- |
| `web` | The browser application |
| `headless` | One-shot runner |
| `sdk` | JSON-RPC SDK server |
| `sdk-minimal` | The same without the base tree |
| `acp` | ACP over stdio |

The name `desktop` is reserved by the desktop shell.
