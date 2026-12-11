# Add another provider

There are two routes: the GUI, or a YAML file. Both end up writing the same `llm-pi-ai` configuration.

## Through the GUI

Open [Settings → Models](/settings/models) and press **Add model provider**. Two modes:

- **Third-party model provider** — pick from the catalogue (OpenAI, Anthropic, Google, and so on),
  paste a key, done.
- **Custom API model** — declare a new route yourself: provider id, display name, API protocol,
  base URL, and the list of models.

![The Models tab with its provider list and the Add button](/shots/settings-models.png)

## Through configuration

Add or extend the `llm-pi-ai` row. Put it in your profile's `cordis.patch.yml`:

```yaml
- id: llm-pi-ai
  config:
    providers:
      anthropic:
        apiKeyEnv: ANTHROPIC_API_KEY
        models:
          - id: claude-sonnet-4-5
            contextWindow: 200000
      openai:
        apiKeyEnv: OPENAI_API_KEY
      google:
        apiKeyEnv: GEMINI_API_KEY
```

Because a patch replaces `config` wholesale, restate any existing provider rows you want to keep.

::: warning Config replaces, it does not merge
Overriding one provider means writing the whole `providers` map. A partial merge would make the
effective configuration depend on layer order.
:::

## A hand-declared gateway

A route outside the catalogue must state its protocol and endpoint, and must list its models:

```yaml
- id: llm-pi-ai
  config:
    providers:
      acme-gateway:
        displayName: Acme Gateway
        apiKeyEnv: ACME_GATEWAY_API_KEY
        api: openai-completions
        baseURL: https://gateway.acme.example/v1
        compat:
          thinkingFormat: openrouter
        models:
          - id: acme-think
            name: Acme Think
            contextWindow: 262144
            maxTokens: 32768
            reasoningEfforts:
              off:
              high: high
              max: ultra
```

| Field | Required | Note |
| --- | --- | --- |
| `apiKeyEnv` | yes | A credential reference, not the key itself |
| `api` | for unknown routes | One of the four protocols |
| `baseURL` | for unknown routes | Full endpoint, no trailing slash |
| `models` | for unknown routes | Catalogue routes supply a default list; hand-declared ones do not |
| `contextWindow` / `maxTokens` | per model | Falls back to the route defaults |
| `models[].input` | no | `[text]` by default; add `image` for vision |
| `headers` | no | Extra request headers |
| `compat` | no | Protocol quirks, e.g. `thinkingFormat` |
| `modelOverrides` | no | Patch individual catalogue models; cannot be combined with `models` |

## The four protocols

| `api` value | Speaks |
| --- | --- |
| `openai-completions` | `/chat/completions` |
| `openai-responses` | The newer OpenAI Responses endpoint |
| `anthropic-messages` | Anthropic's Messages API |
| `google-generative-ai` | Google Generative AI |

Protocol nuances worth knowing:

- **Anthropic** endpoints take the base only (`https://gateway.example`); the SDK appends
  `/v1/messages`.
- **Gemini** requires a key — it will not run anonymous — and accepts exactly four reasoning levels:
  `minimal`, `low`, `medium`, `high`.
- **openai-completions** is the most forgiving; most self-hosted gateways implement it.

## Discovering models

Rather than typing model ids, ask the endpoint:

![The Models tab, where a provider card can fetch its model list](/shots/settings-models.png)

In the GUI, open a provider and press **Fetch available models**. It queries the route and offers
the result in a picker. Discovery works for the four protocols above and nothing else.

## Verify it took

```sh
gbh --profile web --dump-config | grep -A 20 llm-pi-ai
```

Or open the model selector in the composer — a new route appears there once the configuration
loads.
