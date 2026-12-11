# Kiến trúc

Galaxy Blackhole là một cây plugin được ráp nối lúc khởi động. Không có lõi đặc quyền nào để vá: adapter
model, registry tool, kho session và vòng lặp agent đều là plugin, được mount từ cấu hình. Trang này
giải thích từng mảnh và cách một lượt chạy đi qua chúng.

## Hình dạng của hệ thống

```
 terminal browser desktop
    │        │        │
    ▼        ▼        ▼
┌──────────────────────────────────────────────┐
│ COMPOSITION: a profile = ordered bundles      │
│  base → web-app | headless | sdk-app | acp-app│
│  → profile patch → home patch → --patch       │
└───────────────────────┬──────────────────────┘
                        ▼  the loader mounts the tree
┌──────────────────────────────────────────────┐
│ CORE      session · system-prompt · tools ·   │
│           agent · agent-loop · scope          │
├──────────────────────────────────────────────┤
│ SEAMS     llm · fs · shell · subprocess ·     │
│           sandbox · web · skill · subagent ·  │
│           jobs · terminal · lsp · ssh · mcp   │
├──────────────────────────────────────────────┤
│ HOST                              CLIENT      │
│  webserver, frontend-static,      71 packages:│
│  directory-picker                 connection, │
│                                  modules, ui-*│
└───────────────────────┬──────────────────────┘
                        ▼
        append-only session log on disk
```

Đo từ chính repo: 52 nhóm package, 9 package framework đi kèm dạng vendored, 37 package `tool-*` phơi
ra 75 tên tool mà model nhìn thấy, và bộ từ vựng event lõi gồm 14 kiểu event session. Version định
dạng session hiện tại là **4**.

## Profile

Một profile là một thư mục dưới `$GBH_HOME/profiles/<name>/` chứa hai thứ:

```
profiles/web/
├── package.json        # "gbh": { "profile": { "bundles": [...] } }
└── cordis.patch.yml    # this profile's own overrides
```

Danh sách `bundles` có thứ tự. Nó trả lời câu hỏi "cái gì chạy ở đây, theo thứ tự nào".

Các template đi kèm: `web`, `headless`, `sdk`, `sdk-minimal`, `acp`. Tên `desktop` do shell desktop
giữ riêng.

Khởi động một profile bằng launcher:

```sh
gbh web                          # boot the web profile
gbh headless "run the tests"     # one task, print the result, exit
gbh --profile mine --patch ./x.yml
```

## Bundle

Một bundle là một package npm công bố **một lớp cấu hình** cùng đoạn code mà các dòng cấu hình đó
mount. Bản thân nó không phải plugin, cũng không phải profile.

```json
{
  "name": "gbh-experimental-terminal-bundle",
  "gbh": {
    "bundle": {
      "patch": "./cordis.patch.yml",
      "platforms": ["darwin", "linux", "win32"],
      "listedByDefault": true
    }
  }
}
```

`patch` cũng có thể là một mảng file, được áp theo thứ tự. Một package không khai báo bundle vẫn cài
được, nhưng nó không kích hoạt lớp nào và harness sẽ cảnh báo.

Chín bundle được bật sẵn hoặc có sẵn khi phát hành được liệt kê trong
[Bundle chính thức](/vi/plugins/bundles).

## Định dạng patch

`cordis.patch.yml` là một mảng YAML. Mỗi phần tử là một phép toán trên cây cấu hình:

| Khóa | Ý nghĩa |
| --- | --- |
| `insert` | Thêm dòng. Không có `id` thì nối vào cuối; có `id` thì id đó phải trỏ tới một dòng nhóm, và các dòng mới đi vào nhóm đó |
| `id` | Nhắm tới một dòng đã có để ghi đè |
| `name` | Khi đi kèm `id` thì đây là một phép khẳng định: lệch tên sẽ cảnh báo và bỏ qua, chứ không âm thầm nhắm sang chỗ khác |
| `config` | Thay **toàn bộ** config của dòng — không có deep merge |
| `disabled` | Tắt một dòng mà không gỡ nó đi |
| `group`, `isolate`, `inject`, `intercept` | Các điều khiển mang tính cấu trúc |

