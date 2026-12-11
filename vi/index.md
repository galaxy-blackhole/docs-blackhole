---
layout: home

hero:
  name: Galaxy Blackhole
  text: Harness agent tháo rời được
  tagline: Giao diện terminal, GUI trình duyệt và app desktop trên cùng một runtime plugin — mọi năng lực đều thay thế được, mọi lượt đều là một session log đọc lại được.
  image:
    src: /logo.svg
    alt: Galaxy Blackhole
  actions:
    - theme: brand
      text: Cài đặt
      link: /vi/guide/install
    - theme: alt
      text: Kiến trúc
      link: /vi/guide/architecture
    - theme: alt
      text: Tham chiếu lệnh
      link: /vi/cli/commands

features:
  - title: Một model, không đếm token
    details: Blackhole Auto đi kèm Galaxy Blackhole, không tính tiền theo token và không bị giới hạn bởi gói dịch vụ. Cùng harness đó có thể trỏ sang Claude, ChatGPT, Gemini hoặc gateway tự dựng khi bạn muốn model khác.
  - title: Mọi thứ là plugin
    details: Adapter model, registry tool, kho session và chính vòng lặp agent đều là plugin mount từ cấu hình. Đổi provider mà không đụng tới bộ tool model nhìn thấy.
  - title: Log chính là sản phẩm
    details: Mỗi session là một event log chỉ ghi thêm. Lịch sử được suy ra từ đó chứ không lưu song song, nên resume, fork, export và replay đều đọc cùng một nguồn sự thật.
  - title: Bundle, không khoá cứng
    details: Một bundle phát hành một lớp cấu hình kèm code nó mount. Chín bundle có sẵn trong bản cài, bật tắt từ GUI; bundle bên thứ ba cài từ chỉ mục do bạn chọn.
---

## Có gì trong bộ sản phẩm

<div class="gb-cards">
  <div class="gb-card">
    <h3><a href="/vi/guide/architecture">Harness</a></h3>
    <p>Runtime Node dựng cây plugin từ một profile, chạy vòng lặp agent trên session log chỉ ghi thêm, và mở mọi thứ qua registry dịch vụ có kiểu.</p>
  </div>
  <div class="gb-card">
    <h3><a href="/vi/cli/commands">CLI và TUI blackhole</a></h3>
    <p>Một tác vụ, giao diện terminal tương tác, trình chạy flow tuần tự, skill, bộ nhớ, MCP server và web GUI.</p>
  </div>
  <div class="gb-card">
    <h3><a href="/vi/models/blackhole-auto">Tầng model</a></h3>
    <p>Blackhole Auto có sẵn, cộng thêm bất kỳ endpoint OpenAI, Anthropic hay Gemini nào bạn thêm — tất cả sau một registry provider.</p>
  </div>
  <div class="gb-card">
    <h3><a href="/vi/plugins/">Hệ thống plugin</a></h3>
    <p>Bundle chính thức và thử nghiệm, bảng công tắc bật từng cái, và tab Khám phá cho chỉ mục bạn tự thêm.</p>
  </div>
</div>

## Cài và chạy

```sh
npm i -g @galaxy-stack/blackhole-cli
blackhole chat                        # giao diện terminal tương tác
blackhole run "thêm endpoint health"  # một tác vụ, một kết quả
blackhole web                         # GUI trình duyệt
```

App desktop chạy cùng harness trong một vỏ native; tải ở
[trang release](https://github.com/galaxy-blackhole/blackhole-desktop/releases).

## Đọc tiếp ở đâu

- [Cài đặt](/vi/guide/install) — cả gói npm lẫn bản desktop.
- [Kiến trúc](/vi/guide/architecture) — profile, bundle, capability seam và session log.
- [Cài đặt giao diện](/vi/settings/general) — từng dòng trong popup Cài đặt, giải thích một lượt.
