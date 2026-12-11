# MCP server

Các server Model Context Protocol mở rộng bộ tool bằng những tiến trình hoặc dịch vụ do bạn cấu
hình. Harness kết nối tới chúng, liệt kê tool của chúng, và đưa những tool đó cho model.

## Liệt kê

```sh
blackhole mcp
```

Kết nối mọi server đã cấu hình và in ra các tool mà mỗi server cung cấp. Server kết nối thất bại sẽ
được báo lên chứ không bị bỏ qua trong im lặng.

## Server OAuth

Một server HTTP khai báo `auth: oauth` cần một vòng qua trình duyệt trước khi chịu trả lời:

```sh
blackhole mcp login <server>
blackhole mcp logout <server>
```

Token được lưu theo từng server và bị quên đi khi `logout`. Server stdio không dùng đường này —
chúng xác thực theo đúng cách cấu hình riêng của chúng nói.

## Tool xuất hiện ở đâu

Tool MCP vào cùng registry với các tool tích hợp sẵn, nghĩa là:

- Một preset bỏ qua namespace tool MCP sẽ không thấy chúng.
- Mọi lời gọi đều đi qua cùng pipeline phân quyền như một tool tích hợp sẵn.
- Lời gọi và kết quả được ghi log theo cặp như bất kỳ tool nào khác.

## Nguồn

Mặc định CLI dùng các bản MCP server đóng gói kèm harness. Đặt `GBH_MCP_SOURCE=npm` để phân giải
chúng từ npm thay vào đó — hữu ích khi bạn muốn một server mới hơn bản đóng gói kèm.
