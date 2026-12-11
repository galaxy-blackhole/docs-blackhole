# Session và workspace

Hai bản ghi, cố ý tách rời nhau.

## Một session

Một session là một event log chỉ ghi thêm, cộng thêm một header. Không có gì thuộc về hội thoại được
lưu hai lần: những message gửi cho model được suy ra từ log, nên một lần resume không thể mâu thuẫn
với những gì model đã thấy.

Header ghi lại:

| Trường | Vì sao nó ở đó |
| --- | --- |
| `version` | Thế hệ định dạng của log |
| `id` | Định danh ổn định |
| `createdAt` | Thứ tự |
| `cwd` | Thư mục mà session thuộc về |
| `parentSession`, `delegationDepth`, `origin` | Có mặt khi một session khác sinh ra session này |
| `agentPreset` | Bộ năng lực nào đang có hiệu lực — resume phải khôi phục đúng nó |

## Session nằm ở đâu

```
~/.galaxy/blackhole/sessions/
└── --Users-me-project--/          # the canonicalised working directory
    └── <session-id>/
        ├── session.v4.jsonl.zstd
        └── session.lock
```

Phần nén là một chuỗi các frame zstd độc lập kèm checksum, mỗi lô ghi thêm ứng với một frame, nên phần
đuôi bị cắt cụt chỉ mất frame cuối chứ không mất cả file.

`session.lock` là một lease dành cho một người ghi duy nhất. Mở cùng một session để ghi hai lần sẽ
thất bại với `SessionAlreadyOwnedError` thay vì để hai writer xen kẽ nhau.

::: warning Mỗi lúc chỉ một người ghi
Hai tiến trình harness dùng chung một home là nguyên nhân phổ biến nhất của lỗi đó — ví dụ một test
server chạy sót lại cùng với app. Hãy kiểm tra xem có tiến trình thứ hai không trước khi cho rằng log
đã hỏng.
:::

## Một workspace

Workspace là bản ghi bền vững của một thư mục: một id ổn định, một đường dẫn chuẩn hoá, một tiêu đề
hiển thị và các session thuộc về nó. Nó vô hình với model — không tool, không prompt, không event.

Mục đích của việc có một id tách khỏi đường dẫn là: di chuyển hay đổi tên thư mục không làm lịch sử của
nó thành mồ côi.

Khi cài mới, workspace đầu tiên được tạo sẵn cho bạn dưới `~/Documents/galaxy-blackhole/`. Một bản
cài từ trước khi có tên thư mục đó vẫn giữ thư mục gốc của nó thay vì bị nhân đôi một cách âm thầm.

## Resume, fork, export

| Hành động | Điều gì xảy ra |
| --- | --- |
| Resume | Mở lại log để ghi, nối thêm các closer tổng hợp cho một lượt đã chết giữa chừng |
| Fork | Sao chép một tiền tố của log sang session mới, có ghi lại session cha |
| Export | Đọc log và render nó; không ghi gì ngược lại |

Vì một lượt bị ngắt vẫn giữ `turn/start` mà không có `turn/end`, resume sửa lại log chứ không giả vờ
rằng lượt đó đã hoàn tất.

## Session bị ngắt

Một cú crash giữa lượt để lại một log mất cân bằng. Cơ chế lưu trữ không cắt ngắn nó — resume nối thêm
các event đóng trước khi công bố. Chỉ những mảnh đuôi bị rách thật sự về mặt vật lý mới bị bỏ đi.

## Liệt kê chúng

```sh
blackhole sessions      # sessions in this workspace
blackhole logs 20        # recent runtime log lines
```

Trong GUI, sidebar nhóm các session theo workspace.
