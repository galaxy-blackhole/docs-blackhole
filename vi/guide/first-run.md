# Lần chạy đầu tiên

Giả sử [cài đặt](/vi/guide/install) đã xong, đây là con đường ngắn nhất để có một session chạy được.

## 1. Lưu key

```sh
blackhole setup
```

Lệnh này sẽ hỏi, ghi `GBH_GALAXY_API_KEY` vào tài liệu credential với mode `600`, và cho bạn biết nó
nằm ở đâu. Bỏ qua bước này nếu bạn đã export biến đó.

## 2. Xác nhận nó chạy được

```sh
blackhole doctor
```

Exit `0` nghĩa là key có mặt và endpoint đã trả lời. Với mã khác, đọc [API key](/vi/models/keys#kiem-tra-mot-key)
để biết mã đó nghĩa là gì.

## 3. Nói chuyện với nó

```sh
blackhole chat
```

Gõ một yêu cầu. Ô soạn thảo nhận `/` cho lệnh và `@` cho file. Bộ chọn model trong ô soạn thảo hiện
**Auto** — đó là Blackhole Auto, được mô tả ở [Blackhole Auto](/vi/models/blackhole-auto).

Khi chỉ cần một tác vụ với một câu trả lời:

```sh
blackhole run "list the TODOs in this repo and rank them by risk"
```

## 4. Hoặc dùng GUI

```sh
blackhole web
```

Lệnh này mở `http://127.0.0.1:55906/?token=…`. Token chính là phần xác thực — URL chính là credential,
nên hãy coi một địa chỉ bị sao chép y như một mật khẩu bị sao chép.

App desktop là cùng giao diện đó trong một cửa sổ native; xem [cài đặt](/vi/guide/install).

## 5. Biết mình đang ở đâu

| Khái niệm | Ở đây nghĩa là gì |
| --- | --- |
| Session | Một hội thoại, một log chỉ ghi thêm |
| Workspace | Một thư mục được ghi lại; các session đều thuộc về một workspace |
| Profile | Chồng bundle mà app này được boot từ đó |
| Preset | Bộ tool và prompt mà một session chạy bên dưới |

[Session và workspace](/vi/guide/sessions) đi kỹ vào hai khái niệm đầu tiên.

## Những vướng mắc thường gặp ở lần chạy đầu

**`blackhole chat` không chịu khởi động.** Không có `--once` thì nó cần một TTY. Trong CI hãy dùng
`blackhole run` hoặc `blackhole chat --once`.

**Thiếu harness.** `blackhole chat` sẽ ngỏ ý cài nó nếu terminal đang tương tác. Trong script, hãy
chạy `blackhole harness install` trước.

**GUI hiện trang trắng.** `apps/web/dist` là bản build, không phải bản sửa trực tiếp; đổi source thì
phải build lại. Package đã phát hành thì đã chứa sẵn bản build đó.

**Cổng đã bị chiếm.** Truyền `--port` hoặc đặt `GBH_WEB_PORT`.
