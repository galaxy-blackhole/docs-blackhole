# First run

Assuming [install](/guide/install) finished, here is the shortest path to a working session.

## 1. Store the key

```sh
blackhole setup
```

It prompts, writes `GBH_GALAXY_API_KEY` to the credential document with mode `600`, and tells you
where. Skip this if you exported the variable instead.

## 2. Confirm it works

```sh
blackhole doctor
```

Exit `0` means the key is present and the endpoint answered. Anything else, read
[API keys](/models/keys#checking-a-key) for what the code means.

## 3. Talk to it

```sh
blackhole chat
```

Type a request. The composer takes `/` for commands and `@` for files. The model selector in the
composer shows **Auto** — that is Blackhole Auto, described in
[Blackhole Auto](/models/blackhole-auto).

For a single task with one answer:

```sh
blackhole run "list the TODOs in this repo and rank them by risk"
```

## 4. Or use the GUI

```sh
blackhole web
```

It opens `http://127.0.0.1:55906/?token=…`. The token is the authentication — the URL is the
credential, so treat a copied address as a copied password.

The desktop app is the same interface in a native window; see [install](/guide/install).

## 5. Know where you are

| Concept | What it means here |
| --- | --- |
| Session | One conversation, one append-only log |
| Workspace | A recorded directory; sessions belong to one |
| Profile | The stack of bundles this app was booted from |
| Preset | The tools and prompt a session runs under |

[Sessions and workspaces](/guide/sessions) goes through the first two properly.

## Common first-run friction

**`blackhole chat` refuses to start.** Without `--once` it needs a TTY. In CI use
`blackhole run` or `blackhole chat --once`.

**The harness is missing.** `blackhole chat` offers to install it in an interactive terminal. In a
script, run `blackhole harness install` first.

**The GUI shows an empty page.** `apps/web/dist` is built, not live-edited; a source change needs a
rebuild. The published package already contains it.

**Port already in use.** Pass `--port` or set `GBH_WEB_PORT`.
