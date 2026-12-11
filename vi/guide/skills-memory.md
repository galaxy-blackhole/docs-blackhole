# Skill và bộ nhớ

Hai kho riêng biệt, hay bị nhầm vì cả hai đều làm agent giỏi hơn với dự án của bạn theo thời gian.

## Skill

Một skill là một bộ chỉ dẫn được đóng gói, agent có thể phát hiện và nạp khi thấy phù hợp. Nó không
phải một tool: nạp một skill là thêm ngữ cảnh, không phải thêm thứ gọi được.

```sh
blackhole skills                     # what is available
blackhole skills show <id>            # read one
blackhole skills search <query>       # search a configured index
blackhole skills install <id>
blackhole skills update
blackhole skills remove <id>
```

Một index là một URL hoặc một thư mục cục bộ, kèm public key tuỳ chọn để kiểm tra chữ ký:
`--skills-index`, `--skills-dir`, `--skills-public-key`, và `--skill-version <range>` để ghim phiên
bản.

Model tiếp cận skill thông qua một tool, nên việc một skill có *nhìn thấy được* hay không phụ thuộc vào
preset — một preset không có skill tool thì không thấy skill nào.

## Bộ nhớ

Bộ nhớ là phần ghi chú riêng của workspace, và nó cố ý có thêm một bước xác nhận.

| Lệnh | Tác dụng |
| --- | --- |
| `memory list` | Các ghi chú, kể cả những ứng viên chưa được xác nhận |
| `memory search <query>` | Truy hồi các ghi chú đã xác nhận |
| `memory remember <key> <text>` | Lưu một ghi chú do chính bạn bảo chứng |
| `memory confirm <key>` | Nâng một ứng viên do agent đề xuất lên thành ghi chú chính thức |
| `memory history <key>` | Mọi revision và nguồn gốc của từng bản |
| `memory forget <key>` | Xoá toàn bộ các revision |
| `memory consolidate` | Cắt tỉa các revision đã bị thay thế và những vector mồ côi |

Agent đề xuất; bạn xác nhận. Một ứng viên không bao giờ được xác nhận thì cũng không bao giờ trở thành
thứ được truy hồi.

### Truy hồi ngữ nghĩa

`--embedding-model` và `--embedding-base-url` trỏ tính năng truy hồi tới một endpoint embedding. Không
có endpoint đó, truy hồi dựa trên từ vựng thay vì dựa trên vector.

## Khi nào dùng cái nào

| Nhu cầu | Dùng |
| --- | --- |
| Chỉ dẫn, quy trình, checklist dùng lại được | Skill |
| Sự thật về dự án này, sống lâu hơn một session | Bộ nhớ |
| Sự thật chỉ thuộc về một hội thoại | Cứ nói ra; nó đã nằm trong session log |
