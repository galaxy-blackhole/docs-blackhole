# Galaxy Blackhole là gì

Galaxy Blackhole là một harness agent: runtime đặt model ngôn ngữ vào vòng lặp với tool, một log hội
thoại bền vững, và vài giao diện phía trên — TUI terminal, GUI trình duyệt, app desktop. Nó không phải
một model và không phải một cửa sổ chat. Nó là cỗ máy bên dưới, ghép từ các plugin thay thế được.

Ba mảnh đi cùng nhau:

| Mảnh | Gói npm | Là gì |
| --- | --- | --- |
| `blackhole` | `@galaxy-stack/blackhole-cli` | Trải nghiệm terminal: TUI, chạy tác vụ, chạy flow, skill, bộ nhớ, MCP, và launcher cho GUI |
| harness | `@galaxy-blackhole/blackhole-harness` | Bản thân runtime — cây plugin, vòng lặp agent, session log, pipeline tool, adapter model, host web |
| app desktop | `blackhole-desktop` | Cửa sổ native (Tauri) bọc cùng harness, kèm runtime Node riêng |

`blackhole` phụ thuộc harness, nên cài CLI là cài cả hai. Bạn không bao giờ cài harness bằng tay.

## Model có sẵn

Blackhole Auto là model mặc định, chạy trên hạ tầng suy luận của Galaxy Blackhole và đi kèm sản phẩm:

- **Không đếm token.** Không tính tiền theo token, không có sổ token phải dõi.
- **Không giới hạn theo gói.** Không có số dư credit, không có hạn mức token tháng mà một phiên dài
  có thể làm cạn.
- **Ngữ cảnh lớn.** 655.360 token cửa sổ ngữ cảnh và 32.768 token đầu ra mỗi request, theo cấu hình
  phát hành.
- **Mức suy luận.** `off`, `low`, `high`, `max` chọn được theo từng phiên.

Mặc định đó là điểm khởi đầu, không phải rào. Cùng harness đó chạy được Claude, ChatGPT, Gemini,
OpenRouter, gateway tự dựng, hay bất cứ thứ gì nói giao thức OpenAI, Anthropic hoặc Google — xem
[Thêm provider khác](/vi/models/providers). Bạn có thể chạy nhiều provider song song và đổi theo
từng phiên.

## Vì sao xây bằng plugin

Phần lớn sản phẩm agent hard-code vòng lặp rồi gắn tính năng lên. Ở đây chính vòng lặp là plugin, và
adapter model, registry tool, kho session cũng vậy. Hệ quả thực tế:

- **Đổi model không đổi bộ tool.** Adapter model là một seam; tool model nhìn thấy không xê dịch khi
  bạn đổi provider.
- **Tắt một tính năng là đổi cấu hình**, không phải gỡ cài. Bundle bật tắt từ GUI và có hiệu lực khi
  reload.
- **Bên thứ ba thêm được năng lực mà không cần fork.** Một bundle phát hành một lớp cấu hình kèm code
  nó mount; harness ghép nó bên cạnh những gì đã có.

## Session log là nguồn sự thật

Mỗi hội thoại là một danh sách event có kiểu, chỉ ghi thêm, nằm trên đĩa. Message gửi cho model được
*suy ra* từ log đó chứ không lưu riêng bên cạnh. Do đó:

- Resume một phiên không thể mâu thuẫn với những gì model đã thấy.
- Fork một phiên là sao chép một tiền tố của log, không phải tuần tự hoá lại lịch sử chat.
- Export, replay và kiểm tra đều đọc cùng một bản ghi.

Đó là lý do [Session và workspace](/vi/guide/sessions) nên đọc sớm: hiểu log là hiểu phần lớn hành vi
của sản phẩm.

## Tài liệu này gồm gì

- [Cài đặt](/vi/guide/install) — gói npm, bản desktop, yêu cầu hệ thống.
- [Kiến trúc](/vi/guide/architecture) — profile, bundle, seam, chu trình một lượt.
- [CLI](/vi/cli/commands) — từng lệnh và từng cờ.
- [Model](/vi/models/) — Blackhole Auto, thêm provider, API key.
- [Plugin](/vi/plugins/) — bundle chính thức, bảng công tắc, Khám phá, viết plugin.
- [Cài đặt](/vi/settings/general) — từng dòng trong popup Cài đặt.