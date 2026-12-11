# Hệ thống plugin được ghép thế nào

Ba từ dưới đây hay bị dùng lỏng lẻo ở nơi khác; ở đây chúng mang nghĩa cụ thể.

| Thuật ngữ | Là gì | Ai làm chủ |
| --- | --- | --- |
| **Plugin** | Một module export `apply(ctx, config)`, hoặc một class kế thừa `Service` | Package npm của chính nó |
| **Bundle** | Một package phát hành một hoặc nhiều tệp patch, kèm đoạn code mà các patch đó mount | Tác giả của nó |
| **Profile** | Một danh sách bundle có thứ tự, cộng phần ghi đè của người dùng — chính là thứ bạn khởi động | Người dùng |

Không thứ nào vừa là cái này vừa là cái kia. Bundle không phải một dòng cấu hình; profile không phải
một package.

## Cây plugin được dựng ra sao

```
profile.package.json          "gbh": { "profile": { "bundles": [a, b, c] } }
        │
        ├── a/cordis.patch.yml      applied first
        ├── b/cordis.patch.yml
        ├── c/cordis.patch.yml
        ├── profiles/<name>/cordis.patch.yml      the profile's own overrides
        ├── $GBH_HOME/cordis.patch.yml            machine-local, above the profile
        └── --patch <file> …                      argv overlays, last
                    │
                    ▼
            the loader mounts the resulting tree
```

Lớp đến sau thắng theo từng dòng. `config` thay thế toàn bộ — không merge sâu.

## Một bundle khai báo những gì

```json
{
  "name": "gbh-experimental-terminal-bundle",
  "version": "0.2.39",
  "gbh": {
    "bundle": {
      "patch": "./cordis.patch.yml",
      "platforms": ["darwin", "linux", "win32"],
      "listedByDefault": true
    }
  }
}
```

| Trường | Tác dụng |
| --- | --- |
| `patch` | Một đường dẫn hoặc một mảng có thứ tự; tính tương đối từ gốc package |
| `platforms` | Tên các nền tảng Node mà nó hỗ trợ; bỏ trống nghĩa là chạy được ở mọi nơi |
| `listedByDefault` | `false` ẩn nó khỏi GUI cho tới khi profile bật nó |

Bundle cũng có thể kèm `icon` và `locale/*.json` chứa `meta.title`, `meta.description` và
`meta.detail` cho thẻ của nó.

## Một patch trông như thế nào

```yaml
- insert:
    - id: optional-ralph
      name: cordis:group
      group: true
      isolate:
        workflowEngine: true
      config:
        - id: optional-ralph-workflow
          name: '@galaxy-blackhole/gbh-workflow-ptc'
          config: { provider: spawn }
        - id: tool-ralph
          name: '@galaxy-blackhole/gbh-tool-ralph'
          config: { subagentProvider: spawn, maxRounds: 64 }
```

`insert` không có `id` thì nối vào cuối. `insert` có `id` phải trỏ tới một group, và các dòng
sẽ nằm bên trong group đó. Ghi đè một dòng đã có thì dùng `id` của nó; thêm cả `name` sẽ biến việc
lệch tên thành cảnh báo thay vì âm thầm trỏ nhầm đích.

## Bật và tắt

Ba cách, theo thứ tự bền vững tăng dần:

1. **Bảng công tắc** — [Plugin](/vi/plugins/switchboard), mỗi bundle một công tắc. Ghi vào
   `profile.bundles` và có hiệu lực khi reload nếu hot reload khả dụng.
2. **Agent** — tool `plugin_manager`, với action `set_bundle` và `set_plugin`.
3. **Tệp cấu hình** — sửa `profile.bundles`, hoặc tắt một dòng duy nhất:

   ```yaml
   # $GBH_HOME/profiles/<name>/cordis.patch.yml
   - id: tool-ralph
     disabled: true
   ```

Một số bundle là **được bảo vệ**: plugin manager từ chối tắt chúng vì app không khởi động được nếu
thiếu, ví dụ chính plugin manager, API gateway, host web server, registry tool và hot reload.

## Đi tiếp ở đâu

- [Bundle chính thức](/vi/plugins/bundles) — từng bundle có sẵn làm gì.
- [Bảng công tắc bundle](/vi/plugins/switchboard) — giao diện, theo từng nhóm.
- [Cài plugin bên thứ ba](/vi/plugins/discover) — tab Khám phá và định dạng chỉ mục.
- [Viết plugin](/vi/plugins/authoring) — bố cục package, manifest, kiểm thử.
