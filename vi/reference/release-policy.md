# Chính sách phát hành

## Hai dòng, một luật

| Dòng | Dạng version | Dist-tag | Phát hành khi |
| --- | --- | --- | --- |
| **Đã kiểm chứng** | `x.y.z` | `latest` | Luồng end-to-end chạy xong trên nó |
| **Phát triển** | `x.y.z-alpha.N` | `alpha` | Bất cứ khi nào sẵn sàng để thử |

Vì vậy `npm install @galaxy-stack/blackhole-cli` luôn rơi vào dòng đã kiểm chứng; `@alpha` là
nơi công việc đang làm dở nằm. Việc phát hành được tự động hoá qua npm trusted publishing (OIDC,
không lưu token) mỗi khi push lên `main`, và workflow sẽ bỏ qua version mà npm đã có.

## "Đã kiểm chứng" nghĩa là gì

Với `2.0.0` và `0.3.0`, điều đó có nghĩa:

- luồng end-to-end đã hoàn thành mọi step trên đúng các package đã phát hành — backend Orbit,
  frontend React/Vite/Galaxy UI, bộ nhớ, bảo mật, dashboard, export, summary;
- những lỗi nổi lên trên đường đi đều đã được chẩn đoán, sửa, và được liệt kê trong
  [nhật ký lỗi](/vi/reference/failure-journal);
- sản phẩm cài được đã được chạy thử (`npm i -g`, rồi một lần chạy thật), chứ không chỉ bản build
  cục bộ.

Nó **không** tuyên bố các sản phẩm đã đủ tính năng; catalogue bundle ghi rõ cái nào ổn định, cái nào
thử nghiệm, cái nào đã ngừng.

## `1.0.0` và tính ổn định của API

`1.0.0` của core được để dành cho cột mốc ổn định API. Các bản `0.y.z` vẫn có thể đổi hình dạng —
số 0 đứng đầu nói đúng điều đó.

## Changelog

Cả hai package đều giữ một `CHANGELOG.md` theo dạng [Keep a Changelog](https://keepachangelog.com),
bằng tiếng Anh, với thời gian theo `+07:00`. Riêng core còn ghi thêm một fragment cho mỗi bản vá
trong `CHANGELOG.d/` ngay khi công việc được merge, rồi biên soạn những fragment còn tồn thành một
mục version vào lúc phát hành.

Các fragment vẫn nằm lại trong repository sau khi biên soạn để những liên kết bên trong mục đã biên
soạn còn phân giải được. Xem [changelog](/vi/reference/changelogs).

## Một thay đổi đi vào bằng cách nào

1. Một bản vá được merge kèm một bài test hồi quy (hoặc một ghi chú rõ ràng nói vì sao không thể có
   bài test đó).
2. Nếu nó đến từ một lỗi thật, nó được viết lại trong
   `galaxy-code/docs/TEST_FAILURE_ANALYSIS.md` — triệu chứng, bằng chứng, nguyên nhân gốc, cách
   sửa, trạng thái.
3. Luồng end-to-end được chạy lại; một step bị hồi quy sẽ hiện ra như một step thất bại, chứ không
   phải như một báo cáo lỗi từ người dùng.
4. Cắt một version: biên soạn changelog, nâng version, push — và CI phát hành.

## Đọc một số version

`2.0.0` (CLI) và `0.3.0` (core) là một cặp: CLI ghim đúng version core mà nó đã được kiểm
chứng cùng, và manifest phát hành mang theo ghim của registry chứ không phải một đường dẫn cục bộ. Nếu
bạn cần biết chính xác một bản build CLI nhúng gì, hãy đọc `package.json` của nó — đó là hợp đồng.
