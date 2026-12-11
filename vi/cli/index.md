# Tham chiếu lệnh

Có hai lệnh, và chúng là hai chương trình khác nhau:

| Lệnh | Gói | Phụ trách |
| --- | --- | --- |
| `blackhole` | `@galaxy-stack/blackhole-cli` | Trải nghiệm terminal, tìm và sửa harness, credential, `doctor` |
| `gbh` | `@galaxy-blackhole/blackhole-harness` | Boot một profile, mount cây plugin |

Bạn sẽ chủ yếu gõ `blackhole`. `gbh` là thứ `blackhole` cuối cùng sẽ khởi chạy, và dùng trực tiếp nó
cũng hữu ích khi đang làm việc với cấu hình.

## Bản ngắn

```sh
blackhole chat                        # interactive TUI
blackhole run "add a health endpoint" # one task, one result
blackhole web                         # browser GUI
blackhole setup                       # store the API key
blackhole doctor                      # check key and connectivity
blackhole harness status              # which harness, from where
blackhole update                      # update CLI and harness
```

## Các trang

- [Lệnh blackhole](/vi/cli/commands) — từng lệnh và từng cờ
- [Launcher gbh](/vi/cli/launcher) — boot profile, dump-config, chuyển tiếp plugin
- [Biến môi trường](/vi/cli/environment) — danh sách đầy đủ và mỗi biến thay đổi điều gì
- [MCP server](/vi/cli/mcp) — kết nối các server tool bên ngoài

## Mã thoát

| Mã | Ý nghĩa |
| --- | --- |
| 0 | Thành công |
| 1 | Thiếu harness hoặc harness không chạy được |
| 2 | Lỗi cách dùng lệnh |
| 3 | Thiếu key (setup với `--no-input`) |

`doctor` có thang riêng — xem [API key](/vi/models/keys).
