# Blackhole Auto

Blackhole Auto is the model Galaxy Blackhole ships with. It is the default for every new session and
it needs no provider account beyond the key you already entered for the product.

![The model selector in the composer, showing Auto as the active model](/shots/chat-main.png)

## What it does not do

Three limits that other products impose, and that this one does not:

### No token metering

There is no per-token charge and no token ledger. You are not watching a counter while a long task
runs.

### No plan tier cap

There is no credit balance and no monthly token quota that a session can exhaust. A large
refactor does not stop halfway because you crossed a threshold.

### No separate subscription per model

The key you enter once (`GBH_GALAXY_API_KEY`) serves the model and the web search tool alike. There
is no second signup to enable search.

## What it declares

The shipped configuration, identical in the base bundle and the web bundle:

```yaml
providers:
  gbh:
    displayName: Galaxy Blackhole
    api: openai-completions
    apiKeyEnv: GBH_GALAXY_API_KEY
    defaultContextWindow: 655360
    defaultMaxTokens: 32768
    models:
      - id: auto
        name: Auto
        contextWindow: 655360
        maxTokens: 32768
        input: [text, image]
        reasoningEfforts: { off: null, low: low, high: high, max: max }
```

| Field | Value | Meaning |
| --- | --- | --- |
| Context window | 655,360 tokens | What one request can carry |
| Max output | 32,768 tokens | Ceiling on one response |
| Input | text, image | Images attach directly |
| Reasoning | `off`, `low`, `high`, `max` | Selectable per session |

The model id is `auto` and the provider id is `gbh`. Older route names still resolve to these, so
existing profiles keep working.

## Choosing a reasoning level

Pick a level in the composer before sending, or pass it per run:

```sh
blackhole chat --thinking max
blackhole run "prove this invariant" --thinking high
```

`default` and `auto` send no thinking field at all, letting the service decide. Only levels the
declared model lists are ever sent — the CLI will not offer a level the route does not accept.

## Switching away

Blackhole Auto is the default, not a requirement. Open [Settings → Models](/settings/models) to add
another provider, or read [Add another provider](/models/providers) for the configuration
equivalent. A session records which model served it, so switching mid-project is safe.
