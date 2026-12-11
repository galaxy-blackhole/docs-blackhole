# Viết một plugin

Một plugin thì nhỏ. Phần đóng gói quanh nó mới là thứ cần cẩn thận, vì harness sẽ mount nó vào một cây
plugin đang chạy.

## Plugin nhỏ nhất có thể

```js
export const name = 'hello-plugin'

export function apply() {
  console.log('[hello-plugin] loaded')
}
```

`apply` nhận `(ctx, config)`. Dùng `ctx` để với tới các service và đăng ký effect; dùng
`config` cho những thiết lập đã được validate.

## Hai dạng, không bao giờ trộn

| Dạng | Hình dạng | Khi nào dùng |
| --- | --- | --- |
| Plugin hàm | Named export `name`, `inject`, `Config`, `apply`, **không có default export** | Phần lớn plugin |
| Plugin service | Default export là một class kế thừa `Service` | Khi sở hữu một `ctx.<key>` |

Trộn hai dạng thì loader sẽ bỏ namespace của plugin hàm. Chọn một.

## Khai báo dependency

```js
export const name = 'my-tool'
export const inject = ['tools']

export function apply(ctx) {
  ctx.tools.register(defineTool({
    name: 'read_file',
    description: 'Read a file from disk.',
    parameters: { path: { type: 'string', required: true, description: 'Absolute path' } },
    output: { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: value }] },
    async execute(args, exec) {
      // args is typed; honour exec.signal
      return await readSomehow(args.path, exec.signal)
    },
  }))
}
```

`inject` quyết định thứ tự load: loader mount thứ gì đó cung cấp `tools` trước khi plugin của bạn
chạy. Đăng ký là một effect — dispose fiber là gỡ đăng ký tool.

Với những service tuỳ chọn, dùng `ctx.get('name')` chứ đừng dùng `ctx.name`. Property proxy phụ
thuộc topology; `ctx.get` đọc service store toàn cục.

## Bố cục package

```
packages/<group>/<pkg>/
├── package.json      # main, types, exports, files
├── tsconfig.json     # extends tsconfig.base.json
├── src/index.ts      # the plugin
├── locale/en.json    # meta.title, meta.description, meta.detail
├── locale/vi.json
└── README.md
```

Yêu cầu với manifest:

- `type: "module"`, `main: "lib/index.js"`, `types: "lib/types/index.d.ts"`
- `exports["."]` có cả `types` và `default`
- Framework nằm ở **cả** `peerDependencies` và `devDependencies`, cùng một range
- `files` liệt kê đúng những gì bạn phát hành
- Import nội bộ ghi rõ đuôi `.ts`: `export * from './types.ts'`

Đăng ký package vào đúng một aggregate — `tsconfig.host.json` hoặc `tsconfig.client.json` —
không bao giờ cả hai.

## Phát hành thành bundle

Chỉ một plugin thì không tự kích hoạt. Để cài được và bật tắt được, hãy phát hành thêm manifest bundle:

```
hello-plugin/
├── package.json
├── cordis.patch.yml
└── index.js
```

```json
{
  "name": "gbh-hello-plugin",
  "version": "0.1.0",
  "type": "module",
  "main": "index.js",
  "files": ["index.js", "cordis.patch.yml"],
  "gbh": { "bundle": { "patch": "./cordis.patch.yml" } }
}
```

```yaml
# cordis.patch.yml — refer to the package by name, not by source path
- insert:
    - id: hello
      name: gbh-hello-plugin
```

## Thử trước khi phát hành

Trỏ một overlay vào tệp của bạn bằng đường dẫn tuyệt đối:

```sh
gbh --profile web --patch /absolute/path/to/hello.patch.yml
```

Hoặc cài nó vào một profile:

```sh
gbh plugin --profile demo add ./hello-plugin
gbh --profile demo --dump-config      # verify the rows appear
```

## Những luật harness áp đặt

- **Cái gì model thấy thì phải được ghi log.** Nếu nó đi vào một request gửi model, nó cần một
  session event.
- **Khai báo kiểu event của mình.** Thêm một thành viên `SessionEventMap` đòi hỏi sinh lại catalogue
  lưu trữ; một kiểu không khai báo sẽ làm mọi log chứa nó không đọc được.
- **Không có state thay đổi ở cấp module.** Treo state dùng chung lên một service hoặc một instance.
- **Giới hạn áp lên toàn bộ kết quả**, kể cả wrapper — hãy test với giới hạn rất nhỏ và đúng bằng mức.
- **Luật nghiệp vụ có package riêng.** Tầng dispatch mang điều phối, không mang chính sách.

## Các cổng kiểm tra cần chạy trước khi phát hành

```sh
pnpm run typecheck
pnpm run lint
pnpm run build
pnpm run doc-sync
```
