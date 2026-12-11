# Launcher gbh

`gbh` boot một profile. Đó là toàn bộ việc của nó, cộng thêm một cửa hậu cho việc quản lý gói.

```
gbh [--profile] <name> [options] [app-args...]
gbh plugin --profile <name> <pnpm-args...>
```

## Vì sao cần một launcher

Cây thực sự chạy không phải một chương trình. Nó là một chồng lớp patch được ghép thành cây plugin.
Ghép cây đó, rồi trao phần argv còn lại cho bất kỳ app nào mà profile boot, chính là việc `gbh` làm.

## Boot

```sh
gbh web                                 # boot the web profile
gbh headless "run the tests"            # one task, print, exit
gbh tui --patch ./extra.yml             # custom profile plus one overlay
gbh tui --resume <session>              # arguments after the flags reach the app
```

Mọi thứ launcher không nhận ra được coi là argv của app đang boot, nên cờ của app và cờ của launcher
nằm cạnh nhau mà không cần token thoát.

## Tuỳ chọn

| Tuỳ chọn | Tác dụng |
| --- | --- |
| `--profile <name>` | Profile nào dưới `$GBH_HOME/profiles` sẽ được boot |
| `--from-default-profile <name>` | Thay một profile tự tạo bằng bản sao mới của template đi kèm, rồi boot |
| `--patch <path>` | Overlay bổ sung áp sau lớp profile, lặp lại được |
| `--dump-config` | In ra cây đã ghép và thoát |
| `--dump-config-schema` | In JSON schema cho entry và patch, không mount |
| `--dump-default-config` | In ra cây không có lớp người dùng hay overlay |
| `-V`, `--version` | Version |

`--dump-config` là cách nhanh nhất để trả lời câu hỏi "patch của mình có được áp không". Nó hiển thị
kết quả đã ghép chứ không phải file bạn vừa sửa.

## Quản lý plugin

```sh
gbh plugin --profile tui add some-package
```

Lệnh này chuyển tiếp tới pnpm bên trong thư mục profile, rồi đồng bộ lại `profile.bundles` sau khi
chạy thành công. Nó không có động từ bật/tắt — muốn vậy, sửa danh sách bundle hoặc tắt riêng một
dòng:

```yaml
# $GBH_HOME/profiles/<name>/cordis.patch.yml
- id: tool-ralph
  disabled: true
```

## Profile và template

Template đi kèm trong harness dưới `profiles/`. Profile chưa tồn tại sẽ được khởi tạo từ template
của nó ở lần boot đầu. `--from-default-profile` khởi tạo lại một profile đã có, bỏ hết chỉnh sửa cục
bộ — hữu ích khi một profile đã trôi khỏi chuẩn.

| Template | Boot ra |
| --- | --- |
| `web` | Ứng dụng trình duyệt |
| `headless` | Runner chạy một lần |
| `sdk` | Server SDK JSON-RPC |
| `sdk-minimal` | Như trên nhưng không có cây nền |
| `acp` | ACP qua stdio |

Tên `desktop` do desktop shell giữ riêng.
