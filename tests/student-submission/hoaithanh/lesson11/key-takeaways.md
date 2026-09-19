# Lesson 12: POM API & Other POM Style
## I. POM cho API
- Tổ chức test API ở dang POM để dễ quản lý hơn
- Concept tương tự POM UI:
    + Tên Class: Todo**APIPage**
    + Thuộc tính: request: APIRequestContext
- Tư duy tương tự:
    + Thuộc tính: Những gì cần thiết cho API: Request Fixture, BaseURL
    + Phương thức: Các hàm gọi API
### 1. POM API nâng cao
- Lưu baseURL để khi gọi API ngắn gọn hơn
- Thêm thuộc tính **token** để lưu lại token với các API dùng token
## II. POM style
### 1. Style 1: POM kế thừa
- Page phía sau kê thừa page phía trước
### 2. Style 2: POM Manager
- Quản lý nhiều page object 
- Các page object có thể được tạo và truy cập từ một nơi duy nhất
- Các page object độc lập với nhau
- Các page chỉ được tạo khi cần thiết
### 3. Style 3: POM return
- Return POM from other return
    + Các method của 1 Page Object trả về Page Object khác
    EX: login > add to cart > checkout > confirm
## III. Async, Await
### 1. Async await là gì
- Các viết code của JavaScript / TypeScript để xử lý các tác vụ bất đồng bộ một cách dễ đọc hơn
    + **async**: Đặt trước function để biến nó thành async function trả về promise
    + **await**: Đặt trước một "Promise" để chờ nó hoàn thành trước khi chạy tiếp
### 2. Tại sao cần async/await
- Cơ chế hoạt động JS: Even Looop single thread
- Các thao tác trong automation network, I/O:
    + Mở trang web: mất vài giây
    + Tìm element: chờ element xuất hiện
    + Click button: chờ animation
    + Gọi API: chờ sever phản hồi
### 3. Dùng async/await đúng cách
#### Luôn dùng await với
- page.goto()
- page.click()
- page.fill()
- extend() assertion
- Bất kì method nào trả về promise
### Không dùng await với
- page.locator()
- Biến thông thường
- Synchronus operations