Các lớp được áp theo thứ tự này, lớp sau thắng theo từng dòng:

1. Patch của từng bundle, theo thứ tự trong `profile.bundles`
2. File `cordis.patch.yml` của chính profile
3. `$GBH_HOME/cordis.patch.yml` — cục bộ theo máy, nằm trên profile
4. Từng overlay `--patch <file>` theo thứ tự trong argv

Một patch không khớp dòng nào chỉ là cảnh báo trên stderr. Còn file patch không parse được, hoặc
không phải mảng, sẽ làm boot thất bại ngay và rất ồn ào.

Vì `config` thay toàn bộ, muốn ghi đè một trường thì phải khai lại các trường còn lại. Đó là chủ ý:
merge từng phần sẽ khiến cấu hình hiệu lực phụ thuộc vào việc lớp nào tình cờ chạy trước.

## Seam năng lực

Một **capability seam** là một năng lực thay thế được, chia thành ba vai — không bao giờ chỉ là một
interface TypeScript trần:

1. **Service Definition** — một class `Service` của Cordis sở hữu `ctx.<key>` cùng bộ từ vựng kiểu.
2. **Service Provider** — một plugin cài một bản hiện thực.
3. **Consumer** — thường là một tool, lập trình dựa trên định nghĩa chứ không dựa trên provider.

Ví dụ kinh điển:

```
packages/shell/          shell (definition)
   ├── bash-local        provider
   ├── bash-sandbox      provider
   └── pwsh-local        provider
tool-bash, tool-pwsh     consumers
```

Vì sao phải tách: ba mối quan tâm đó thay đổi với nhịp khác nhau. Chuyển từ một executor cục bộ sang
executor chạy trong sandbox không được làm xáo trộn JSON schema mà model nhìn thấy. Vì `fs` và
`subprocess` chia sẻ cùng một execution world, trỏ chúng vào một sandbox từ xa cũng kéo theo bash, PTY
và LSP — không cần fork provider.

Repo sinh ra một bảng gồm 34 seam, 60 core service, 7 service và 1 bundle, kèm một chốt kiểm tra độ
đầy đủ, nên một service không khai báo sẽ làm trượt gate.

## Chu trình một lượt

```
turn/start
  → claim input, snapshot the model
  → agent/pre-step          (waterfall: accept, rewrite or reject)
  → step/start
      → assemble prompt, append user/message + request/header
      → llm/stream          (waterfall)
      → assistant/message  or  assistant/attempt
      → tool/call → tools/pre-execute → tools/execute → tools/post-execute → tool/result
  → step/end
  → repeat while requests are owed
  → agent/turn-stopping
turn/end
```

Một **step** là một lần gọi model cộng các tool mà nó gọi tới. Một **turn** là không hoặc nhiều step.
`agent/pre-step`, `agent/request`, `llm/stream` và ba event `tools/*` đều là waterfall — listener
phải gọi `next()` để chuyển tiếp.

## Session log

Một session là danh sách event có kiểu, chỉ ghi thêm, và là nguồn sự thật duy nhất cho lịch sử.

Mỗi event mang một envelope:

```json
{ "type": "user/message", "seq": 42, "time": 1796585447960, "data": { ... } }
```

Marker tùy chọn `ignorable: true` nghĩa là "reader không nhận ra kiểu này thì được phép bỏ qua". Việc
**không có** marker đó nghĩa là event bắt buộc: một reader không hiểu kiểu ấy phải từ chối dựng lại
session thay vì âm thầm bỏ nó đi. Chính sự bất đối xứng này là lý do một plugin thêm kiểu event mới
phải khai báo kiểu đó — kiểu không khai báo làm mọi log chứa nó thành không đọc được.

