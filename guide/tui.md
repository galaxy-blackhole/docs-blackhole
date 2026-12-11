# Terminal UI

`blackhole chat` opens an interactive session in the current directory.

![The chat surface with the composer, model selector and sidebar](/shots/chat-main.png)

## Keys

| Key | Action |
| --- | --- |
| Enter | Send; queue or steer depending on the setting |
| Esc | Cancel the running turn |
| Ctrl+C | Exit |
| y / n | Answer a tool permission prompt |
| `/` | Command menu in the composer |

`/help` lists every shortcut and slash command.

## The header and `/session`

The startup header names the provider and model it resolved and the session it opened. `/session`
prints the same facts mid-conversation, which is the fastest way to confirm which model is actually
serving you after an edit.

## Permissions

With `--approval balanced`, risky tools pause and ask. `y` allows once, `n` refuses. With
`--approval full` nothing prompts — appropriate only when you trust the working tree.

In a non-interactive run every permission must be granted up front with `--allow-tool`; there is
nobody to ask.

## One-shot instead

```sh
blackhole chat --once "summarise this repo"
blackhole run "add a health endpoint" --json
```

`run` is the machine-facing form: one task, one final result, `--json` for a single object.

## Transcripts

Each chat writes `harness-<stamp>.log` and `chat-<stamp>.log` into the state directory, so a session
can be reconstructed after the terminal is gone. `blackhole logs [n]` reads the runtime log.
