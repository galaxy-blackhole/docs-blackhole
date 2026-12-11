# Changelog

Cả hai package được phát hành đều giữ một changelog theo dạng
[Keep a Changelog](https://keepachangelog.com), bằng tiếng Anh, với thời gian ghi theo `+07:00`.

| Package | Changelog | Ghi chú |
| --- | --- | --- |
| `@galaxy-stack/blackhole-cli` | [galaxy-code/CHANGELOG.md](https://github.com/galaxy-blackhole/galaxy-code/blob/main/CHANGELOG.md) | Mỗi bản phát hành một mục |
| `@galaxy-stack/ai-coder-core` | [galaxy-ai-coder-core/CHANGELOG.md](https://github.com/galaxy-blackhole/galaxy-ai-coder-core/blob/main/CHANGELOG.md) | Biên soạn từ các fragment theo từng bản vá, vào lúc phát hành |

## Quy ước fragment

Package core ghi lại mọi bản vá ở mức hành vi hoặc API thành một fragment có ghi ngày trong
`CHANGELOG.d/` **ngay khi công việc được merge**, chứ không đợi tới lúc phát hành:

```text
CHANGELOG.d/2026-09-28-thu-tu-mandatory-state-cache.md
```

Mỗi fragment ghi lại phạm vi, hành vi trước và sau, cùng bài test hồi quy — và dẫn tới sự cố trong
`galaxy-code/docs/TEST_FAILURE_ANALYSIS.md` khi bản vá bắt nguồn từ một lỗi thực tế. Vào lúc phát
hành, những fragment còn tồn được biên soạn thành một mục version; mục đã biên soạn dẫn tới từng
fragment, nên các fragment vẫn nằm lại trong repository thay vì bị xoá.

## Đọc một bản phát hành

- `[2.0.0]` và `[0.3.0]` là cặp đã được kiểm chứng, có tài liệu trên site này.
- Bất cứ bản nào có `-alpha.N` đều là bản phát triển: nó tồn tại để một bản vá có thể được test, và
  nó phát hành dưới dist-tag `alpha`.
- Vết theo từng bản vá trong mục `[0.3.0]` của core là cách nhanh nhất để thấy bao nhiêu hành vi
  hiện nay đến từ những lỗi thật chứ không phải từ các cuộc họp thiết kế.

## Đối chiếu một version với một lần chạy

Runtime log ghi lại `packageVersion` đang dùng. Khi bạn nghi một lỗi đã sửa nay tái xuất, hãy so
version đó với changelog **trước khi** đi điều tra — vài "hồi quy" trong quá trình phát triển hoá ra
chỉ là chạy trên một bản build cũ hơn.
