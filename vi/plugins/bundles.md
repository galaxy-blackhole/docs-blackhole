# Bundle chính thức

Hai mươi bốn package trong repository khai báo manifest bundle. Sáu cái là những lớp dựng nên một ứng
dụng; phần còn lại thêm một năng lực để bạn bật lên.

## Nền tảng

Những cái này không phải tuỳ chọn — một profile xếp chúng lên nhau để trở thành một ứng dụng.

| Bundle | Vai trò |
| --- | --- |
| `gbh-base` | Lõi dùng chung: adapter model, tool, lưu trữ, sandbox và phê duyệt, cài đặt, credential |
| `gbh-web-app` | Bề mặt trình duyệt, dựng trên base |
| `gbh-headless` | Trình chạy một lần, không server |
| `gbh-acp-app` | ACP qua stdio, cho các client tự động hoá |
| `gbh-sdk-app` | SDK JSON-RPC qua stdio |
| `gbh-sdk-minimal` | Một cây SDK khép kín, không dùng base |

## Bundle năng lực

Mỗi cái thêm một thứ gì đó và được bật độc lập.

### Terminal

Sáu tool terminal toàn cục, cộng hai tool chỉ đọc cho terminal của chính người dùng. Backend mở
terminal thành các tab ở sidebar để bạn xem và tiếp quản.

### Ralph

Một vòng lặp lặp đi lặp lại cùng một mục tiêu trong những subagent mới cho tới khi xong việc. Sở hữu
một workflow engine cô lập, nên state của nó không thể đụng vòng lặp chính.

### Nhập liệu bằng giọng nói

Chuyển giọng nói thành văn bản: một định nghĩa service, một provider cục bộ, và một nút micro phía
trình duyệt. Âm thanh không bao giờ rời khỏi máy.

### Tiêu đề session

Đặt tên session từ mọi prompt chứ không chỉ prompt đầu tiên. Thay bộ đặt tên mặc định và áp cho mọi
preset.

### Dịch phần suy luận

Dịch máy phần reasoning trace hiển thị trong giao diện. Hai provider ẩn danh — mặc định là Bing, thay
thế bằng Google. Bản gốc chưa dịch vẫn nằm trong session log, nên bản dịch chỉ là lớp trình bày.

### Forge

Một panel change request bên cạnh hội thoại, cộng thêm session worktree và một tool
`create_worktree`. Sáu dòng: quản lý worktree, tool worktree, service forge, provider GitHub, gắn
kết session, và panel.

### Computer use

Điều khiển desktop macOS — cửa sổ, click, gõ phím. Khai báo `platforms: ["darwin"]` và chỉ chạy
bên trong chế độ PTC.

### Chợ plugin

Thêm tab Khám phá và một host service đọc các chỉ mục plugin do bạn cung cấp. Cũng đăng ký một tool
chỉ đọc `plugin_market` cho preset Creator.

### Skill gắn huy hiệu

Một skill provider phát ra dòng ghi công "Powered by Galaxy Blackhole". Không thêm tool nào cho model.

### Tìm kiếm session

Năm tool chỉ đọc để tìm và đọc các session cũ trong cùng workspace.

### Tự động duyệt

Thêm một chế độ quyền **Auto review**: trước mỗi lần gọi tool, model hiện tại tự phán xét xem có nên
tiếp tục hay không.

### Inspector

Xem thô session log, gắn Node inspector, và một tab thống kê.

### Tool worktree

Tool `create_worktree` độc lập, không kèm panel forge.

### Gợi ý

Một bundle tổng hợp: một trang cá nhân hoá, gợi ý plugin và các action card — sáu dòng.

## Profile hiển thị những gì

Mẫu profile web liệt kê mười một bundle theo thứ tự này:

```
base, web-app, session-search, session-titles, terminal, plugin-market,
inspector-profile, auto-review, tool-worktree, cot-translation, ralph
```

Danh sách đó là điểm khởi đầu, không phải giới hạn trên — [bảng công tắc](/vi/plugins/switchboard)
sửa được nó.

## Đặt tên

Tên package có tiền tố `gbh-`. Những cái thử nghiệm mang tiền tố `gbh-experimental-`; một vài
cái giữ tiền tố `gbh-` cũ hơn và vẫn bật tắt được. Id bundle bạn gõ vào patch chính là tên package.
