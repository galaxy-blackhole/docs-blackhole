# API keys

Every credential is addressed by a **reference** — a name like `GBH_GALAXY_API_KEY` — never by
inlining the secret in configuration.

## Where a key is looked up

In order, first match wins:

1. The managed credential document at `$GBH_HOME/.credentials.yaml`
2. The shared ecosystem document at `~/.galaxy/credentials.yaml` (read-only here), overridable with
   `GBH_CREDENTIALS`
3. The environment at launch
4. `<cwd>/.env`
5. `$GBH_HOME/.env`

The shared document is the one the GUI writes to, so a key entered in the browser is visible to every
Galaxy Blackhole surface on the machine.

## The file

```yaml
version: 1
refs:
  GBH_GALAXY_API_KEY: <key>
  ANTHROPIC_API_KEY: <key>
```

The file must be mode `600` on POSIX. An empty value is rejected rather than treated as unset.

::: warning Write-only from the GUI
The settings dialog stores a key and shows only a masked preview afterwards. It cannot read your key
back — that is why "replace" is the only action, not "view".
:::

## GBH_GALAXY_API_KEY

This is the one key the default configuration needs. It serves two things:

| Consumer | Uses it for |
| --- | --- |
| `llm-pi-ai` route `gbh` | Blackhole Auto model calls |
| web search | The search and fetch tools |

Three ways to set it:

**Through the CLI:**

```sh
blackhole setup            # prompts, stores under GBH_GALAXY_API_KEY
blackhole setup --reset    # replace an existing key
```

**Through the GUI:** [Settings → Models](/settings/models), or the first-run dialog. The Plugins page
also has a **Web search** card with its own key field, writing the same reference.

**Through the environment:**

```sh
export GBH_GALAXY_API_KEY=<key>
```

An environment value beats the file, which is convenient for CI and unhelpful if a stale export
shadows a key you just rotated.

## Adding keys for other providers

Whatever reference a route names in `apiKeyEnv`, that is the name to store:

```yaml
- id: llm-pi-ai
  config:
    providers:
      anthropic:
        apiKeyEnv: ANTHROPIC_API_KEY
```

Then add `ANTHROPIC_API_KEY` to the credential document, or export it. When a route omits
`apiKeyEnv`, the GUI derives `<ROUTE>_API_KEY` and stores under that name.

## Checking a key

```sh
blackhole doctor
```

| Exit | Meaning |
| --- | --- |
| 0 | Key present and the endpoint answered |
| 1 | No key found |
| 2 | Network blocked |
| 3 | Key rejected by the service |
| 4 | Some other answer |

`doctor` prints the key masked and names the endpoint it reached, so a wrong `baseURL` is visible
without printing the secret.
