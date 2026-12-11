# Cài đặt: Preset agent

Preset là một phép ghép: một bộ tool, phần đóng góp vào system prompt và một bộ skill, gói lại dưới một
cái tên. Mọi phiên đều chạy dưới một preset, và lựa chọn đó được ghi vào header của phiên vì resume phải
khôi phục đúng bộ năng lực ấy.

![The Agent presets tab](/shots/settings-preset.png)

## Preset quyết định gì

| Khía cạnh | Tác dụng |
| --- | --- |
| Tool | Model thấy những tool nào — tool không có trong preset thì vô hình |
| System prompt | Cách đóng khung và các chỉ dẫn thường trực |
| Skill | Những skill nào khám phá và nạp được |
| Model mặc định | Phiên mới bắt đầu với route và model nào |

Một tool không có trong preset không chỉ bị ẩn; model không gọi được nó.

## Các preset phát hành đến từ đâu

Bundle base mount một preset mặc định. Profile web thu hẹp nó lại. Các preset khác đến cùng bundle —
ví dụ bundle dành cho người sáng tạo mang theo một preset mở ra bộ tool của chợ plugin.

## Vì sao nó được lưu theo phiên

Resume phát lại một log. Nếu bộ năng lực khác với lúc log được ghi, lần phát lại sẽ không còn là cùng
một cuộc hội thoại. Lưu `agentPreset` trong header khiến sự lệch đó thành bất khả thi, chứ không chỉ
là khó xảy ra.

Cũng vì lý do đó, không đổi được preset giữa phiên: mở phiên mới là cách đổi trung thực.

## Session plugin và global plugin

Preset là lý do [bản kiểm kê Plugin](/vi/settings/plugins) có hai mục. Bất cứ gì một preset đóng góp sẽ
hiện dưới **Session plugins** của preset đó; phần còn lại là toàn cục. Đổi bộ chọn preset ở đó để thấy
danh sách theo phiên thay đổi ra sao.

## Thu gọn danh sách

Nếu bạn chỉ dùng một preset, có thể tắt **Show coding view** trên tab [Chung](/vi/settings/general) để ẩn
danh sách preset đầy đủ khỏi khung soạn tin. Các preset vẫn tồn tại; chỉ là bộ chọn thôi đưa chúng ra.
