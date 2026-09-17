# Document Object Model / Page Object Model trong Automation Testing (API & Async Concept)

## 1. POM API Basic (Page Object Model cho API)
* **Mục đích:** Giúp việc tổ chức, quản lý và bảo trì code automation API trở nên dễ dàng, rõ ràng và tái sử dụng tốt hơn.
* **Concept tương tự POM UI:** Tương tự như POM trong UI (nơi mỗi trang web là một Class chứa các Element và Actions), POM trong API coi mỗi nhóm/module API (như User, Product, Auth) là một Class.
  * **Tên Class:** Đặt theo tên module/chức năng API (ví dụ: `UserManagementApi`, `AuthApi`, `ProductApi`).
  * **Thuộc tính (Properties):** Lưu trữ thông tin dùng chung như `requestContext`, các endpoint URL (`/api/v1/users`), thông tin headers mặc định.
  * **Phương thức (Methods):** Các hàm thực hiện việc gọi API cụ thể (ví dụ: `login()`, `getUserProfile()`, `createUser()`, `deleteUser()`).

---

## 2. POM API Nâng Cao (Advanced POM API)
* **Lưu `baseURL`:** Cấu hình và lưu trữ `baseURL` ở cấp base/config hoặc trong class để khi gọi các endpoint ngắn gọn hơn (chỉ cần truyền path tương đối như `/users` thay vì toàn bộ URL `https://api.example.com/users`).
* **Thuộc tính `token`:** Thêm thuộc tính lưu trữ `accessToken` / `bearerToken` sau khi đăng nhập thành công. Các phương thức gọi API yêu cầu xác thực sẽ tự động đính kèm token này vào Authorization Header.

---

## 3. Các Mô Hình & Design Patterns mở rộng
* **POM Styles (Kế thừa - Inheritance):** Sử dụng tính chất kế thừa trong OOP. Tạo một `BaseApi` class chứa các cấu hình chung (request client, base URL, common headers, handle error). Các class API module cụ thể sẽ kế thừa (`extends`) từ `BaseApi`.
* **POM Manager:** Tạo một Class Manager (ví dụ: `ApiManager`) đóng vai trò là "Single Point of Entry". Class này khởi tạo và quản lý tất cả các API Page Objects, giúp Test Script gọi API gọn gàng hơn mà không cần khởi tạo từng class thủ công.
* **POM Return:** Các phương thức trong POM API trả về trực tiếp response object, data payload, hoặc chính bản thân instance (`return this`) để hỗ trợ **Method Chaining** (chuỗi các hành động liên tiếp).

---

## 4. Async / Await trong TypeScript

### 4.1. Khái niệm
* **Là gì:** Cách viết code trong TypeScript/JavaScript để xử lý các tác vụ bất đồng bộ (Asynchronous) theo phong cách tuần tự (Synchronous-like), giúp code dễ đọc và bảo trì hơn so với dùng Promise/Callback truyền thống.
* **Async:** Từ khóa đặt trước một hàm (`async function`) để chỉ định rằng hàm đó sẽ luôn trả về một `Promise`.
* **Await:** Từ khóa đặt trước một `Promise` (chỉ dùng bên trong hàm `async`) để tạm dừng việc thực thi cho đến khi `Promise` đó hoàn thành (resolve/reject) trước khi chạy tiếp các dòng code bên dưới.

### 4.2. Tại sao phải cần dùng Async / Await?
* **Xử lý bất đồng bộ:** Các thao tác I/O như gọi API, đọc/ghi file, truy vấn DB tốn thời gian chờ. `async/await` giúp chương trình không bị gián đoạn (non-blocking) trong lúc chờ kết quả.
* **Tránh Callback Hell & Chaining rườm rà:** Thay vì dùng `.then().then().catch()`, code viết với `async/await` trông giống như code đồng bộ bình thường.
* **Dễ debug & bắt lỗi:** Dễ dàng áp dụng khối `try...catch` tiêu chuẩn để xử lý lỗi cho cả tác vụ đồng bộ lẫn bất đồng bộ.

### 4.3. Dùng đúng cách (Khi nào cần & không cần)
* **Khi nào CẦN dùng:**
  * Khi thực hiện các tác vụ bất đồng bộ (gọi API HTTP requests, truy vấn CSDL, đọc file async, timeout/delay).
  * Khi bước tiếp theo phụ thuộc vào kết quả của bước bất đồng bộ trước đó.
* **Khi nào KHÔNG CẦN dùng:**
  * Với các hàm xử lý tính toán thuần túy (synchronous operations) như tính toán số học, xử lý chuỗi, filter/map mảng trong bộ nhớ.
  * Khi trả về trực tiếp một Promise từ một hàm mà không cần xử lý kết quả bên trong hàm đó (chỉ cần `return promise;` thay vì `return await promise;`).
  * Khi các tác vụ bất đồng bộ độc lập với nhau — lúc này nên dùng `Promise.all()` để chạy song song thay vì `await` nối tiếp từng cái gây chậm chương trình.