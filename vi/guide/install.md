# Cài đặt

Hai đường vào: CLI qua npm, hoặc app desktop. Cả hai chạy cùng một harness.

## Yêu cầu

- **Node.js 22.13 trở lên** cho CLI npm. Launcher harness ưu tiên Node tìm được qua `GBH_NODE`, rồi
  nvm mới nhất, rồi `PATH`, rồi `/usr/local/bin/node`, rồi `/opt/homebrew/bin/node`.
- **Khoảng 500 MB đĩa** cho cây harness đã cài.
- Một endpoint model. Blackhole Auto được cấu hình sẵn; nếu bạn thay bằng provider khác thì cần key
  của provider đó.

## Cách 1 — CLI qua npm

```sh
npm i -g @galaxy-stack/blackhole-cli
blackhole --version
```

Lệnh này cài CLI và, như một dependency, cài luôn harness. Kiểm chứng cả hai:

```sh
blackhole --version     # version CLI, ví dụ 3.1.17
blackhole harness status
```

`harness status` in ra harness đang dùng, nguồn gốc, version, Node và bun tìm được, và runtime có
mặt hay không. Một bản cài khoẻ mạnh trông như:

```
version: 0.2.39
node: v26.9.0
runtime: apps/cli/lib/bin.js present
GBH_HOME: ~/.galaxy/blackhole
```

Nếu `harness status` không tìm thấy harness, `blackhole chat` và `blackhole web` sẽ hỏi có cài
không. Trong script không tương tác, chúng in lệnh cần chạy thay vì hỏi.

## Cách 2 — app desktop

Tải bộ cài cho nền tảng của bạn từ
[trang release](https://github.com/galaxy-blackhole/blackhole-desktop/releases):

| Nền tảng | Tệp |
| --- | --- |
| macOS (Apple silicon) | `.dmg`, arm64 |
| macOS (Intel) | `.dmg`, x64 |
| Windows | `.exe` (bộ cài NSIS) |
| Linux | `.AppImage` và `.deb` |

App desktop mang theo runtime Node riêng và một bản harness dưới `Contents/Resources/`, nên không cần
cài Node và **không** đi theo `blackhole update`. Nâng cấp bằng cách cài bản release mới hơn.

App lắng nghe cổng **55907** mặc định, giữ dữ liệu ở `~/.galaxy/blackhole`, và ghi log vào
`~/Library/Logs/Galaxy Blackhole/desktop-55907.log` trên macOS.

::: tip Desktop và CLI dùng chung home
Cả hai dùng `~/.galaxy/blackhole` cho profile, session và credential, nên một phiên bắt đầu ở app này
hiện ra ở app kia.
:::

## Cổng

| Bề mặt | Cổng mặc định |
| --- | --- |
| harness mặc định | 55905 |
| `blackhole web` | 55906 |
| app desktop | 55907 |
| bản preview desktop | 55950 |

Đổi bằng `--port`, hoặc đặt `GBH_WEB_PORT` cho `blackhole web`.

## Đặt API key

Blackhole Auto cần key Galaxy Blackhole. Đường nhanh nhất:

```sh
blackhole setup
```

Lệnh này hỏi key và lưu dưới tham chiếu credential `GBH_GALAXY_API_KEY` trong
`~/.galaxy/credentials.yaml` với mode `600`. Trong GUI, cùng key đó nhập ở
[Cài đặt → Model](/vi/settings/models) hoặc ở hộp thoại lần chạy đầu.

Kiểm chứng:

```sh
blackhole doctor
```

Mã thoát: `0` kết nối được, `1` không có key, `2` mạng bị chặn, `3` key bị từ chối, `4` lỗi khác.

Xem [API key](/vi/models/keys) để biết đầy đủ thứ tự phân giải và cách dùng biến môi trường.

## Dữ liệu nằm ở đâu

| Đường dẫn | Nội dung |
| --- | --- |
| `~/.galaxy/blackhole/profiles/<name>/` | Một profile boot được: `package.json` liệt kê bundle, cộng `cordis.patch.yml` |
| `~/.galaxy/blackhole/sessions/` | Session log, nhóm theo workspace |
| `~/.galaxy/blackhole/cordis.patch.yml` | Override riêng máy, áp trên lớp profile |
| `~/.galaxy/credentials.yaml` | Kho credential dùng chung |
| `~/.galaxy/harness/blackhole-harness` | Harness do `blackhole harness install` cài |
| `~/.galaxy/agent/` | Thư mục state mặc định của CLI: log, database bộ nhớ |

`GBH_HOME` đổi chỗ home harness; `GBH_CREDENTIALS` đổi chỗ tệp credential.

## Cập nhật

```sh
blackhole update
```

Lệnh này cập nhật dependency harness rồi cập nhật CLI từ npm. Nó **không** cập nhật app desktop — cài
bản release mới cho việc đó.