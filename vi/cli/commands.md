# Lệnh blackhole

### `chat`

Lệnh mặc định. Khởi chạy một host harness trên cổng loopback, trao đổi token, rồi điều khiển một
giao diện terminal qua đó.

| Cờ | Tác dụng |
| --- | --- |
| `--once "<text>"` | Chạy một lượt, in prompt, câu trả lời và log, rồi thoát |
| `--continue` | Tiếp tục session mới nhất trong workspace này |
| `--session <id>` | Tiếp tục một session cụ thể |
| `--harness-profile <name>` | Profile harness sẽ boot (mặc định `blackhole`) |
| `--approval full\|balanced` | `full` không bao giờ hỏi; `balanced` hỏi trước các tool rủi ro |
| `--tools-mode native\|ptc\|both` | Cách model gọi tool |
| `--thinking <level>` | `auto`, `off`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max` — mức nào có sẵn tuỳ model |
| `--profile coding\|assistant\|research` | Các giả định vận hành của agent |
| `--allow-tool <id>` | Cho phép một tool theo id chuẩn; lặp lại được |
| `--research` | Bật tìm kiếm và tải trang web |

Không có `--once` thì cần một TTY.

### `run "task"`

Một tác vụ, một kết quả cuối. Cùng bộ cờ như `chat`, cộng thêm:

| Cờ | Mặc định | Tác dụng |
| --- | --- | --- |
| `--json` | tắt | Ghi một kết quả duy nhất dạng máy đọc được |
| `--max-turns <n>` | 48 | Số lượt model được phép trong một lần chạy, 1–10000 |
| `--run-minutes <n>` | 15 | Hạn thời gian thực, 1–1440; giới hạn mọi lời gọi tool |

### `flow <file.json>`

Chạy một chuỗi prompt trong cùng một session, ghi log từng bước.

| Cờ | Tác dụng |
| --- | --- |
| `--flow-from <step>` | Tiếp tục từ một bước, cùng session và workspace |
| `--flow-until <step>` | Dừng sau một bước |
| `--flow-step-retries <n>` | Số lần thử thêm cho một bước bị lỗi transport làm chết, 0–10, mặc định 1 |
| `--flow-stop-on-error` | Dừng hẳn thay vì đi tiếp |
| `--flow-out <dir>` | Nơi ghi output của từng bước |

### `web`

Mở GUI trình duyệt.

| Cờ | Tác dụng |
| --- | --- |
| `--port <p>` | Mặc định 55906; `GBH_WEB_PORT` cũng đặt được |
| `--host <h>` | Địa chỉ bind |
| `--no-open` | Không mở trình duyệt |
| `--verbose` | Chi tiết khởi động nhiều hơn |
| `--profile <name>` | Profile harness, mặc định `web` |
| `--patch <file>` | Overlay bổ sung, lặp lại được |
| `--fix` | Sửa profile trước khi boot |
| `--dry-run` | In ra những gì sẽ xảy ra |

### `harness`

| Lệnh con | Tác dụng |
| --- | --- |
| `install` | Cài harness vào `~/.galaxy/harness/blackhole-harness`. Thứ tự: `--from`, rồi gói npm đã phát hành, rồi `git clone`, rồi archive của nhánh. Chỉ báo thành công khi entry của engine tồn tại |
| `status` | In ra harness đang dùng, nguồn của nó, version, node/bun, và runtime có mặt hay không |
| `remove` | Xoá `~/.galaxy/harness` sau khi xác nhận (`--yes` bỏ qua bước hỏi) |

Cờ của `install`: `--force`, `--dir <path>`, `--from <npm|zip-url|git-repo>`, `--no-deps`.

### `skills`

| Lệnh con | Tác dụng |
| --- | --- |
| `list` (mặc định) | Liệt kê các skill có sẵn |
| `show <id>` | Xem chi tiết một skill |
| `installed` | Liệt kê skill đã cài |
| `search <query>` | Tìm trong một index đã cấu hình |
| `install <id>` | Cài, tuỳ chọn `--skill-version <range>` |
| `update` | Cập nhật các skill đã cài |
| `remove <id>` | Gỡ một skill |

Cờ cho index: `--skills-index`, `--skills-dir`, `--skills-public-key`.

### `memory`

| Lệnh con | Tác dụng |
| --- | --- |
| `list` | Các ghi chú, gồm cả candidate |
| `search <query>` | Truy hồi các ghi chú đã xác nhận |
| `remember <key> <text>` | Lưu một ghi chú do người dùng xác nhận |
| `confirm <key>` | Thăng cấp candidate hiện tại |
| `history <key>` | Các revision và nguồn gốc |
| `forget <key>` | Xoá mọi revision của một key |
| `consolidate` | Dọn các revision bị thay thế và các vector mồ côi |
| `import-quasar <db>` | Nhập từ một kho khác |

### `mcp`

`mcp` kết nối các server đã cấu hình và liệt kê tool của chúng. `mcp login <server>` và
`mcp logout <server>` quản lý token OAuth cho các server khai báo `auth: oauth` qua HTTP.

### `sessions` / `logs [n]`

`sessions` liệt kê session của workspace hiện tại. `logs` in ra *n* dòng log runtime gần nhất, mặc
định 20, kẹp trong khoảng 1–200.

### `setup`

Hỏi API key và lưu nó dưới `GBH_GALAXY_API_KEY`. `--reset` thay key đang có; `--no-input` không hỏi
và thoát với mã 3 khi không có key nào.

### `config`

| Lệnh con | Tác dụng |
| --- | --- |
| `doctor` (mặc định) | Kiểm tra tài liệu credential dùng chung |
| `migrate` | Di trú tài liệu đó, kèm `--dry-run` và `--force` |
| `path` | In ra đường dẫn đang dùng |

### `doctor`, `migrate`, `update`

`doctor` kiểm tra key và endpoint. `migrate` sao chép `sessions/`, `storages/` và `attachments/` từ
một home cũ (`--from`, mặc định `~/.galaxy/gbh`) sang home của app. `update` cập nhật dependency
harness, rồi cập nhật CLI từ npm.

## Cờ toàn cục

| Cờ | Tác dụng |
| --- | --- |
| `--workspace <dir>` | Làm việc trong một thư mục mà không cần cd |
| `--state-dir <dir>` | Giữ state bên ngoài workspace; bắt buộc phải ở ngoài |
| `--session <id>` | Nhắm tới một session cụ thể |
| `--agent-config <json>` | Cấu hình agent viết trực tiếp |
| `--embedding-model`, `--embedding-base-url` | Endpoint cho bộ nhớ ngữ nghĩa |
| `--system-prompt-in-history` / `--no-...` | Buộc bật hoặc tắt việc đưa system prompt vào history |

## Không phải lệnh của blackhole

`blackhole plugin` không tồn tại — CLI báo đó là lệnh không xác định. Quản lý plugin dùng
`gbh plugin --profile <name> …`, mô tả ở [Launcher gbh](/vi/cli/launcher).
