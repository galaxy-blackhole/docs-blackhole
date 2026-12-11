# Settings: Models

Everything about talking to a model provider: which routes exist, what key each uses, and which
models each route offers.

![The Models tab with the provider list and the Add button](/shots/settings-models.png)

## The provider list

One row per configured route:

| Element | Meaning |
| --- | --- |
| Display name | From the route's `displayName` |
| **Self-configured** tag | The route was declared by hand, not taken from the catalogue |
| Status dot | **API key configured** or **API key missing** |
| Edit | Opens the provider editor |
| Delete | Removes the route, with a confirmation |

A provider with no key on first launch appears with its setup card already open. You can close it
and continue without configuring anything if the shipped default works.

## Adding a provider

**Add model provider** offers two modes, switched with a segmented control:

### Third-party model provider

Pick from the catalogue and enter a key. Because the catalogue carries protocol and endpoint, there
is nothing else to fill in. See [Models and providers](/models/) for the list.

### Custom API model

Declare a route yourself:

| Field | Note |
| --- | --- |
| Provider id | The route key, e.g. `acme` |
| Display name | What the UI shows |
| API protocol | OpenAI Chat Completions, OpenAI Responses, Anthropic Messages, or Gemini |
| Base URL | Full endpoint |
| Models | At least one entry |

A hand-declared route **must** carry a model list, because nothing describes it otherwise.

## The provider editor

**API key** — a write-only field with a show/hide toggle. The help text names the resolution order
and the storage location, and offers *Use saved key* when one exists. Keys are never read back, only
replaced.

**Customized settings** — a disclosure containing:

| Setting | Effect |
| --- | --- |
| Display name | Label in pickers |
| Base URL | Endpoint |
| API protocol | Which wire format to speak |
| Retry policy | Default, transient errors only, or all errors; attempt count; enabled and custom error codes; initial delay; maximum delay; jitter; backoff factor |

**Model list** — per model: id, display name (empty falls back to the id), context window, maximum
output tokens, input kinds (text, image), and reasoning levels with the API value each maps to.
Reorder with the handles, delete rows, **Restore defaults**, or **Fetch available models** to query
the endpoint and pick from what it reports.

## Status messages

| Message | Cause |
| --- | --- |
| Read-only | This deployment stores settings elsewhere |
| Conflict | Someone changed the same settings; reload before saving |
| Load failed | With a Retry button |
| Saved {provider} | Confirmation |

## First-run onboarding

Separate from this tab: a welcome notice (web only) and a **Add an API key to get started** step.
That step has an extension slot so a sign-in button can replace the key field entirely.

## Where the key actually goes

The reference is the route's `apiKeyEnv`. When a route omits it, the GUI derives `<ROUTE>_API_KEY`.
Either way it is written to the shared credential document, so the CLI sees it too. See
[API keys](/models/keys).
