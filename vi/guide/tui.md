# Giao diện terminal

`blackhole chat` mở một session tương tác ngay tại thư mục hiện tại.

![The chat surface with the composer, model selector and sidebar](/shots/chat-main.png)

## Phím tắt

| Phím | Hành động |
| --- | --- |
| Enter | Gửi; xếp hàng chờ hoặc điều hướng tuỳ theo cài đặt |
| Esc | Huỷ lượt đang chạy |
| Ctrl+C | Thoát |
| y / n | Trả lời prompt xin quyền của tool |
| `/` | Menu lệnh trong ô soạn thảo |

`/help` liệt kê toàn bộ phím tắt và lệnh slash.

## Header và `/session`

Header lúc khởi động nêu tên provider và model mà nó đã phân giải, cùng session mà nó đã mở.
`/session` in lại đúng những thông tin đó ngay giữa cuộc hội thoại — cách nhanh nhất để xác nhận model
nào đang thực sự phục vụ bạn sau một lần chỉnh sửa.

## Quyền

Với `--approval balanced`, các tool rủi ro sẽ dừng lại và hỏi. `y` cho phép một lần, `n` từ chối. Với
`--approval full` thì không có gì hỏi nữa — chỉ hợp lý khi bạn tin tưởng working tree của mình.

Trong một lần chạy phi tương tác, mọi quyền phải được cấp trước bằng `--allow-tool`; không có ai để mà
hỏi.

## Chế độ một phát

```sh
blackhole chat --once "summarise this repo"
blackhole run "add a health endpoint" --json
```

`run` là dạng hướng cho máy: một tác vụ, một kết quả cuối, `--json` để nhận về một object duy nhất.

## Bản ghi phiên

Mỗi phiên chat ghi `harness-<stamp>.log` và `chat-<stamp>.log` vào thư mục state, nên một session có thể
được dựng lại sau khi terminal đã đóng. `blackhole logs [n]` đọc runtime log.
