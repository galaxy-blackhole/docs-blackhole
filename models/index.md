# Models and providers

The harness talks to models through a provider registry. A **provider** is a named route with a
protocol, an endpoint and a credential reference; a **model** is one entry on that route.

## What ships

Out of the box there is one provider — `gbh` — carrying one model, `auto`, described in
[Blackhole Auto](/models/blackhole-auto).

## What you can add

The adapter understands four protocols and ships a catalogue of 42 provider ids. Anything in the
catalogue needs only a credential reference, because the endpoint and protocol are already known.

| Service | Route key | Key reference | Protocol |
| --- | --- | --- | --- |
| Claude | `anthropic` | `ANTHROPIC_API_KEY` | `anthropic-messages` |
| ChatGPT | `openai` | `OPENAI_API_KEY` | `openai-completions` |
| Gemini | `google` | `GEMINI_API_KEY` | `google-generative-ai` |
| OpenRouter | `openrouter` | `OPENROUTER_API_KEY` | `openai-completions` |
| Groq | `groq` | `GROQ_API_KEY` | `openai-completions` |
| Mistral | `mistral` | `MISTRAL_API_KEY` | `openai-completions` |
| xAI | `xai` | `XAI_API_KEY` | `openai-completions` |
| DeepInfra | `deepinfra` | `DEEPINFRA_API_KEY` | `openai-completions` |

The full catalogue also covers `google-vertex`, `amazon-bedrock`, `azure`, `openai-codex`,
`github-copilot`, `cerebras`, `fireworks`, `together`, `moonshotai`, `minimax`, `nvidia`,
`qwen-token-plan` and others.

::: tip Catalogue versus hand-declared
A route that names a catalogue id inherits protocol and endpoint. Routes needing signatures or
OAuth — Bedrock, Vertex, Azure, Codex — are **only** usable through the catalogue, because the
schema has no fields for those credentials.
:::

## A gateway you run yourself

Anything speaking one of the four protocols works as a hand-declared route. See
[Add another provider](/models/providers) for the exact YAML and the fields each protocol requires.

## Where the credential goes

One place, whether the provider came from the catalogue or you declared it: a credential reference
resolved from `~/.galaxy/credentials.yaml`, the environment, or a `.env` file — in that order. Read
[API keys](/models/keys) for the resolution chain and how the GUI writes to it.
