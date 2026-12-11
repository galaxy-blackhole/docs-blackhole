# Install

Two ways in: the npm CLI, or the desktop app. Both run the same harness.

## Requirements

- **Node.js 22.13 or newer** for the npm CLI. The harness launcher prefers a Node it can find via
  `GBH_NODE`, then nvm's newest, then `PATH`, then `/usr/local/bin/node`, then
  `/opt/homebrew/bin/node`.
- **~500 MB of disk** for the installed harness tree.
- A model endpoint. Blackhole Auto is configured by default; if you replace it you supply a key for
  whatever provider you pick.

## Option 1 — the npm CLI

```sh
npm i -g @galaxy-stack/blackhole-cli
blackhole --version
```

That installs the CLI and, as a dependency, the harness. Verify both:

```sh
blackhole --version     # CLI version, e.g. 3.1.17
blackhole harness status
```

`harness status` prints which harness is in use, where it came from, its version, the Node and bun
it found, and whether the engine entry is present. A healthy install looks like:

```
version: 0.2.39
node: v26.9.0
runtime: apps/cli/lib/bin.js present
GBH_HOME: ~/.galaxy/blackhole
```

If `harness status` cannot find a harness, `blackhole chat` and `blackhole web` offer to install
one. In a non-interactive script they print the command to run instead of prompting.

## Option 2 — the desktop app

Download the installer for your platform from the
[releases page](https://github.com/galaxy-blackhole/blackhole-desktop/releases):

| Platform | Artifact |
| --- | --- |
| macOS (Apple silicon) | `.dmg`, arm64 |
| macOS (Intel) | `.dmg`, x64 |
| Windows | `.exe` (NSIS installer) |
| Linux | `.AppImage` and `.deb` |

The desktop app bundles its own Node runtime and a copy of the harness under
`Contents/Resources/`, so it does not need Node installed and does not follow `blackhole update`.
Upgrade it by installing a newer release.

The app listens on port **55907** by default, keeps its data in `~/.galaxy/blackhole`, and writes
logs to `~/Library/Logs/Galaxy Blackhole/desktop-55907.log` on macOS.

::: tip Desktop and CLI share a home
Both use `~/.galaxy/blackhole` for profiles, sessions and credentials, so a session started in one
appears in the other.
:::

## Ports

| Surface | Default port |
| --- | --- |
| harness default | 55905 |
| `blackhole web` | 55906 |
| desktop app | 55907 |
| desktop preview build | 55950 |

Override with `--port`, or set `GBH_WEB_PORT` for `blackhole web`.

## Set the API key

Blackhole Auto needs a Galaxy Blackhole key. The fastest route:

```sh
blackhole setup
```

That prompts for the key and stores it under the credential reference `GBH_GALAXY_API_KEY` in
`~/.galaxy/credentials.yaml` with mode `600`. In the GUI, the same key is entered in
[Settings → Models](/settings/models) or in the first-run dialog.

Verify:

```sh
blackhole doctor
```

Exit codes: `0` reachable, `1` no key, `2` network blocked, `3` key rejected, `4` other.

See [API keys](/models/keys) for the full resolution order and the environment-variable alternative.

## Where things live

| Path | Contents |
| --- | --- |
| `~/.galaxy/blackhole/profiles/<name>/` | A bootable profile: `package.json` listing bundles, plus `cordis.patch.yml` |
| `~/.galaxy/blackhole/sessions/` | Session logs, grouped by workspace |
| `~/.galaxy/blackhole/cordis.patch.yml` | Machine-local overrides, applied above the profile layer |
| `~/.galaxy/credentials.yaml` | Shared credential store |
| `~/.galaxy/harness/blackhole-harness` | A harness installed by `blackhole harness install` |
| `~/.galaxy/agent/` | Default state directory for the CLI: logs, memory database |

`GBH_HOME` relocates the harness home; `GBH_CREDENTIALS` relocates the credential file.

## Updating

```sh
blackhole update
```

This updates the harness dependency and then the CLI itself from npm. It does **not** update the
desktop app — install a new release for that.
