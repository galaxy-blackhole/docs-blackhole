# Blackhole Auto

Blackhole Auto là model mà Galaxy Blackhole phát hành kèm. Nó là mặc định cho mọi phiên mới và không
cần tài khoản provider nào ngoài chiếc key bạn đã nhập cho sản phẩm.

![The model selector in the composer, showing Auto as the active model](/shots/chat-main.png)

## Những gì nó không làm

Ba giới hạn mà các sản phẩm khác áp đặt, còn sản phẩm này thì không:

### Không đếm token

Không có phí theo từng token và không có sổ token. Bạn không phải dõi một bộ đếm trong lúc một tác vụ
dài đang chạy.

### Không chặn theo bậc gói dịch vụ

Không có số dư credit và không có hạn mức token theo tháng mà một phiên có thể làm cạn. Một lần
refactor lớn không dừng giữa đường chỉ vì bạn vượt một ngưỡng.

### Không có gói thuê riêng cho từng model

Chiếc key bạn nhập một lần (`GBH_GALAXY_API_KEY`) phục vụ cả model lẫn công cụ tìm kiếm web. Không
phải đăng ký thêm lần thứ hai để bật tìm kiếm.

## Những gì nó khai báo

Cấu hình phát hành, y hệt nhau trong bundle base và bundle web:

```yaml
providers:
  gbh:
    displayName: Galaxy Blackhole
    api: openai-completions
    apiKeyEnv: GBH_GALAXY_API_KEY
    defaultContextWindow: 655360
    defaultMaxTokens: 32768
    models:
      - id: auto
        name: Auto
        contextWindow: 655360
        maxTokens: 32768
        input: [text, image]
        reasoningEfforts: { off: null, low: low, high: high, max: max }
```

| Trường | Giá trị | Ý nghĩa |
| --- | --- | --- |
| Cửa sổ ngữ cảnh | 655.360 token | Một request mang được bao nhiêu |
| Đầu ra tối đa | 32.768 token | Trần cho một câu trả lời |
| Đầu vào | text, image | Ảnh đính trực tiếp được |
| Suy luận | `off`, `low`, `high`, `max` | Chọn được theo từng phiên |

Model id là `auto` và provider id là `gbh`. Các tên route cũ vẫn phân giải về đây, nên profile hiện
có vẫn tiếp tục chạy.

## Chọn mức suy luận

Chọn mức trong khung soạn tin trước khi gửi, hoặc truyền theo từng lần chạy:

```sh
blackhole chat --thinking max
blackhole run "prove this invariant" --thinking high
```

`default` và `auto` không gửi trường thinking nào cả, để dịch vụ tự quyết. Chỉ những mức mà model đã
khai báo mới được gửi đi — CLI sẽ không đưa ra mức mà route không chấp nhận.

## Đổi sang model khác

Blackhole Auto là mặc định, không phải điều bắt buộc. Mở [Cài đặt → Model](/vi/settings/models) để thêm
provider khác, hoặc đọc [Thêm provider khác](/vi/models/providers) để biết cấu hình tương đương. Mỗi
phiên đều ghi lại model nào đã phục vụ nó, nên đổi giữa dự án là an toàn.
