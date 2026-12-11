# Command reference

Two commands exist, and they are different programs:

| Command | Package | Responsibility |
| --- | --- | --- |
| `blackhole` | `@galaxy-stack/blackhole-cli` | Terminal experience, harness discovery and repair, credentials, `doctor` |
| `gbh` | `@galaxy-blackhole/blackhole-harness` | Boot a profile, mount the plugin tree |

You will mostly type `blackhole`. `gbh` is what `blackhole` eventually launches, and it is useful
directly when working on configuration.

## The short version

```sh
blackhole chat                        # interactive TUI
blackhole run "add a health endpoint" # one task, one result
blackhole web                         # browser GUI
blackhole setup                       # store the API key
blackhole doctor                      # check key and connectivity
blackhole harness status              # which harness, from where
blackhole update                      # update CLI and harness
```

## Pages

- [blackhole commands](/cli/commands) — every command and its flags
- [gbh launcher](/cli/launcher) — profile boot, dump-config, plugin forwarding
- [Environment variables](/cli/environment) — the full list and what each one changes
- [MCP servers](/cli/mcp) — connecting external tool servers

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | Success |
| 1 | Harness missing or not runnable |
| 2 | Usage error |
| 3 | Key missing (setup with `--no-input`) |

`doctor` has its own scale — see [API keys](/models/keys#checking-a-key).
