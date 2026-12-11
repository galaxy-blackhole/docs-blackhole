# Xử lý sự cố

## Không tìm thấy harness

```sh
blackhole harness status
```

Lệnh này in ra kết quả của chuỗi tìm kiếm cùng nguồn gốc của thứ nó tìm được. Nếu không tìm thấy gì:

```sh
blackhole harness install
```

Một cây cài đặt khoẻ mạnh có `apps/cli/lib/bin.js`. Bộ cài từ chối báo thành công khi thiếu file đó, nên
một kết quả xanh nghĩa là engine thực sự đã có mặt.

## Key bị từ chối

```sh
blackhole doctor
```

| Mã thoát | Bước tiếp theo |
| --- | --- |
| 1 | Không tìm thấy key — chạy `blackhole setup` |
| 2 | Mạng bị chặn — kiểm tra proxy, firewall, DNS |
| 3 | Key bị từ chối — xoay key mới, rồi chạy `blackhole setup --reset` |
| 4 | Endpoint trả về một thứ không như mong đợi — kiểm tra `baseURL` |

Biến môi trường thắng file. Một dòng `export GBH_GALAXY_API_KEY=…` cũ nằm trong profile shell sẽ che
mất key bạn vừa xoay và tạo ra đúng triệu chứng này.

## SessionAlreadyOwnedError

Hai tiến trình đang cùng ghi một session. Tìm tiến trình thứ hai:

```sh
lsof -nP -iTCP:<port> -sTCP:LISTEN
```

Thủ phạm thường là những test server chạy sót lại dùng chung `~/.galaxy/blackhole`, nhất là những cái bị
bỏ quên chạy hàng ngày trời.

## Một session không chịu mở

Nếu thông báo nêu tên một loại event và nói nó *unknown to this harness and not marked ignorable*, thì
log đã được ghi bởi một bản build khai báo loại event mà bản build này không biết. Hãy cập nhật harness;
đừng sửa tay vào log.

Thông báo đó là một sự từ chối đoán bừa, không phải hỏng dữ liệu. Log vẫn nguyên vẹn.

## GUI web trắng trơn

`apps/web/dist` là một build artifact. Một bản checkout mã nguồn cần `pnpm run build:artifacts`, hoặc một
dev server tự build lại các bundle client. Gói npm đã phát hành thì đã mang sẵn bản build.

## Cổng đã bị dùng

| Bề mặt | Mặc định |
| --- | --- |
| harness | 55905 |
| `blackhole web` | 55906 |
| desktop | 55907 |

Truyền `--port`, hoặc đặt `GBH_WEB_PORT`.

## Gạt công tắc plugin mà không có tác dụng

Nếu GUI báo cần khởi động lại, thì profile đã thay đổi nhưng bản build này không có hot reload. Nếu
không, hãy kiểm tra rằng bundle có khai báo manifest và có liệt kê nền tảng của bạn:

```sh
gbh --profile web --dump-config | grep -A3 <bundle-id>
```

## Một bản patch không có tác dụng

`config` thay thế toàn bộ chứ không merge, và `insert` đi kèm `id` chỉ rơi được vào bên trong một dòng
group. Hãy dump cây đã được ghép lại — không phải file bạn vừa sửa — để xem cái gì thực sự được áp
dụng:

```sh
gbh --profile web --dump-config
```
