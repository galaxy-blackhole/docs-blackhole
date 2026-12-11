# API key

Mọi credential đều được định danh bằng một **tham chiếu** — một cái tên như `GBH_GALAXY_API_KEY` — chứ
không bao giờ nhúng thẳng bí mật vào cấu hình.

## Key được tra ở đâu

Theo thứ tự, khớp đầu tiên là thắng:

1. Tài liệu credential được quản lý tại `$GBH_HOME/.credentials.yaml`
2. Tài liệu dùng chung của hệ sinh thái tại `~/.galaxy/credentials.yaml` (chỉ đọc ở đây), có thể ghi
   đè bằng `GBH_CREDENTIALS`
3. Biến môi trường lúc khởi chạy
4. `<cwd>/.env`
5. `$GBH_HOME/.env`

Tài liệu dùng chung là nơi GUI ghi vào, nên một key nhập trên trình duyệt sẽ hiện ra cho mọi bề mặt
Galaxy Blackhole trên máy.

## File

```yaml
version: 1
refs:
  GBH_GALAXY_API_KEY: <key>
  ANTHROPIC_API_KEY: <key>
```

Trên POSIX file phải có mode `600`. Giá trị rỗng bị từ chối chứ không được coi là chưa đặt.

::: warning Chỉ ghi được từ GUI
Hộp thoại cài đặt lưu key rồi sau đó chỉ hiển thị một bản xem trước đã che. Nó không đọc ngược key của
bạn ra được — đó là lý do hành động duy nhất là "thay thế", không phải "xem".
:::

## GBH_GALAXY_API_KEY

Đây là chiếc key duy nhất mà cấu hình mặc định cần. Nó phục vụ hai việc:

| Bên dùng | Dùng để |
| --- | --- |
| Route `gbh` của `llm-pi-ai` | Các lời gọi model Blackhole Auto |
| Tìm kiếm web | Công cụ tìm kiếm và fetch |

Ba cách đặt nó:

**Qua CLI:**

```sh
blackhole setup            # hỏi từng bước, lưu dưới GBH_GALAXY_API_KEY
blackhole setup --reset    # thay thế key đang có
```

**Qua GUI:** [Cài đặt → Model](/vi/settings/models), hoặc hộp thoại lần chạy đầu. Trang Plugin cũng có
một thẻ **Web search** với ô key riêng, ghi vào đúng tham chiếu đó.

**Qua biến môi trường:**

```sh
export GBH_GALAXY_API_KEY=<key>
```

Giá trị từ biến môi trường thắng giá trị trong file, tiện cho CI và cũng phiền đúng chỗ đó nếu một
export cũ còn sót lại che mất chiếc key bạn vừa xoay.

## Thêm key cho provider khác

Route nêu tham chiếu nào trong `apiKeyEnv` thì đó chính là tên bạn cần lưu:

```yaml
- id: llm-pi-ai
  config:
    providers:
      anthropic:
        apiKeyEnv: ANTHROPIC_API_KEY
```

Sau đó thêm `ANTHROPIC_API_KEY` vào tài liệu credential, hoặc export nó. Khi một route bỏ trống
`apiKeyEnv`, GUI tự suy ra `<ROUTE>_API_KEY` và lưu dưới tên đó.

## Kiểm tra một key

```sh
blackhole doctor
```

| Mã thoát | Ý nghĩa |
| --- | --- |
| 0 | Key có mặt và endpoint đã trả lời |
| 1 | Không tìm thấy key |
| 2 | Mạng bị chặn |
| 3 | Dịch vụ từ chối key |
| 4 | Câu trả lời khác |

`doctor` in key ở dạng đã che và nêu endpoint mà nó đã gọi tới, nên một `baseURL` sai sẽ hiện ra mà
không phải in bí mật.
