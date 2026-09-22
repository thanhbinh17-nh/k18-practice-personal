1. POM API: tổ chức test ở dạng POM để dễ quản lý hơn

Concept tương tự POM UI
Tên class: TodoApiPage
Thuộc tính: request: APIRequestContext

2. Biến thể của POM
Style đang sử dụng gọi là kế thừa, vì page sau sẽ kế thừa page phía trước
Style 2: POM manager
Style 3: POM return

# POM Styles
## POM manager
- Quản lý nhiều page object
- Các page objects có thể được tạo và truy cập từ một nơi duy nhẩt
- Các page objects độc lập với nhau
- Các page chỉ được tạo khi cần thiết

## Return POM from another POM
- Các method của 1 page object trả về page object khác

3. Async , await
- Async / Await là cách viết code javascript/typescript để xử lý các tác vụ bất đồng bộ một cách dễ đọc hơn
    Async: đặt trước function để biến nó thành async function (trả về promise)
    Await: đặt trước một promise để chờ nó hoàn thành trước khi chạy tiếp

- cơ chế hoạt động JS: event loop single thread
- các thao tác trong automation network/IO
    - mở trang web: mất vài giây
    - tìm element: cần chờ element
    - click button: phải chờ animation
    - gọi API: chờ server phản hồi

- luôn dùng await với:
page.goto()
page.click()
page.fill()
expect() assertions
Bất kì method nào trả về promise

- không cần await với:
page.locator() - chỉ tạo locator, chưa tương tác
Biến thông thường
Synchronous operations

