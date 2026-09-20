# Key Takeaways — API & Playwright API Testing

## 1. API là gì?

- Viết tắt của **A**pplication **P**rogramming **I**nterface
- **Bộ quy tắc giúp phần mềm giao tiếp với nhau**

```
┌──────────┐        API        ┌──────────┐
│  Client  │ ◄──────────────►  │  Server  │
└──────────┘                   └──────────┘
```

---

## 2. API giải quyết bài toán gì?

**Ví dụ thực tế:**

- **Ứng dụng thời tiết** trên điện thoại dùng API để lấy **dữ liệu thời tiết** từ server
- **Website thanh toán** dùng **API của ngân hàng** để xử lý giao dịch
- **Ứng dụng đặt xe** dùng **API Google Maps** để hiển thị bản đồ

> API giống như **"cầu nối"** hoặc **"hợp đồng"** giúp các **hệ thống khác nhau** làm việc **cùng nhau** mà **không cần biết chi tiết** bên trong của nhau.


## 3. Tại sao cần test API?

- Đảm bảo hoạt động đúng
- Phát hiện lỗi sớm
- Kiểm tra bảo mật
- Kiểm tra hiệu năng
- Tránh phụ thuộc
- Dễ bảo trì
---

## 4. Các thành phần của API

### 4.1. Endpoint (URL)

**Địa chỉ để truy cập tài nguyên**

```
https://material.playwrightvn.com/api/todo-app/v1/todos.php
```

### 4.2. HTTP Method — Phương thức thao tác

- **GET** (lấy dữ liệu)
- **POST** (tạo mới)
- **PUT/PATCH** (cập nhật)
- **DELETE** (xóa)


### 4.3. Request — Yêu cầu gửi đi, gồm:

- **Headers**: Thông tin bổ sung (token xác thực, content-type…)
- **Parameters**: Tham số trên URL (query params)
- **Body**: Dữ liệu gửi lên (JSON, XML…)

```json
{
  "title": "hello"
}
```

### 4.4. Response — Phản hồi trả về, gồm:

- **Status Code**: Mã trạng thái (200 OK, 404 Not Found, 500 Error...)
- **Headers**: Thông tin phản hồi
- **Body**: Dữ liệu trả về (thường là JSON)


```json
{
  "success": true,
  "todo": {
    "id": 13,
    "user_id": 1,
    "title": "hello",
    "description": null,
    ...
  }
}
```

### 4.5. API documentation — Tài liệu hướng dẫn dùng API

- Thường bao gồm **chi tiết**:
  - Thông tin về **Endpoint, HTTP method, URL, body,..**
- **Phổ biến**: dùng **swagger**


Ví dụ trang Swagger "Todo App API" liệt kê các endpoint:

```
GET    /todos.php   Get all todos
GET    /todo.php    Get a specific todo by ID
POST   /todo.php    Create a new todo
PUT    /todo.php    Update a todo (full update)
PATCH  /todo.php    Partially update a todo
```

---

## 5. Định dạng dữ liệu dùng trong API: JSON

**JSON (JavaScript Object Notation)** – Định dạng dữ liệu **phổ biến nhất** để trao đổi thông tin giữa **client** và **server**.

**Đặc điểm:**

- Dễ đọc, dễ viết cho cả **người** và **máy**
- **Nhẹ**, truyền tải nhanh
- Hỗ trợ **hầu hết mọi ngôn ngữ lập trình**

```json
{
  "họTên": "Nguyễn Văn A",
  "tuổi": 25,
  "email": "nguyenvana@example.com",
  "đãKếtHôn": false,
  "địaChỉ": {
    "đường": "123 Lê Lợi",
    "quốcGia": "Việt Nam"
  },
  "sởThích": [
    "đọc sách",
    "âm nhạc"
  ],
  "điểmThi": [8.5, 9.0, 7.5]
}
```

---

## 6. "Gọi" API

**Gọi API = request tới API với các thông tin cần thiết để lấy về kết quả**

Có nhiều cách gọi API:

| Cách | Công cụ |
|---|---|
| **Command line** | cURL |
| **Có giao diện** | Postman |
| **Automation** | Playwright, RestAssured, JMeter |

---

## 7. Playwright API Testing

### 7.1. Ý tưởng

Sử dụng **`request` fixture** để thực hiện gọi API.

- Gọi các API mà **không cần** phải thực hiện thao tác **thông qua trình duyệt**
- Thực hiện các thao tác gọi API **trực tiếp trong code**

```ts
import { test } from '@playwright/test';

test('API test cơ bản - response text', async ({ request }) => {
  const URL = 'https://material.playwrightvn.com/api/todo-app/v1/todos.php';

  const response = await request.get(URL);        // ~504ms
  const responseText = await response.text();
  console.log(responseText);
});
```

### 7.2. Cú pháp khai báo test

```ts
test("name", ({ request }) => {
    // code here
});
```

### 7.3. Cú pháp gọi API

```ts
request.get('link');
```

**VD:**

```ts
const url = 'https://material.playwrightvn.com/api/todo-app/v1/todos.php';
const response = await request.get(url);
```

→ lấy **kết quả**, gán vào **biến response**

### 7.4. Lấy dữ liệu từ response

```ts
const url = 'https://material.playwrightvn.com/api/todo-app/v1/todos.php';
const response = await request.get(url);

const responseText = await response.text();
const responseJSON = await response.json();
```

- **response text**: lấy ở dạng **string**
- **response json**: lấy ở dạng **object**

→ thường lấy ở dạng **object** để thực hiện kiểm tra sau này.

### 7.5. Kiểm tra (assertion)

**Kiểm tra:**

- status code trả về 200
- response có 7 phần tử

```ts
const response = await request.get(URL);
expect(response.status()).toBe(200);

const responseJSON = await response.json();
expect(responseJSON.todos.length).toBe(7);
```

---

## 8. Luồng authentication

Đối với các luồng **cần authentication**: **2 bước**

1. Đăng nhập với thông tin **username, password** → API trả ra **token**
2. Sử dụng **token trong header** để gọi các **API phía sau**

**Ví dụ:**

- Gọi API `/login` → trả về token `abc123….xyz`
- Gọi API update user, đính kèm token `abc123…xyz` ở bước 1 vào **header**
  - Nếu **không có header này, sẽ gặp lỗi!**