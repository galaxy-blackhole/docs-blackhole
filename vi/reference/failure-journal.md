# Nhật ký lỗi

Những lỗi dưới đây là lý do bản phát hành hiện tại hành xử đúng như nó đang hành xử. Mỗi lỗi đều được
tìm ra bằng cách chạy luồng end-to-end, chẩn đoán từ log chứ không phải từ phỏng đoán, rồi sửa kèm một
bài test hồi quy. Bản đầy đủ — bằng tiếng Việt, kèm trích log thô — nằm ở
[`galaxy-code/docs/TEST_FAILURE_ANALYSIS.md`](https://github.com/galaxy-blackhole/galaxy-code/blob/main/docs/TEST_FAILURE_ANALYSIS.md).

## 1. Agent tiêu một step chỉ để chứng minh dev server chạy được

**Triệu chứng** — một step scaffold không bao giờ kết thúc: hơn mười hai lần gọi `vite`/`bun run dev`,
dò cổng, `lsof`, `ps`, và những tệp probe viết vào workspace rồi lại dọn đi.

**Nguyên nhân gốc** — một *skill* bảo thế. Checklist của Orbit ghi rằng *"App boots: `bun run dev`
shows no startup errors"*. Thêm một cảnh báo vào system prompt không thay đổi được gì; sửa skill thì
được.

**Cách sửa** — checklist giờ trỏ tới `validate_project`; cả hai skill đóng gói sẵn được thêm một mục
kiểm chứng; `run_command` trả lời những lệnh dạng khởi động server kèm một lưu ý.

**Kết quả** — step 1 từ chỗ không bao giờ xong chuyển sang xong trong 65 lần gọi tool.

## 2. Một lần gọi tool thất bại vì timeout vượt giới hạn của nó

**Triệu chứng** — `run_command` với `timeoutMs` lớn hơn 600 000 trả về
`INVALID_TOOL_ARGUMENTS`; lệnh không hề chạy và một lượt của model bị mất.

**Cách sửa** — giá trị vượt mức tối đa của schema bị kẹp về đúng giới hạn và việc điều chỉnh được báo
lại trong kết quả. Giá trị dưới mức tối thiểu, hoặc sai kiểu, vẫn thất bại.

## 3. Sửa một README làm vô hiệu mọi lần validate

**Triệu chứng** — cổng chặn không cho hoàn thành với `WORKSPACE_EVIDENCE_STALE` cho những lần
validate các package mà không ai đụng tới.

**Nguyên nhân gốc** — việc xét cũ/mới so một dấu vân tay duy nhất cho toàn workspace, và mọi lần
`project.validate` đều được ghi với `scope: workspace` kể cả khi nó chạy trong một dự án con.

**Cách sửa** — việc xét cũ/mới của validate giờ giới hạn theo những đường dẫn mà lần validate đó bao
phủ; ghi tài liệu và đường dẫn bị xoá được miễn trừ; thay đổi chưa track vẫn làm mọi thứ thành cũ. Một
ngày chạy trước đó từng có hai mươi mốt lần validate lại bị ép buộc.

## 4. Một lần chạy thất bại sau khi đã làm xong việc

**Triệu chứng** — `AI Coder reached maxTurns=48` xuất hiện ngay sau khi kết quả tool cuối cùng báo
"Project validation passed", với mười một lần validate đã được ghi.

**Cách sửa** — chạm trần số lượt sẽ được cấp thêm một lượt hoàn tất không dùng tool; cổng quyết định
dựa trên bằng chứng đang có. CLI cũng lộ ra `--max-turns` và `--run-minutes`, trước đó là những
giới hạn vô hình.

## 5. Tỉ lệ cache hit của provider tụt còn 40%

**Triệu chứng** — 1,4 triệu token đầu vào bị tính tiền lại xuyên suốt một lần chạy; phần cache dùng lại
bị ghim ở khoảng 10,7k token trong khi ngữ cảnh phình lên quá 60k.

**Nguyên nhân gốc** — state thay đổi của lần chạy là thứ đầu tiên bị đổi ở 38 trên 40 lượt, và nó nằm
gần đầu request.

**Cách sửa** — khối đó được chuyển ra sau phần tiền tố ổn định; thêm dấu vân tay theo từng item mỗi
lượt để lần hồi quy sau còn gọi được tên từ log. Đo được: 40% → 61%.

## 6. Cổng đòi validate một tệp đã bị xoá

**Triệu chứng** — một tệp probe tạm viết rồi xoá ngay trong cùng một step vẫn sinh ra các mục
`WRITE_NOT_VALIDATED`, buộc phải validate lại một cách vô nghĩa.

**Cách sửa** — một đường dẫn mà trạng thái cuối cùng là bị xoá thì không cần validate.

## 7. Những lần chạy ba tiếng chết vì hạ tầng

**Triệu chứng** — một lần DNS sập (`ENOTFOUND`) giết lần chạy ở step 6; một step bảo mật chạm hạn
chót của host ở lượt 73 trong khi các bản sửa vẫn đang được ghi; một lần sập khác làm cạn ba lần thử
lại của step *kế tiếp*.

**Cách sửa** — flow harness thử lại các lỗi truyền tải và các lần cạn hạn chót với một ngân sách mới,
resume từ bất kỳ step nào, giới hạn được trong một khoảng, và luôn ghi báo cáo của nó (với `fatal`,
`resumedFrom`, `stoppedAfter`, `retriedSteps`). Cả hai step từng bị giết sau đó đều hoàn thành: 198
và 150 lần gọi tool, không lần nào bị cổng từ chối.

## Những gì *không* phải lỗi

Ghi lại để không ai phải điều tra lại:

- **Người dùng huỷ** — một step kết thúc với trạng thái `cancelled` và lý do được ghi là tín hiệu
  từ bên ngoài. Flow vẫn chạy tiếp; step đó được chạy lại. (Một lần khác là do một lần ngắt lời gọi
  tool giết cả nhóm tiến trình — một lỗi của harness, đã sửa bằng cách khởi chạy lần chạy ở chế độ
  detached.)
- **Bị dependency guard từ chối** — agent thử grep vào source của thư viện; guard từ chối và giờ nói rõ
  lần đọc nào *được* phép. Đúng như thiết kế.
- **Bị chặn vì không tiến triển** — cùng một lần gọi hai lần. Đúng như thiết kế.
- **Số token dao động giữa các lượt** — bộ ước lượng tự hiệu chỉnh theo mức dùng thực tế của provider.
  Thứ cho bạn biết cái gì đã thay đổi là dấu vân tay nội dung, không phải con số.

## Một câu hỏi còn mở mà chúng tôi chọn không lấp liếm

Step `s13-connect-api` của flow kỳ vọng agent tham khảo catalogue component của Galaxy UI. Step này
nối một trang có sẵn vào API: nó không cài component nào, và nó hoàn thành đúng nhờ những component mà
một step trước đã cài. Kỳ vọng đó có vẻ quá chặt với step này — nhưng làm yếu flow đi để một lần chạy
trông xanh thì sẽ phá hỏng chính mục đích của việc có kỳ vọng. Nó vẫn được ghi lại ở đây cho tới khi
tác giả của flow quyết định.
