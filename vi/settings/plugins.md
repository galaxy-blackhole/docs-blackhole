# Cài đặt: Plugin

Tab Plugin là một bản kiểm kê, không phải bảng điều khiển. Nó trả lời câu hỏi *hiện tại đang nạp những
gì* — việc bật tắt diễn ra trên [màn hình Plugin](/vi/plugins/switchboard).

![The Plugins tab listing every loaded plugin](/shots/settings-plugins.png)

## Nó hiện gì

Một bảng tra được gồm mọi plugin mà cây đang chạy đã mount, chia làm hai mục:

| Mục | Ý nghĩa |
| --- | --- |
| Session plugins | Do preset agent đang có hiệu lực đóng góp |
| Global plugins | Được mount bất kể preset nào |

Mỗi dòng mang theo:

| Thành phần | Ý nghĩa |
| --- | --- |
| Nhãn | Enabled (bật), Disabled (tắt), Conditional (có điều kiện), hoặc Error (lỗi) |
| Lý do | Vì sao nó tắt, khi loader có ghi lại |
| Trạng thái runtime | Những gì plugin tự báo cáo |
| Retry sync | Thử lại một lần nạp đã thất bại |

Bộ chọn preset ở trên cùng đổi xem bạn đang nhìn session plugin của preset nào — nó đổi góc nhìn, không
đổi phiên.

## Enabled và Conditional

**Conditional** đáng để hiểu, vì nó không phải lỗi: dòng đã được mount nhưng plugin từ chối kích hoạt.
Một biểu thức `disabled` trả về false, hoặc một service bắt buộc không hề xuất hiện, nên plugin không
cài đặt gì. Dòng vẫn ở đó và nói thật về điều đó.

## Vì sao tìm kiếm và nhóm lại quan trọng ở đây

Một cây đầy đủ mount hơn cả trăm dòng. Tìm theo tên thường nhanh hơn cuộn xuống một mục.

## Tab này và trang Plugin kia

Hai bề mặt dễ nhầm:

| | Cài đặt → Plugin | Màn hình Plugin (sidebar) |
| --- | --- | --- |
| Mục đích | Xem cái gì đã nạp | Đổi cái gì được nạp |
| Nhóm | Kiểm kê plugin theo phiên và toàn cục | Cài đặt có sẵn, chính thức, thử nghiệm, thêm nữa |
| Hành động | Thử lại một lần sync lỗi | Bật tắt bundle, thêm plugin, xem Khám phá |

Nếu bạn đang tìm một công tắc, bạn đang ở nhầm bề mặt.
