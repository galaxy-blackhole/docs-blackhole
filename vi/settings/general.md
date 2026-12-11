# Cài đặt: Chung

Tab General là một chồng các dòng độc lập, mỗi dòng do plugin đang sở hữu cài đặt đó đóng góp. Bản thân
tab không tự vẽ dòng nào, nên thứ tự trông có vẻ tuỳ tiện — nó đúng là thứ tự từng plugin khai báo.

![The General tab with every row visible](/shots/settings-general.png)

## Quyền truy cập (Access)

**Nhãn:** Access · **Mô tả:** *Chọn chế độ quyền mặc định cho phiên mới.*

Ba lựa chọn:

| Chế độ | Agent được làm gì |
| --- | --- |
| Read only (chỉ đọc) | Đọc file và chạy lệnh chỉ đọc; mọi thao tác ghi đều bị từ chối |
| Write in workspace (ghi trong workspace) | Ghi bên trong thư mục workspace; ghi ra ngoài bị từ chối |
| Full access (toàn quyền) | Không bị sandbox giới hạn |

Chọn **Full access** bắt buộc phải tick ô xác nhận rủi ro trước.

Giá trị này áp cho những phiên được tạo *sau đó*, không áp cho phiên bạn đang ở trong. Mặc định đến từ
cách cấu hình plugin sandbox và plugin phê duyệt — bundle phát hành đặt workspace-write kèm hỏi lại,
nên trên một bản cài mới dòng này hiện **Write in workspace**.

## Ngôn ngữ (Language)

**Mô tả:** đổi ngôn ngữ giao diện.

Có hai locale: tiếng Anh và tiếng Việt. Khi chưa lưu lựa chọn nào, GUI theo ngôn ngữ của trình duyệt và
rơi về tiếng Anh.

Ở locale tiếng Việt, nhãn của chính dòng này vẫn là tiếng Anh — một trong số ít chuỗi chưa được dịch.

## Giao diện (Appearance)

**Nhãn:** Appearance · ba lựa chọn: **Light** (sáng), **Dark** (tối), **System** (theo hệ thống).

**System** là mặc định. Nó theo thiết lập của hệ điều hành và cập nhật ngay khi OS đổi, chứ không ghim
cứng trạng thái đang có lúc tải trang lần đầu.

## Cỡ chữ (Font size)

**Mô tả:** *Chỉ ảnh hưởng tới nội dung hội thoại.*

Mặc định **14px**, khoảng **10–22px**. Chỉ chữ trong khung chat — sidebar, menu và hộp thoại cài đặt giữ
cỡ riêng, nên giao diện không bị vô dụng ở cả hai đầu mút.

Bấm vào dòng mở rộng để hiện thêm bốn trường:

| Trường | Mặc định | Khoảng |
| --- | --- | --- |
| Font nội dung | để trống — dùng bộ font có sẵn | danh sách cách nhau bằng dấu phẩy |
| Font code | để trống | danh sách cách nhau bằng dấu phẩy |
| Cỡ chữ code | 11px | 10–16px |
| Font / cỡ chữ terminal | 13px | 10–20px |

Để trống font nghĩa là "dùng thứ có sẵn", không phải "dùng font dự phòng".

## Mức chi tiết công việc (Work detail)

Ba dòng liên quan, quyết định hiện ra bao nhiêu phần công việc của agent.

**Work detail** — *Chọn mức chi tiết cho các lời gọi tool.*

| Mức | Hiện gì |
| --- | --- |
| Compact (gọn) | Một dòng cho mỗi lời gọi |
| Standard (tiêu chuẩn) | Một dòng kèm tóm tắt kết quả ngắn |
| Detailed (chi tiết) | Tham số và bản xem trước kết quả |
| Full (đầy đủ) | Tất cả, không cắt bớt |

App web mặc định **Detailed**; app desktop mặc định **Standard**, vì chỗ trên màn hình chật hơn.

**When to collapse work detail** — *When completed* (mặc định) hoặc *On the next message*. Thu gọn giữ
phần việc đã xong ở dạng gọn, để một phiên dài vẫn đọc được.

**Answers after collapsing** — *All answers* (mặc định) hoặc *Last answer only*. Dòng này bị ẩn khi mức
chi tiết là **Full**, vì Full thì không bao giờ thu gọn.

## Khung lập trình (Show coding view)

**Mô tả:** *Hiện trajectory, diff code và mọi preset agent.*

**Bật theo mặc định.** Tắt đi sẽ ẩn các bề mặt chẩn đoán — khung trajectory, khung diff và danh sách
preset đầy đủ — để giao diện gọn hơn. Nó không tắt tính năng, chỉ tắt chỗ hiển thị.

## Phím tắt (Keyboard shortcuts)

**Mô tả:** *Xem và sửa các phím tắt cùng input action đang có.*

Bấm **Edit shortcuts** để mở bảng tham chiếu, nơi bạn gán lại được phím tắt, xem phím nào là phím toàn
cục, khôi phục mặc định, và được cảnh báo khi trùng phím. Hộp thoại này cũng liệt kê những input action
không có phím gán mặc định.

## Mở link chat ở đâu (Open chat links in)

**Lựa chọn:** *In-app sidebar* (mặc định) hoặc *Default browser*.

Dòng này chỉ hiện khi tab trình duyệt trong app đã được đăng ký. Không có plugin đó thì cũng không có gì
để chọn, nên dòng không vẽ ra gì thay vì đưa một lựa chọn chết.

## Hành vi gửi khi agent đang chạy (Send behaviour while busy)

**Mô tả:** *Enter và nút Send làm gì trong lúc agent đang chạy; Cmd/Ctrl+Enter dùng hành vi còn lại.*

| Lựa chọn | Enter làm gì |
| --- | --- |
| Queue (xếp hàng, mặc định) | Thêm message vào hộp thư, giao khi lượt hiện tại kết thúc |
| Steer (lái hướng) | Ngắt và chuyển hướng agent ngay |

Chọn cái nào thì tổ hợp phím bổ trợ sẽ cho bạn cái còn lại — nên thiết lập này thực chất là "hành vi nào
là thao tác mặc định".

## Hiệu năng và mức dùng (Performance and usage)

**Mô tả:** *Chọn hiển thị bao nhiêu thông tin hiệu năng và mức dùng.*

**Compact** hoặc **Detailed** (mặc định). Detailed hiện số token, thời gian và số liệu cache bên cạnh
từng lượt.

## Kênh cập nhật (Update channel)

**Chỉ trên desktop.** *Stable* dùng hằng ngày; *Development* nhận tính năng mới sớm và có thể không ổn
định.

Kênh này do vỏ desktop lưu, không phải harness, và mỗi lần đổi sẽ hiện toast. Nếu vỏ không đọc được nó,
dòng này báo cần khởi động lại chứ không im lặng không làm gì.

## Phiên bản hiện tại (Current version)

Hiện phiên bản sản phẩm. Bản build có số phiên bản trông như dấu của harness sẽ bị thay bằng hằng số sản
phẩm, để bạn thấy phiên bản mình đã cài chứ không phải một phiên bản nội bộ.

## Hai dòng có trong code nhưng không hiện ra

Ghi cho đủ, vì có người tìm thấy chúng khi đọc source:

- **Upload session logs when using the official model API** — package có mặt và mặc định bật, nhưng
  không bundle phát hành nào mount nó, và profile đóng gói còn tắt nó đi. Nó không xuất hiện.
- Một dòng chọn kênh cập nhật được biên dịch vào nhưng chỉ đăng ký trên desktop.
