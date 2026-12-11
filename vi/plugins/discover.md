# Cài plugin bên thứ ba

Tab **Khám phá** cài những bundle không thuộc về Galaxy Blackhole. Muốn dùng phải bật hai lần: bundle
plugin-market phải được bật, và bạn phải tự thêm một nguồn chỉ mục. Không có chỉ mục chính thức nào.

![The Discover tab before any index is added](/shots/plugins-discover.png)

## Vì sao không có chỉ mục mặc định

Cài một bundle là chạy code của người đã phát hành nó. Thay vì tuyển chọn một nguồn feed mặc định, sản
phẩm cung cấp cơ chế và để nguồn lại cho bạn. Trạng thái rỗng nói đúng điều đó:
*"Thêm một chỉ mục plugin để duyệt và cài plugin của nó tại đây."*

## Hai bước

### 1. Bật chợ plugin

[Cài đặt → Plugin](/vi/settings/plugins) hoặc bảng công tắc: bật **Kho plugin tuỳ chỉnh**. Việc đó mount
host service và đăng ký tab Khám phá.

### 2. Thêm một nguồn chỉ mục

Bấm **Thêm nguồn chỉ mục** và dán URL tới một tệp `index.json`. Host tải nó về với một timeout và một
giới hạn số byte, validate nó, rồi hiện mỗi mục một thẻ kèm trạng thái cài đặt, khả năng tương thích và
đúng spec cài đặt.

## Cài đặt

Bấm **Cài** trên một thẻ:

1. Hiện bảng xác nhận gồm icon, version, tác giả, nguồn và một lưu ý về độ tin cậy.
2. Chạy cài đặt vào profile — `pnpm add` với spec đã phân giải.
3. Phê duyệt build script nếu package cần.
4. Rollback `package.json` và lockfile nếu có bất kỳ lỗi nào.
5. Bật bundle.

Cập nhật chỉ chạy được với bundle cài từ một Git commit; bundle nguồn npm thì cập nhật qua chính
trình quản lý package của profile.

## Định dạng chỉ mục

```json
{
  "format": 1,
  "title": { "en": "My plugins", "vi": "Plugin của tôi" },
  "plugins": [
    {
      "name": "gbh-hello-plugin",
      "title": { "en": "Hello" },
      "description": { "en": "Prints a line when loaded." },
      "versions": [
        {
          "version": "0.1.0",
          "publishTimestamp": 1796585447960,
          "source": { "type": "npm" },
          "engines": { "dsh": ">=0.2.0 <0.3.0" }
        },
        {
          "version": "0.2.0",
          "publishTimestamp": 1796595447960,
          "source": { "type": "git", "url": "https://github.com/me/plugin", "commit": "0123456789abcdef0123456789abcdef01234567" }
        }
      ]
    }
  ]
}
```

| Trường | Ghi chú |
| --- | --- |
| `format` | Phải là `1` |
| `title`, `metadata` | Văn bản đã bản địa hoá; `metadata` mang category, nhãn và khoá sắp xếp |
| `versions[].source` | `{ "type": "npm", "registry"? }` hoặc `{ "type": "git", "url", "commit", "path"? }` |
| `versions[].engines.dsh` | Khoảng tương thích mà bộ cài kiểm tra trước khi tải về |
| Icon | URI `data:` nội tuyến, hoặc URL tương đối so với URL của chỉ mục |

Spec cài đặt sau khi phân giải: npm thành `name@version`; git thành
`git+<url>.git#<40-hex commit>`, thêm `&path:/<dir>` khi package nằm trong thư mục con.

::: warning Tên khoá `dsh` là cố định
Bộ kiểm tra chỉ chấp nhận khoá `dsh` trong `engines`. Đây là tên trường trong schema chứ không phải tên thương hiệu; đổi thành tên khác thì `index.json` sẽ bị từ chối.
:::

## Khám phá không giống gợi ý plugin

Hai thứ tên na ná nhau:

- **Khám phá** cài bundle bên thứ ba từ một chỉ mục do bạn chọn.
- **Gợi ý plugin** đề xuất những plugin *chính thức* bạn đã có, ngay trong hội thoại, dưới dạng một
  action card. Nhận lời thì bundle được bật — không tải về gì cả.

## Sinh một chỉ mục

Repository có kèm một tool Node độc lập, `apps/plugin-market-generator`, đọc một danh sách package
npm và URL Git rồi phát ra một `index.json` hợp lệ. Nó không bao giờ cài hay chạy thứ mà nó mô tả.
