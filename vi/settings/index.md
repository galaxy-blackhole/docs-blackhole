# Cài đặt

Mở bằng **Cmd+,** trên desktop, **Cmd+Alt+,** trên trình duyệt, menu launcher ở cuối sidebar, hoặc nút
bánh răng. Hộp thoại là một panel cố định 800×800, và chuyển sang toàn màn hình khi dưới 768px.

![The settings dialog with the General tab open](/shots/settings-general.png)

## Năm tab

| Tab | Thứ tự | Bao gồm |
| --- | --- | --- |
| [Chung](/vi/settings/general) | 0 | Quyền truy cập, ngôn ngữ, giao diện, font, mức chi tiết công việc, phím tắt, hành vi gửi |
| [Model](/vi/settings/models) | 10 | Route provider, API key, danh sách model |
| [Plugin](/vi/settings/plugins) | 15 | Plugin nào đang nạp, theo phiên và toàn cục |
| [Preset agent](/vi/settings/presets) | 20 | Những preset nào tồn tại và chúng gồm gì |
| [Thông tin](/vi/settings/about) | 100 | Tác giả, giấy phép, liên hệ |

Không có tab Appearance và không có tab Advanced — giao diện nằm trên tab Chung dưới dạng một dòng, còn
các điều khiển nâng cao thuộc về plugin sở hữu chúng.

## Phần chrome cố định

Cố định bất kể đang ở tab nào:

- **Open config file** — chỉ đưa ra khi host đang ở loopback và xác nhận được một tài liệu cục bộ tồn
  tại.
- **Đèn báo kết nối** — *Disconnected* (mất kết nối), *Reconnecting* (đang nối lại), *Connected* (đã
  kết nối). Nó báo về transport, không phải model.
- **Đèn báo cập nhật** — chỉ trên desktop.

## Thêm tab thứ sáu

Các tab không bị hard-code. Bất kỳ plugin nào đăng ký một mục `settings.section` sẽ có một tab, xếp theo
trường `order` của nó. Một plugin cũng thêm được dòng vào tab General qua `settings.general.item`. Vậy
nên danh sách trên là những gì các bundle phát hành đóng góp — không phải một ràng buộc của sản phẩm.

::: tip Cấu hình plugin thực ra nằm ở đâu
Cài đặt cho subagent, tìm kiếm web, vòng lặp agent và shell **không** phải tab ở đây. Chúng là các trang
trên màn hình [Plugin](/vi/plugins/switchboard), trong mục *Built-in plugin settings*, vì chúng thuộc về
năng lực đang được cấu hình chứ không thuộc về vỏ ứng dụng.
:::
