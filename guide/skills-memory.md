# Skills and memory

Two separate stores, often confused because both make the agent better at your project over time.

## Skills

A skill is a packaged instruction set the agent can discover and load when relevant. It is not a
tool: loading a skill adds context, not a callable.

```sh
blackhole skills                     # what is available
blackhole skills show <id>            # read one
blackhole skills search <query>       # search a configured index
blackhole skills install <id>
blackhole skills update
blackhole skills remove <id>
```

An index is a URL or a local directory, with an optional public key for signature checking:
`--skills-index`, `--skills-dir`, `--skills-public-key`, and `--skill-version <range>` to pin.

The model reaches skills through a tool, so whether a skill is *visible* depends on the preset — a
preset without the skill tool sees none.

## Memory

Memory is the workspace's own notes, and it has a confirmation step on purpose.

| Command | Effect |
| --- | --- |
| `memory list` | Notes, including unconfirmed candidates |
| `memory search <query>` | Recall confirmed notes |
| `memory remember <key> <text>` | Store a note you vouched for |
| `memory confirm <key>` | Promote a candidate the agent proposed |
| `memory history <key>` | Every revision and where it came from |
| `memory forget <key>` | Delete all revisions |
| `memory consolidate` | Prune superseded revisions and orphan vectors |

The agent proposes; you confirm. A candidate that never gets confirmed never becomes recall.

### Semantic recall

`--embedding-model` and `--embedding-base-url` point recall at an embedding endpoint. Without one,
recall is lexical rather than vector-based.

## Which one to reach for

| Need | Use |
| --- | --- |
| Reusable instructions, procedures, checklists | Skill |
| Facts about this project that outlive a session | Memory |
| Facts about one conversation | Just say it; it is in the session log |