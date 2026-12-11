# Thêm provider khác

Có hai đường: dùng GUI, hoặc dùng một file YAML. Cả hai rốt cuộc đều ghi ra cùng một cấu hình
`llm-pi-ai`.

## Qua GUI

Mở [Cài đặt → Model](/vi/settings/models) và bấm **Add model provider**. Hai chế độ:

- **Third-party model provider** — chọn từ catalogue (OpenAI, Anthropic, Google, v.v.), dán vào một
  key, xong.
- **Custom API model** — tự khai báo một route mới: provider id, tên hiển thị, giao thức API, base URL,
  và danh sách model.

![The Models tab with its provider list and the Add button](/shots/settings-models.png)

## Qua cấu hình

Thêm hoặc mở rộng dòng `llm-pi-ai`. Đặt nó trong `cordis.patch.yml` của profile bạn:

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

Vì một patch thay thế toàn bộ `config`, hãy khai báo lại mọi dòng provider hiện có mà bạn muốn giữ.

::: warning Cấu hình là thay thế, không phải hợp nhất
Ghi đè một provider nghĩa là viết lại cả map `providers`. Nếu hợp nhất từng phần thì cấu hình có hiệu
lực sẽ phụ thuộc vào thứ tự các lớp.
:::

## Gateway khai báo tay

Một route ngoài catalogue phải nêu rõ giao thức và endpoint, và phải liệt kê danh sách model:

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

| Trường | Bắt buộc | Ghi chú |
| --- | --- | --- |
| `apiKeyEnv` | có | Một tham chiếu credential, không phải bản thân key |
| `api` | với route lạ | Một trong bốn giao thức |
| `baseURL` | với route lạ | Endpoint đầy đủ, không có dấu gạch chéo cuối |
| `models` | với route lạ | Route trong catalogue có danh sách mặc định; route khai báo tay thì không |
| `contextWindow` / `maxTokens` | theo từng model | Không có thì lấy mặc định của route |
| `models[].input` | không | Mặc định `[text]`; thêm `image` để nhận ảnh |
| `headers` | không | Header bổ sung cho request |
| `compat` | không | Các điểm lệch giao thức, ví dụ `thinkingFormat` |
| `modelOverrides` | không | Vá từng model của catalogue; không dùng chung được với `models` |

## Bốn giao thức

| Giá trị `api` | Nói giao thức |
| --- | --- |
| `openai-completions` | `/chat/completions` |
| `openai-responses` | Endpoint OpenAI Responses mới hơn |
| `anthropic-messages` | Messages API của Anthropic |
| `google-generative-ai` | Google Generative AI |

Vài điểm khác biệt đáng biết:

- Endpoint **Anthropic** chỉ nhận phần base (`https://gateway.example`); SDK tự nối thêm
  `/v1/messages`.
- **Gemini** bắt buộc phải có key — nó không chạy ẩn danh — và chỉ chấp nhận đúng bốn mức suy luận:
  `minimal`, `low`, `medium`, `high`.
- **openai-completions** là giao thức dễ tính nhất; phần lớn gateway tự dựng đều cài đặt nó.

## Dò danh sách model

Thay vì gõ tay model id, hãy hỏi endpoint:

![The Models tab, where a provider card can fetch its model list](/shots/settings-models.png)

Trong GUI, mở một provider và bấm **Fetch available models**. Nó gọi route rồi đưa kết quả ra một bộ
chọn. Tính năng dò chỉ chạy với bốn giao thức trên và không gì khác.

## Xác nhận đã ăn cấu hình

```sh
gbh --profile web --dump-config | grep -A 20 llm-pi-ai
```

Hoặc mở bộ chọn model trong khung soạn tin — route mới sẽ hiện ra ở đó khi cấu hình nạp xong.
