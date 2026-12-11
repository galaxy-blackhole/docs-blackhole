# Troubleshooting

## The harness is not found

```sh
blackhole harness status
```

It prints the result of the search ladder and the source of whatever it found. If nothing is found:

```sh
blackhole harness install
```

A healthy tree has `apps/cli/lib/bin.js`. The installer refuses to report success without it, so a
green result means the engine is genuinely there.

## The key is rejected

```sh
blackhole doctor
```

| Exit | Next step |
| --- | --- |
| 1 | No key found — `blackhole setup` |
| 2 | Network blocked — check proxy, firewall, DNS |
| 3 | Key rejected — rotate it, then `blackhole setup --reset` |
| 4 | The endpoint answered something unexpected — check `baseURL` |

An environment variable beats the file. A stale `export GBH_GALAXY_API_KEY=…` in a shell profile
will shadow a key you just rotated and produce exactly this symptom.

## SessionAlreadyOwnedError

Two processes are writing the same session. Find the second one:

```sh
lsof -nP -iTCP:<port> -sTCP:LISTEN
```

Stray test servers sharing `~/.galaxy/blackhole` are the usual culprit, especially ones left running
for days.

## A session refuses to open

If the message names an event type and says it is *unknown to this harness and not marked
ignorable*, the log was written by a build that declared an event type this build does not know.
Update the harness; do not edit the log.

That message is a refusal to guess, not corruption. The log is intact.

## The web GUI is blank

`apps/web/dist` is a build artifact. A source checkout needs `pnpm run build:artifacts`, or a dev
server that rebuilds client bundles. The published npm package already carries the build.

## Port already in use

| Surface | Default |
| --- | --- |
| harness | 55905 |
| `blackhole web` | 55906 |
| desktop | 55907 |

Pass `--port`, or set `GBH_WEB_PORT`.

## A plugin toggle did nothing

If the GUI said a restart is required, the profile changed but hot reload is unavailable in this
build. Otherwise check that the bundle declares a manifest and lists your platform:

```sh
gbh --profile web --dump-config | grep -A3 <bundle-id>
```

## A patch had no effect

`config` replaces wholesale rather than merging, and `insert` with an `id` only lands inside a group
row. Dump the composed tree — not the file you edited — to see what actually applied:

```sh
gbh --profile web --dump-config
```