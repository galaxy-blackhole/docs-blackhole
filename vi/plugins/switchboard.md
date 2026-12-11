# Bảng công tắc bundle

Trang Plugin là nơi các bundle được bật và tắt. Trang này giải thích từng nhóm nghĩa là gì và một công
tắc thực sự làm gì.

![The Plugins page: built-in settings at the top, then the experimental plugin list with a toggle per row](/shots/plugins-installed.png)

## Hai tab

| Tab | Hiển thị |
| --- | --- |
| **Đã cài** | Cài đặt plugin tích hợp sẵn, rồi tới các bundle chính thức và thử nghiệm, mỗi cái một công tắc |
| **Khám phá** | Các chỉ mục plugin bạn tự thêm — xem [Cài plugin bên thứ ba](/vi/plugins/discover) |

## Các nhóm

Tab Đã cài không phải một danh sách duy nhất. Nó là bốn mục với ý nghĩa khác nhau, và sự khác biệt đó
quan trọng khi bạn cân nhắc xem một công tắc có an toàn hay không.

### Cài đặt plugin tích hợp sẵn

Không phải bundle — đây là những trang cấu hình cho các năng lực đang chạy sẵn. Bấm vào một mục sẽ mở
panel riêng của nó:

| Trang | Cấu hình những gì |
| --- | --- |
| **Subagent** | Độ sâu đệ quy, số subagent được chạy song song, và việc agent có được tự chọn model cho chúng hay không |
| **Vòng lặp agent** | Số lần gọi tool song song tối đa trong một step |
| **Tìm kiếm web** | Bật/tắt tìm kiếm, và khoá mà nó dùng |
| **Shell** | Timeout lệnh và giới hạn đầu ra trên mỗi luồng |

Những mục này chỉ xuất hiện khi host phục vụ service tương ứng, nên một bản cài mới có thể hiện ít
mục hơn.

### Bundle chính thức

Những lớp được bật sẵn khi phát hành: runtime nền, ứng dụng web, hỗ trợ terminal, tìm kiếm session,
tiêu đề session, chợ plugin, inspector, tự động duyệt, tool worktree, dịch phần suy luận và Ralph. Xem
[Bundle chính thức](/vi/plugins/bundles) để biết từng cái làm gì.

### Plugin thử nghiệm

Những năng lực chạy được nhưng không kèm cam kết hỗ trợ như sản phẩm chính thức. Chúng được phát hành ở
trạng thái **tắt** và bạn tự bật lên. Danh sách bạn thấy phụ thuộc vào profile:

| Bundle | Tiêu đề thẻ | Thêm gì |
| --- | --- | --- |
| voice-input | Nhập liệu bằng giọng nói | Chuyển giọng nói thành văn bản cục bộ, gõ thẳng vào ô soạn thảo |
| plugin-market | Kho plugin tuỳ chỉnh | Thêm tab Khám phá và cho phép bạn thêm nguồn chỉ mục |
| auto-review | Tự động duyệt uỷ quyền | Một chế độ quyền trong đó model phán xét từng lần gọi tool trước |
| forge | Yêu cầu thay đổi và worktree | Theo dõi pull request GitHub ngay cạnh hội thoại, xem diff, gửi câu trả lời review cho agent |
| inspector-profile | Công cụ cho nhà phát triển | Xem thô session log, Node inspector, thống kê |
| cot-translation | Dịch phần suy luận | Dịch máy phần reasoning trace đang hiển thị; bản gốc vẫn nằm trong session |
| session-search | Tìm kiếm session | Tìm xuyên các session cũ và các event của chúng |
| session-titles | Tiêu đề session | Đặt tên session từ nội dung của nó |

### Thêm

Một nhóm thu gọn ở cuối, dành cho những bundle cài được nhưng hiếm khi cần trên máy mới. Ngữ nghĩa
công tắc y như trên.

## Một công tắc làm gì

Bật một bundle **lên**:

1. Kiểm tra package thực sự khai báo manifest bundle.
2. Kiểm tra `platforms` có khớp với máy này không.
3. Kiểm tra tương thích version với harness đang chạy.
4. Nối tên package vào `profile.bundles`.

Tắt nó **xuống** sẽ lọc tên đó ra khỏi `profile.bundles` nhưng vẫn để dependency đã cài, nên bật
lại là tức thì và không cần tải gì.

Với hot reload, thay đổi có hiệu lực ngay; không có hot reload thì GUI báo cần khởi động lại.

::: tip Bật tắt một dòng bên trong một bundle
Công tắc bundle là dịch chuyển cả một lớp. Muốn tắt một plugin đơn lẻ bên trong, hãy viết một dòng
ghi đè trong patch của profile:

```yaml
- id: tool-ralph
  disabled: true
```
:::

## Vì sao thiếu một số bundle

Ba lý do khiến một bundle đã cài vẫn có thể không hiện ra:

- **`listedByDefault: false`** — ẩn khỏi cả hai danh sách cho tới khi profile bật nó một cách rõ
  ràng. Hãy thêm tên package bằng **Thêm plugin** rồi chọn **Bật ngay**.
- **Sai nền tảng** — ví dụ bundle computer-use chỉ khai báo macOS. Nó được báo là không hỗ trợ và bị ẩn
  trên hệ điều hành khác, nhưng vẫn bỏ chọn được.
- **Được bảo vệ** — plugin manager từ chối tắt bất cứ thứ gì mà app không khởi động được nếu thiếu.

Một bundle load thất bại vẫn hiện trong danh sách, kèm lỗi, với `enabled` phản ánh lựa chọn đã lưu
chứ không phải trạng thái đang chạy.

## Làm việc đó mà không cần GUI

```sh
# add a bundle and enable it
gbh plugin --profile web add gbh-experimental-terminal-bundle

gbh --profile web --dump-config | head -60
```

`gbh plugin` chuyển tiếp sang pnpm bên trong thư mục profile, rồi đồng bộ lại
`profile.bundles` sau khi chạy thành công. Nó không có verb bật/tắt riêng — muốn thế thì sửa danh
sách hoặc dùng một dòng ghi đè.
