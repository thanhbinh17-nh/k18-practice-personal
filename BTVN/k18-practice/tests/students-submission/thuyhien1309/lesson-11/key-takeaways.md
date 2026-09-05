
## 1. API là gì?

**API (Application Programming Interface)** là cơ chế cho phép các ứng dụng/hệ thống **giao tiếp và trao đổi dữ liệu với nhau**.

API thường được sử dụng để:

* Lấy dữ liệu
* Tạo dữ liệu
* Cập nhật dữ liệu
* Xóa dữ liệu
* Thực hiện nghiệp vụ

**REST API** là loại API phổ biến, thường sử dụng HTTP.

| Method | Mục đích          |
| ------ | ----------------- |
| GET    | Lấy dữ liệu       |
| POST   | Tạo dữ liệu       |
| PUT    | Cập nhật toàn bộ  |
| PATCH  | Cập nhật một phần |
| DELETE | Xóa dữ liệu       |

---

# 2. Tại sao cần Test API?

API Testing giúp đảm bảo Backend hoạt động đúng và dữ liệu được xử lý chính xác.

Các mục tiêu chính:

* **Functional Testing:** API thực hiện đúng chức năng.
* **Data Validation:** Kiểm tra dữ liệu Request/Response.
* **Validation:** Kiểm tra dữ liệu hợp lệ/không hợp lệ.
* **Authentication:** Kiểm tra xác thực.
* **Authorization:** Kiểm tra quyền truy cập.
* **Business Logic:** Kiểm tra nghiệp vụ.
* **Negative Testing:** Kiểm tra các trường hợp lỗi.
* **Automation:** Hỗ trợ Regression và CI/CD.

> API Testing không chỉ kiểm tra `200 OK` mà còn phải kiểm tra **Response + Data + Business Logic**.

---

# 3. Các định dạng sử dụng trong API

## JSON

Format phổ biến nhất trong REST API.

```json
{
    "name": "John",
    "email": "john@example.com"
}
```

## XML

Thường gặp trong SOAP hoặc các hệ thống Enterprise/Legacy.

```xml
<user>
    <name>John</name>
</user>
```

## Form Data

Thường dùng cho:

* Form submission
* Upload file


---

# 4. API Components

## Request

```text
Request
├── Method
├── URL
├── Path Parameter
├── Query Parameter
├── Headers
├── Authentication
└── Body
```

### Method

```text
GET / POST / PUT / PATCH / DELETE
```

### URL

Xác định API Endpoint.

### Path Parameter

Xác định resource cụ thể.

```text
/users/123
```

### Query Parameter

Dùng cho:

```text
Search
Filter
Sort
Pagination
```

Ví dụ:

```text
/users?page=1&limit=10
```

### Headers

Chứa metadata.

```text
Content-Type
Authorization
Accept
```

### Authentication

Các loại phổ biến:

```text
Basic Auth
API Key
Bearer Token
JWT
OAuth 2.0
```

### Body

Dữ liệu gửi lên Server, thường dùng với:

```text
POST
PUT
PATCH
```

---

## Response

```text
Response
├── Status Code
├── Headers
└── Body
```

### Status Code

| Code | Ý nghĩa             |
| ---- | ------------------- |
| 200  | OK                  |
| 201  | Created             |
| 204  | No Content          |
| 400  | Bad Request         |
| 401  | Unauthorized        |
| 403  | Forbidden           |
| 404  | Not Found           |
| 409  | Conflict            |
| 422  | Validation Error    |
| 500  | Server Error        |
| 503  | Service Unavailable |

### 401 vs 403

```text
401 → Chưa xác thực / Token không hợp lệ

403 → Đã xác thực nhưng không có quyền
```

---

# 5. API với Postman

**Postman** là công cụ dùng để phát triển và kiểm thử API.


## Các thành phần quan trọng

```text
Postman
├── Request
├── Authorization
├── Headers
├── Params
├── Body
├── Tests
├── Environment
├── Variables
└── Collection
```


# 6. API với Playwright

Playwright hỗ trợ API Testing thông qua:

```text
APIRequestContext
```

Có thể sử dụng fixture:

```typescript
request
```


---

## 6.1. Request Fixture

`request` là fixture dùng để gửi HTTP Request.

```typescript
test('Get users', async ({ request }) => {

    const response = await request.get('/users');

    expect(response.status()).toBe(200);
});
```

---

## 6.2. HTTP Methods

```typescript
request.get()
request.post()
request.put()
request.patch()
request.delete()
```

Ví dụ POST:

```typescript
const response = await request.post('/users', {
    data: {
        name: 'John',
        email: 'john@example.com'
    }
});
```

