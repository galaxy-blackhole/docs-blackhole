# Cài đặt: Model

Mọi thứ về việc nói chuyện với một provider model: những route nào tồn tại, mỗi route dùng key nào, và
mỗi route đưa ra những model nào.

![The Models tab with the provider list and the Add button](/shots/settings-models.png)

## Danh sách provider

Mỗi route đã cấu hình là một dòng:

| Thành phần | Ý nghĩa |
| --- | --- |
| Tên hiển thị | Lấy từ `displayName` của route |
| Nhãn **Self-configured** | Route do khai báo tay, không lấy từ catalogue |
| Chấm trạng thái | **API key configured** (đã có key) hoặc **API key missing** (thiếu key) |
| Edit | Mở trình sửa provider |
| Delete | Xoá route, có bước xác nhận |

Provider chưa có key trong lần chạy đầu sẽ hiện ra với thẻ thiết lập đã mở sẵn. Bạn có thể đóng nó và
tiếp tục mà không cấu hình gì, nếu mặc định phát hành đã đủ dùng.

## Thêm provider

**Add model provider** đưa ra hai chế độ, chuyển bằng một segmented control:

### Third-party model provider

Chọn từ catalogue và nhập một key. Vì catalogue đã mang sẵn giao thức và endpoint nên không còn gì phải
điền. Xem [Model và provider](/vi/models/) để biết danh sách.

### Custom API model

Tự khai báo một route:

| Trường | Ghi chú |
| --- | --- |
| Provider id | Khoá route, ví dụ `acme` |
| Tên hiển thị | Thứ giao diện hiện ra |
| Giao thức API | OpenAI Chat Completions, OpenAI Responses, Anthropic Messages, hoặc Gemini |
| Base URL | Endpoint đầy đủ |
| Models | Ít nhất một mục |

Route khai báo tay **bắt buộc** phải kèm danh sách model, vì không có gì khác mô tả nó.

## Trình sửa provider

**API key** — một ô chỉ ghi, có nút hiện/ẩn. Dòng trợ giúp nêu thứ tự phân giải và nơi lưu trữ, và đưa
ra *Use saved key* khi đã có key. Key không bao giờ được đọc ngược ra, chỉ được thay thế.

**Customized settings** — một mục mở rộng gồm:

| Thiết lập | Tác dụng |
| --- | --- |
| Tên hiển thị | Nhãn trong các bộ chọn |
| Base URL | Endpoint |
| Giao thức API | Nói định dạng đường truyền nào |
| Chính sách thử lại | Mặc định, chỉ lỗi tạm thời, hoặc mọi lỗi; số lần thử; bật/tắt và mã lỗi tuỳ chỉnh; độ trễ đầu; độ trễ tối đa; jitter; hệ số backoff |

**Danh sách model** — theo từng model: id, tên hiển thị (để trống thì lấy lại id), cửa sổ ngữ cảnh, số
token đầu ra tối đa, các loại đầu vào (text, image), và các mức suy luận kèm giá trị API mà mỗi mức ánh
xạ sang. Đổi thứ tự bằng tay cầm, xoá dòng, **Restore defaults**, hoặc **Fetch available models** để gọi
endpoint và chọn từ những gì nó báo về.

## Thông báo trạng thái

| Thông báo | Nguyên nhân |
| --- | --- |
| Read-only | Bản triển khai này lưu cài đặt ở nơi khác |
| Conflict | Ai đó đã đổi cùng nhóm cài đặt; tải lại trước khi lưu |
| Load failed | Kèm nút Retry |
| Saved {provider} | Xác nhận đã lưu |

## Onboarding lần chạy đầu

Tách khỏi tab này: một thông báo chào mừng (chỉ trên web) và bước **Add an API key to get started**.
Bước đó có một slot extension để nút đăng nhập có thể thay hẳn ô nhập key.

## Key thực sự đi đâu

Tham chiếu chính là `apiKeyEnv` của route. Khi route bỏ trống trường này, GUI tự suy ra
`<ROUTE>_API_KEY`. Cả hai cách đều ghi vào tài liệu credential dùng chung, nên CLI cũng thấy. Xem
[API key](/vi/models/keys).