Mười bốn kiểu event là lõi — `turn/start|end`, `step/start|end`, `user/message`,
`developer/message`, `system/message`, `assistant/message`, `assistant/attempt`, `tool/call`,
`tool/result`, `request/header`, `request/context`, `session/end-seed` — và bảng này mở rộng được
bằng merge, nên plugin tự thêm kiểu của mình.

::: warning Model nhìn thấy được thì phải nằm trong log
Bất cứ thứ gì đi vào một request gửi model đều phải dựng lại được từ log. Lịch sử message được *suy
ra* từ log đó, không bao giờ lưu song song bên cạnh. `assistant/message` nhúng luồng nén đã tạo ra
nội dung; `assistant/attempt` giữ lại các lần thử thất bại, bị thử lại hoặc bị huỷ **mà không** thêm
chúng vào lịch sử của model.
:::

Trên đĩa, dưới `<home>/sessions/--<cwd>--/<id>/`:

- `session.v4.jsonl.zstd` — thế hệ hiện tại, nén bằng zstd thành một chuỗi frame độc lập có checksum,
  mỗi lô ghi thêm một frame. `compression: 'none'` sẽ ghi JSONL thuần.
- `session.lock` — một lease dành cho người ghi duy nhất. Mở cùng một session để ghi hai lần sẽ ném
  `SessionAlreadyOwnedError`.
- Các thế hệ đã commit là bất biến. Đọc một thế hệ cũ hơn sẽ giải mã nó rồi áp chuỗi migration liền
  kề; thế hệ mới hơn chỉ được ghi bởi một lần mở-để-ghi mới.

Một log chết giữa turn vẫn giữ `turn/start` mà không có `turn/end`. Chỉ ghi xuống đĩa thôi thì chưa
đủ; resume sẽ nối thêm các closer tổng hợp trước khi công bố. Chỉ một mẩu đuôi bị rách thật sự về mặt
vật lý mới bị bỏ.

## Các app

| App | Bin | Vai trò |
| --- | --- | --- |
| `apps/cli` | `gbh` | Launcher duy nhất cho mọi app Node. Các chế độ: boot profile, plugin (chuyển tiếp pnpm), dump-config |
| `apps/web` | — | Bản build shell trình duyệt: `index.html` cộng một bundle Vite. Không chạy độc lập được — nó cần `window.__GBH_BOOT__` do host bơm vào |
| `apps/desktop` | — | Cửa sổ Tauri 2 / Rust. Tìm Node và host, spawn launcher, đọc marker `?token=`, nạp webview |

CLI `blackhole` là một artifact riêng, phụ trách trải nghiệm terminal, việc tìm và sửa harness,
credential và `doctor`. Harness phụ trách session, model, tool và host GUI.

## Các khái niệm bạn sẽ gặp

- **Profile** — cái gì chạy, theo thứ tự nào.
- **Bundle** — một package công bố một lớp cấu hình.
- **Plugin** — một module được mount bởi một dòng của cây cấu hình.
- **Tool** — thứ model gọi được, chạy qua một pipeline có gác và được ghi log theo cặp.
- **Session** — một log event chỉ ghi thêm cộng phần đầu metadata; đơn vị của resume, fork và export.
- **Workspace** — bản ghi bền vững của một thư mục làm việc, với id ổn định, một đường dẫn chuẩn tắc
  và các session thuộc về nó. Model không nhìn thấy.
- **Preset** — một tổ hợp tool, prompt và skill cho một lớp session. Được lưu trong phần đầu session
  vì resume phải khôi phục đúng bộ năng lực đó.

## Những khoảng trống đã biết

Hai chỗ mà tài liệu và code đang lệch nhau, ghi lại ở đây thay vì giấu đi:

- `docs/ARCHITECTURE.md` của chính harness vẫn tả shell desktop là Electron. Bản `apps/desktop` phát
  hành là Tauri 2.
- `apps/bh-cli` và `apps/desktop-windows` trông như những biến thể cũ của boot contract. Workflow
  release hiện chỉ build `apps/desktop`.
