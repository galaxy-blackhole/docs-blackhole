# Cài đặt: Thông tin

Tab cuối cùng, và cũng là tab đơn giản nhất: không có điều khiển nào, chỉ có định danh.

![The About tab](/shots/settings-about.png)

## Nó liệt kê gì

| Trường | Giá trị |
| --- | --- |
| Sản phẩm | Galaxy Blackhole |
| Tác giả | Bùi Trọng Hiếu |
| Email | kevinbui210191@gmail.com |
| Giấy phép | MIT |
| Website | https://galaxy-blackhole.vercel.app/ |
| Liên hệ | Một mã QR Zalo, nhúng dưới dạng data URI nên không cần mạng |

Dòng chân trang ghi **Powered by Galaxy Blackhole**.

## Những gì nó không hiện

Có hai khoá từ điển mà component không bao giờ render — một tagline và một chuỗi phiên bản. Phiên bản
thay vào đó hiện trên tab [Chung](/vi/settings/general), ở dòng riêng của nó. Đáng biết nếu bạn đi tìm
chúng trong các file locale.

## Đọc phiên bản

Với câu hỏi về build và hỗ trợ, phiên bản hữu ích là phiên bản trên tab Chung, không phải phiên bản
harness mà `blackhole --version` in ra. Hai thứ này chạy độc lập: CLI cập nhật theo lịch riêng và
harness bên dưới cũng có lịch riêng.

```sh
blackhole --version      # CLI
blackhole harness status # harness, và nó đến từ đâu
```
