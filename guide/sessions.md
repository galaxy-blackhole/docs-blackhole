# Sessions and workspaces

Two records, deliberately separate.

## A session

One session is one append-only event log plus a header. Nothing about a conversation is stored twice:
the messages sent to the model are derived from the log, so a resume cannot disagree with what the
model saw.

The header records:

| Field | Why it is there |
| --- | --- |
| `version` | Log format generation |
| `id` | Stable identifier |
| `createdAt` | Ordering |
| `cwd` | The directory the session belongs to |
| `parentSession`, `delegationDepth`, `origin` | Present when another session spawned this one |
| `agentPreset` | Which capability set was in force — resume must restore it |

## Where sessions live

```
~/.galaxy/blackhole/sessions/
└── --Users-me-project--/          # the canonicalised working directory
    └── <session-id>/
        ├── session.v4.jsonl.zstd
        └── session.lock
```

The compression is a chain of independent zstd frames with checksums, one per append batch, so a
truncated tail loses only the last frame rather than the file.

`session.lock` is a single-writer lease. Opening the same session for writing twice fails with
`SessionAlreadyOwnedError` rather than interleaving two writers.

::: warning One writer at a time
Two harness processes sharing a home is the most common cause of that error — for example a stray
test server and the app. Check for a second process before assuming the log is corrupt.
:::

## A workspace

A workspace is a durable record of one directory: a stable id, a canonical path, a display title and
the sessions that belong to it. It is invisible to the model — no tool, no prompt, no event.

The point of an id separate from the path is that moving or renaming a directory does not orphan its
history.

On a fresh install the first workspace is created for you under `~/Documents/galaxy-blackhole/`. An
installation from before that directory name existed keeps its original directory rather than being
silently duplicated.

## Resume, fork, export

| Action | What happens |
| --- | --- |
| Resume | Reopen the log for writing, appending synthetic closers for a turn that died mid-flight |
| Fork | Copy a prefix of the log into a new session with the parent recorded |
| Export | Read the log and render it; nothing is written back |

Because a turn that was interrupted keeps its `turn/start` with no `turn/end`, resume repairs the
log rather than pretending the turn completed.

## Interrupted sessions

A crash mid-turn leaves an unbalanced log. Persistence does not cut it short — resume appends the
closing events before publishing. Only a physically torn tail fragment is dropped.

## Listing them

```sh
blackhole sessions      # sessions in this workspace
blackhole logs 20        # recent runtime log lines
```

In the GUI, the sidebar groups sessions by workspace.