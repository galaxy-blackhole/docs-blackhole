# Model và provider

Harness nói chuyện với model qua một registry provider. Một **provider** là một route có tên, kèm giao
thức, endpoint và một tham chiếu credential; một **model** là một mục trên route đó.

## Có sẵn những gì

Ngay khi cài đã có một provider — `gbh` — mang một model, `auto`, mô tả ở
[Blackhole Auto](/vi/models/blackhole-auto).

## Bạn thêm được gì

Adapter hiểu bốn giao thức và kèm sẵn một catalogue gồm 42 provider id. Bất cứ mục nào trong catalogue
chỉ cần một tham chiếu credential, vì endpoint và giao thức đã biết trước.

| Dịch vụ | Khoá route | Tham chiếu key | Giao thức |
| --- | --- | --- | --- |
| Claude | `anthropic` | `ANTHROPIC_API_KEY` | `anthropic-messages` |
| ChatGPT | `openai` | `OPENAI_API_KEY` | `openai-completions` |
| Gemini | `google` | `GEMINI_API_KEY` | `google-generative-ai` |
| OpenRouter | `openrouter` | `OPENROUTER_API_KEY` | `openai-completions` |
| Groq | `groq` | `GROQ_API_KEY` | `openai-completions` |
| Mistral | `mistral` | `MISTRAL_API_KEY` | `openai-completions` |
| xAI | `xai` | `XAI_API_KEY` | `openai-completions` |
| DeepInfra | `deepinfra` | `DEEPINFRA_API_KEY` | `openai-completions` |

Catalogue đầy đủ còn có `google-vertex`, `amazon-bedrock`, `azure`, `openai-codex`,
`github-copilot`, `cerebras`, `fireworks`, `together`, `moonshotai`, `minimax`, `nvidia`,
`qwen-token-plan` và nhiều mục khác.

::: tip Catalogue và khai báo tay
Một route nêu id trong catalogue sẽ thừa hưởng giao thức và endpoint. Những route cần chữ ký hoặc
OAuth — Bedrock, Vertex, Azure, Codex — **chỉ** dùng được qua catalogue, vì schema không có trường cho
các loại credential đó.
:::

## Gateway do bạn tự dựng

Bất cứ thứ gì nói được một trong bốn giao thức đều dùng làm route khai báo tay được. Xem
[Thêm provider khác](/vi/models/providers) để biết đúng cú pháp YAML và những trường mà mỗi giao thức
yêu cầu.

## Credential đi về đâu

Một chỗ duy nhất, dù provider đến từ catalogue hay do bạn tự khai báo: một tham chiếu credential được
phân giải từ `~/.galaxy/credentials.yaml`, biến môi trường, hoặc một file `.env` — theo đúng thứ tự
đó. Đọc [API key](/vi/models/keys) để biết chuỗi phân giải và cách GUI ghi vào đó.
