# Biến môi trường

Mọi thứ ở đây đều do CLI đọc. Bản thân harness đọc các tham chiếu credential được nêu trong cấu
hình, đó là một cơ chế khác — xem [API key](/vi/models/keys).

## Đường dẫn và danh tính

| Biến | Tác dụng |
| --- | --- |
| `GBH_HOME` | Home của harness. Mặc định `~/.galaxy/blackhole` |
| `GBH_CREDENTIALS` | Đường dẫn tài liệu credential. Mặc định `~/.galaxy/credentials.yaml` |
| `GBH_GALAXY_API_KEY` | Bản thân key, đặt ngoài file. Được ưu tiên hơn tài liệu credential |
| `GBH_GALAXY_BASE_URL` | Ghi đè endpoint tìm kiếm, dùng cho môi trường staging |

## Tìm harness

Theo thứ tự, gặp cái đầu tiên là thắng:

| Biến | Tác dụng |
| --- | --- |
| `GBH_TAURI_ROOT` | Trỏ tới một bản checkout harness có sẵn. Ưu tiên cao nhất |
| `GBH_HARNESS_PACKAGE` | Đổi tên gói npm mà CLI cài |
| `GBH_HARNESS_SPEC` | Ghim một version hoặc dist-tag |
| `GBH_TAURI_REPO`, `GBH_TAURI_ARCHIVE`, `GBH_TAURI_BRANCH` | Đổi nguồn tải về |
| `GBH_NPM` | Đường dẫn tới npm khi CLI không tìm thấy nó |

## Runtime

| Biến | Tác dụng |
| --- | --- |
| `GBH_NODE` | Ghim binary node mà launcher dùng |
| `GBH_BUN` (hoặc `BUN_BIN`) | Ghim binary bun |

## Web và ghi log

| Biến | Tác dụng |
| --- | --- |
| `GBH_WEB_PORT` | Cổng mặc định cho `blackhole web`, thấp hơn `--port` |
| `GBH_WEB_VERBOSE` | Bật các thông báo về favicon, tham chiếu credential và sửa host |
| `GBH_LOG=debug` | Log launcher chi tiết |
| `GBH_MCP_SOURCE=npm` | Lấy MCP server từ npm thay vì các bản đóng gói kèm |

## Các biến CLI dọn dẹp

`GBH_PROFILE`, `GBH_DESKTOP_PORT`, `GBH_PORT`, `GBH_REPO_ROOT`, `GBH_REPO`, `GBH_CLI` và
`GBH_PACKAGED` bị gỡ khỏi môi trường của tiến trình con khi boot web, để một lần boot lồng nhau
không vô tình kế thừa profile của tiến trình cha. `GBH_PACKAGED=1` được đặt khi runtime đã có sẵn.
