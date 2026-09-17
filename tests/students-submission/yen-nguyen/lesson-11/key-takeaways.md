Lesson 11 : API Testing
## 1. API là gì?

API là viết tắt của **Application Programming Interface**.

Hiểu đơn giản, API là **bộ quy tắc giúp phần mềm giao tiếp với nhau**.

API đóng vai trò như một cầu nối giữa **Client** và **Server**.

```
Client  <---- API ---->  Server
```

Trong đó:

- **Client**: nơi gửi yêu cầu, ví dụ website, mobile app, frontend.
- **Server**: nơi xử lý yêu cầu, lưu dữ liệu, thực hiện logic nghiệp vụ.
- **API**: nơi định nghĩa cách client và server giao tiếp với nhau.

API giúp các hệ thống làm việc cùng nhau mà không cần biết chi tiết xử lý bên trong của nhau.

Ví dụ:

```
Website bán hàng cần lấy danh sách sản phẩm
=> Website gửi request qua API
=> Server xử lý
=> API trả danh sách sản phẩm về cho website
```

---

## 2. API giải quyết bài toán gì?

API giúp các hệ thống khác nhau trao đổi dữ liệu và phối hợp với nhau.

Ví dụ thực tế:

- Ứng dụng thời tiết trên điện thoại dùng API để lấy **dữ liệu thời tiết** từ server.
- Website thanh toán dùng **API của ngân hàng** để xử lý giao dịch.
- Ứng dụng đặt xe dùng **API Google Maps** để hiển thị bản đồ.
- Website thương mại điện tử dùng API để lấy danh sách sản phẩm, tạo đơn hàng, thanh toán.
- Mobile app dùng API để đăng nhập, lấy thông tin user, gửi thông báo.

Có thể hiểu API giống như một **cầu nối** hoặc một **hợp đồng giao tiếp** giữa các hệ thống.

Client chỉ cần biết:

- Gọi API nào.
- Gửi dữ liệu gì.
- Nhận kết quả gì.

Client không cần biết server xử lý logic bên trong như thế nào.

Ví dụ dễ hiểu:

```
Ứng dụng thời tiết
=> Không tự đo nhiệt độ
=> Gọi API tới server thời tiết
=> Server trả về nhiệt độ, độ ẩm, dự báo mưa
```

---

## 3. Tại sao cần test API?

API là phần quan trọng kết nối giữa frontend/mobile và backend, nên cần test API để đảm bảo hệ thống hoạt động đúng.

---

### 3.1. Đảm bảo hoạt động đúng

Test API giúp kiểm tra API có trả về dữ liệu chính xác và xử lý đúng logic nghiệp vụ hay không.

Ví dụ:

```
Gọi API lấy danh sách todo
=> API phải trả về đúng danh sách todo.

Gọi API tạo todo mới
=> API phải tạo thành công todo và trả về dữ liệu đúng.
```

Ví dụ cụ thể:

```
Request:
POST /todos.php
Body:
{
  "title": "Learn API testing"
}

Expected:
- Todo được tạo thành công
- Response có title = "Learn API testing"
- Status code đúng
```

---

### 3.2. Phát hiện lỗi sớm

Test API giúp phát hiện bug trước khi lỗi ảnh hưởng đến frontend hoặc người dùng cuối.

Ví dụ:

```
Nếu API tạo todo bị lỗi
=> Tester có thể phát hiện ngay khi test API.
=> Không cần chờ frontend hoàn thành mới phát hiện lỗi.
```

API thường được hoàn thành trước UI. Vì vậy tester có thể test backend sớm hơn, giúp phát hiện lỗi logic nhanh hơn.

Ví dụ:

```
Frontend chưa có màn hình tạo user
Nhưng API tạo user đã có
=> Tester vẫn có thể dùng API để kiểm tra logic tạo user
```

---

### 3.3. Kiểm tra bảo mật

Test API giúp đảm bảo API không bị truy cập trái phép và không làm lộ dữ liệu nhạy cảm.

Cần kiểm tra:

- API có yêu cầu token xác thực không.
- Người không có quyền có truy cập được dữ liệu không.
- Dữ liệu nhạy cảm có bị trả ra ngoài không.
- User A có xem/sửa/xóa được dữ liệu của User B không.
- API có kiểm tra quyền đúng không.

Ví dụ:

```
API cần token mới được gọi.
Nếu không có token mà vẫn lấy được dữ liệu
=> Đây là lỗi bảo mật.
```

Ví dụ khác:

```
User thường gọi API của admin
=> Hệ thống phải trả lỗi 403 Forbidden
=> Không được cho phép truy cập
```

---

### 3.4. Kiểm tra hiệu năng

Test API giúp kiểm tra API có phản hồi đủ nhanh và chịu tải được nhiều request cùng lúc không.

Ví dụ:

```
Gửi nhiều request cùng lúc
=> API vẫn cần phản hồi ổn định và trong thời gian chấp nhận được.
```

Một số điểm cần kiểm tra:

- API phản hồi có nhanh không.
- Khi có nhiều user gọi cùng lúc, API có bị chậm không.
- API có bị timeout không.
- API có trả dữ liệu quá nặng không.

Ví dụ:

```
API search sản phẩm
=> Khi dữ liệu có 100.000 sản phẩm
=> API vẫn cần trả kết quả trong thời gian hợp lý
```

---

### 3.5. Tránh phụ thuộc vào frontend/mobile

Test API giúp tester có thể kiểm tra backend độc lập, không cần chờ giao diện hoàn thành.

Ví dụ:

```
UI chưa làm xong
Nhưng API đã có
=> Tester vẫn có thể test logic tạo, sửa, xóa dữ liệu bằng API.
```

Điều này rất hữu ích khi:

- Frontend chưa hoàn thiện.
- Mobile app chưa build xong.
- Giao diện đang lỗi nhưng backend vẫn cần được test.
- Cần kiểm tra logic nghiệp vụ sâu hơn UI.

---

### 3.6. Dễ bảo trì

Khi dev sửa code, tester có thể chạy lại API test để kiểm tra các chức năng cũ có bị ảnh hưởng hay không.

Ví dụ:

```
Dev sửa logic update todo
Tester chạy lại API test
=> Đảm bảo create/get/delete todo vẫn hoạt động đúng.
```

API test thường chạy nhanh hơn UI test, nên rất phù hợp để regression test.

---

## 4. Các thành phần của API

Một API thường gồm các thành phần chính:

- API Documentation
- Endpoint / URL
- HTTP Method
- Request
- Response

Có thể hiểu tổng quan như sau:

```
Client gửi Request tới Endpoint bằng một HTTP Method
Server xử lý request
Server trả về Response
```

Ví dụ:

```
POST <https://material.playwrightvn.com/api/todo-app/v1/todos.php>

Request body:
{
  "title": "Hello"
}

Response:
{
  "success": true,
  "todo": {
    "id": 13,
    "title": "Hello"
  }
}
```

---

## 5. API Documentation

**API Documentation** là tài liệu hướng dẫn cách sử dụng API.

Tài liệu API thường bao gồm:

- Endpoint
- HTTP Method
- URL
- Request body
- Parameters
- Headers
- Response
- Status code

Công cụ phổ biến để xem API documentation là **Swagger**.

Swagger giúp tester biết:

- API nào dùng để lấy dữ liệu.
- API nào dùng để tạo mới.
- API nào dùng để cập nhật.
- API nào dùng để xóa.
- API cần truyền request như thế nào.
- API trả response ra sao.
- API có cần truyền token không.
- API có parameter nào không.
- API trả status code nào.

Ví dụ trên Swagger có thể thấy các method như:

```
GET
POST
PUT
PATCH
DELETE
```

Ví dụ tài liệu API todo có thể có:

```
GET /todos.php
=> Get all todos

GET /todo.php
=> Get a specific todo by ID

POST /todos.php
=> Create a new todo

PUT /todo.php
=> Update a todo

PATCH /todo.php
=> Partially update a todo

DELETE /todo.php
=> Delete a todo
```

Tester cần đọc API documentation trước khi test để hiểu:

```
Gọi API nào?
Gọi bằng method gì?
URL là gì?
Cần truyền headers không?
Cần truyền params không?
Cần truyền body không?
Expected response là gì?
```

---

## 6. Endpoint / URL

**Endpoint** là địa chỉ dùng để truy cập tài nguyên hoặc chức năng của API.

Ví dụ:

```
<https://material.playwrightvn.com/api/todo-app/v1/todos.php>
```

Endpoint cho biết mình cần gọi đến đâu để thao tác với dữ liệu.

Ví dụ:

```
GET /todos.php
=> Lấy danh sách todo.

POST /todos.php
=> Tạo mới todo.

PUT /todo.php
=> Cập nhật todo.

DELETE /todo.php
=> Xóa todo.
```

Endpoint thường gắn với một chức năng cụ thể trong hệ thống.

Ví dụ:

```
/api/user-management/login.php
=> API login

/api/user-management/users.php
=> API quản lý user

/api/todo-app/v1/todos.php
=> API quản lý todo
```

---

## 6.1. Cấu trúc chi tiết của một URL API

Một endpoint API thường là một URL đầy đủ.

Ví dụ:

```
<https://material.playwrightvn.com/api/user-management/login.php>
```

URL này có thể chia thành nhiều phần:

```
<https://material.playwrightvn.com/api/user-management/login.php>
|---|   |-----------------------| |-----------------------------|
scheme          domain / host                  path
```

Trong đó:

| Thành phần | Ví dụ | Ý nghĩa |
| --- | --- | --- |
| Scheme / Protocol | `https://` | Giao thức dùng để truy cập API |
| Domain / Host | `material.playwrightvn.com` | Địa chỉ server cần gọi |
| Subdomain | `material` | Phần con đứng trước domain chính |
| Main domain | `playwrightvn` | Tên miền chính |
| Top-level domain | `.com` | Đuôi tên miền |
| Path | `/api/user-management/login.php` | Đường dẫn đến chức năng/tài nguyên cụ thể |

---

## 6.2. Scheme / Protocol là gì?

**Scheme** hoặc **Protocol** là phần đầu tiên của URL, cho biết cách client giao tiếp với server.

Ví dụ:

```
https://
```

Trong URL:

```
<https://material.playwrightvn.com/api/user-management/login.php>
```

phần scheme là:

```
https://
```

Một số protocol thường gặp:

| Protocol | Ý nghĩa |
| --- | --- |
| `http://` | Giao thức HTTP thông thường |
| `https://` | HTTP có mã hóa bảo mật |
| `ftp://` | Giao thức truyền file |

Trong API testing, thường gặp nhất là:

```
https://
```

Vì HTTPS giúp dữ liệu truyền giữa client và server được bảo mật hơn.

---

## 6.3. Domain là gì?

**Domain** là địa chỉ của server hoặc website.

Ví dụ:

```
material.playwrightvn.com
```

Có thể hình dung domain giống như **địa chỉ của một ngôi nhà**.

Trong đó:

```
material       = subdomain / khu vực con
playwrightvn   = domain chính
.com           = đuôi tên miền
```

Ví dụ một số đuôi domain:

```
.com  => thường dùng cho website thương mại / phổ biến
.org  => thường dùng cho tổ chức
.gov  => thường dùng cho chính phủ
.uk   => tên miền quốc gia của Anh
.cn   => tên miền quốc gia của Trung Quốc
```

Ví dụ dễ hiểu:

```
<https://material.playwrightvn.com>
```

Giống như mình đang đi đến đúng “ngôi nhà” tên là `playwrightvn.com`, trong khu vực con là `material`.

---

## 6.4. Subdomain là gì?

**Subdomain** là phần đứng trước domain chính.

Ví dụ:

```
material.playwrightvn.com
```

Trong đó:

```
material
```

là subdomain.

Một domain chính có thể có nhiều subdomain khác nhau.

Ví dụ:

```
api.example.com
admin.example.com
shop.example.com
mail.example.com
```

Có thể hiểu:

```
example.com
=> nhà chính

api.example.com
=> khu vực API

admin.example.com
=> khu vực admin

shop.example.com
=> khu vực bán hàng
```

---

## 6.5. Path là gì?

**Path** là đường dẫn phía sau domain, dùng để chỉ đến tài nguyên hoặc chức năng cụ thể.

Ví dụ:

```
/api/user-management/login.php
```

Có thể chia nhỏ như sau:

```
/api
=> Khu vực dành cho API.

/user-management
=> Nhóm chức năng quản lý user.

/login.php
=> Chức năng login.
```

Nếu ví domain là địa chỉ ngôi nhà, thì path giống như đường đi vào từng phòng trong nhà.

Ví dụ:

```
material.playwrightvn.com
=> Địa chỉ ngôi nhà

/api/user-management/login.php
=> Đi vào khu API, vào phòng user-management, mở chức năng login
```

---

## 6.6. Query Parameters là gì?

**Query Parameters** là tham số truyền trên URL.

Query parameters thường đứng sau dấu `?`.

Ví dụ:

```
<https://material.playwrightvn.com/api/user-management/users.php?page=1&limit=10>
```

Trong URL trên:

```
?page=1&limit=10
```

là query parameters.

Có 2 parameter:

| Parameter | Giá trị | Ý nghĩa |
| --- | --- | --- |
| `page` | `1` | Lấy trang số 1 |
| `limit` | `10` | Mỗi trang lấy 10 record |

Cấu trúc query parameter:

```
?key=value
```

Nếu có nhiều parameter thì nối bằng dấu `&`:

```
?key1=value1&key2=value2
```

Ví dụ:

```
/users.php?role=admin&status=active
```

Nghĩa là:

```
Lấy danh sách user có:
- role = admin
- status = active
```

---

## 6.7. Lưu ý về dấu `?` và dấu `#`

Query parameter dùng dấu:

```
?
```

Ví dụ:

```
/users.php?id=1
```

Còn dấu:

```
#
```

thường gọi là fragment hoặc anchor, hay dùng để chỉ vị trí trên trang web, không phải query parameter chính trong API.

Ví dụ:

```
/page.html#section1
```

Nghĩa là mở trang và nhảy tới phần `section1`.

Với API testing, khi nói đến query parameter, mình thường dùng:

```
?name=value
```

không dùng:

```
#name=value
```

---

## 6.8. Ví dụ đầy đủ một API URL có query parameter

Ví dụ:

```
<https://material.playwrightvn.com/api/todo-app/v1/todos.php?completed=false&limit=10>
```

Phân tích:

| Thành phần | Giá trị | Ý nghĩa |
| --- | --- | --- |
| Scheme | `https://` | Gọi API bằng HTTPS |
| Domain | `material.playwrightvn.com` | Server chứa API |
| Path | `/api/todo-app/v1/todos.php` | API todo version 1 |
| Query parameter 1 | `completed=false` | Lọc todo chưa hoàn thành |
| Query parameter 2 | `limit=10` | Lấy tối đa 10 todo |

Hiểu theo ngôn ngữ tự nhiên:

```
Gọi đến server material.playwrightvn.com,
vào API todo-app version 1,
lấy danh sách todo,
chỉ lấy todo chưa hoàn thành,
và giới hạn 10 kết quả.
```

---

## 6.9. So sánh Path Parameters và Query Parameters

Ngoài query parameters, API còn có thể dùng path parameters.

### Query Parameters

Query parameters nằm sau dấu `?`.

Ví dụ:

```
/users.php?id=10
```

Ý nghĩa:

```
Lấy user có id = 10.
```

### Path Parameters

Path parameters nằm trực tiếp trong đường dẫn.

Ví dụ:

```
/users/10
```

Ý nghĩa:

```
Lấy user có id = 10.
```

Hai cách này đều có thể dùng để truyền thông tin lên API, tùy thiết kế của hệ thống.

So sánh nhanh:

| Loại parameter | Ví dụ | Vị trí |
| --- | --- | --- |
| Query parameter | `/users.php?id=10` | Sau dấu `?` |
| Path parameter | `/users/10` | Nằm trong path |

---

## 6.10. Ví dụ hình dung URL giống như địa chỉ nhà

Có thể hình dung URL API giống như một địa chỉ nhà:

```
<https://material.playwrightvn.com/api/user-management/login.php?role=admin>
```

Tương ứng:

```
https://
=> Cách đi đến nhà, ví dụ đi bằng đường an toàn HTTPS.

material.playwrightvn.com
=> Địa chỉ ngôi nhà.

api
=> Khu vực trong nhà dành cho API.

user-management
=> Phòng quản lý user.

login.php
=> Cánh cửa/chức năng login.

?role=admin
=> Yêu cầu thêm: xử lý với role admin.
```

Nói ngắn gọn:

```
Domain = đi đến nhà nào
Path = đi vào phòng nào
Query parameters = mang theo yêu cầu gì
Method = muốn làm hành động gì
Body = gửi dữ liệu gì vào
Response = server trả lại kết quả gì
```

---

## 6.11. Ví dụ kết hợp Method + URL + Request

Ví dụ API login:

```
POST <https://material.playwrightvn.com/api/user-management/login.php>
```

Request body:

```json
{
  "username": "test_user",
  "password": "123456"
}
```

Ý nghĩa:

```
POST
=> Muốn gửi dữ liệu để thực hiện login.

Endpoint
=> /api/user-management/login.php

Body
=> Gửi username và password lên server.
```

Response mong muốn:

```json
{
  "success": true,
  "token": "abcxyz"
}
```

Tester cần kiểm tra:

```
Status Code có đúng không?
Response body có success = true không?
Có token trả về không?
Nếu username/password sai thì API trả lỗi đúng không?
```

---

## 6.12. Checklist khi đọc một Endpoint API

Khi nhìn một API URL, cần tự hỏi:

```
1. Domain là gì?
2. Path đang gọi đến chức năng nào?
3. API này dùng method nào: GET, POST, PUT, PATCH hay DELETE?
4. Có query parameter không?
5. Có cần headers không?
6. Có cần body không?
7. Response mong muốn là gì?
8. Status code mong muốn là gì?
```

Ví dụ:

```
GET <https://material.playwrightvn.com/api/todo-app/v1/todos.php?page=1&limit=10>
```

Cần hiểu:

```
Method:
GET

Endpoint:
<https://material.playwrightvn.com/api/todo-app/v1/todos.php>

Query parameters:
page = 1
limit = 10

Mục đích:
Lấy danh sách todo ở trang 1, giới hạn 10 item.

Expected:
Status Code = 200 OK
Response body trả về danh sách todo.
```

---

## 7. HTTP Method

**HTTP Method** là phương thức thao tác với API.

Các HTTP method phổ biến:

| Method | Ý nghĩa |
| --- | --- |
| GET | Lấy dữ liệu |
| POST | Tạo mới dữ liệu |
| PUT | Cập nhật toàn bộ dữ liệu |
| PATCH | Cập nhật một phần dữ liệu |
| DELETE | Xóa dữ liệu |

Ví dụ:

```
GET /todos
=> Lấy danh sách todo.

POST /todos
=> Tạo mới todo.

PUT /todos/1
=> Cập nhật todo có id = 1.

PATCH /todos/1
=> Cập nhật một phần todo có id = 1.

DELETE /todos/1
=> Xóa todo có id = 1.
```

---

## 7.1. GET

`GET` dùng để lấy dữ liệu từ server.

Ví dụ:

```
GET /todos.php
```

Ý nghĩa:

```
Lấy danh sách todo.
```

Thông thường GET không cần body.

Tester cần kiểm tra:

- Status code có đúng không.
- Danh sách dữ liệu trả về có đúng không.
- Số lượng dữ liệu có đúng không.
- Filter/search/paging có hoạt động đúng không.

---

## 7.2. POST

`POST` dùng để tạo mới dữ liệu.

Ví dụ:

```
POST /todos.php
```

Request body:

```json
{
  "title": "Learn API testing"
}
```

Ý nghĩa:

```
Tạo mới một todo có title là "Learn API testing".
```

Tester cần kiểm tra:

- Tạo mới thành công.
- Status code thường là `201 Created`.
- Response body trả đúng dữ liệu vừa tạo.
- Dữ liệu thực sự được lưu lại.
- Validate trường bắt buộc.

---

## 7.3. PUT

`PUT` dùng để cập nhật toàn bộ dữ liệu.

Ví dụ:

```
PUT /todo.php?id=1
```

Request body:

```json
{
  "title": "Updated title",
  "completed": true
}
```

Ý nghĩa:

```
Cập nhật toàn bộ todo có id = 1.
```

Tester cần kiểm tra:

- Dữ liệu được cập nhật đúng.
- Các field không gửi có bị mất không.
- API xử lý đúng id cần cập nhật.

---

## 7.4. PATCH

`PATCH` dùng để cập nhật một phần dữ liệu.

Ví dụ:

```
PATCH /todo.php?id=1
```

Request body:

```json
{
  "completed": true
}
```

Ý nghĩa:

```
Chỉ cập nhật trạng thái completed của todo có id = 1.
```

Khác với PUT, PATCH thường chỉ gửi field cần thay đổi.

Tester cần kiểm tra:

- Field cần update có thay đổi đúng không.
- Các field khác có được giữ nguyên không.
- Validate dữ liệu update có đúng không.

---

## 7.5. DELETE

`DELETE` dùng để xóa dữ liệu.

Ví dụ:

```
DELETE /todo.php?id=1
```

Ý nghĩa:

```
Xóa todo có id = 1.
```

Tester cần kiểm tra:

- Xóa thành công.
- Sau khi xóa, gọi GET lại không còn dữ liệu đó.
- Xóa id không tồn tại thì API trả lỗi đúng không.
- User không có quyền có xóa được không.

---

## 8. Request là gì?

**Request** là yêu cầu được gửi từ client lên server.

Một request thường gồm:

- Headers
- Parameters
- Body

Ví dụ request tạo todo:

```
POST <https://material.playwrightvn.com/api/todo-app/v1/todos.php>
```

Headers:

```
Content-Type: application/json
```

Body:

```json
{
  "title": "Hello"
}
```

Nghĩa là client đang yêu cầu server tạo một todo mới có title là `Hello`.

---

## 9. Headers trong Request

**Headers** là thông tin bổ sung gửi kèm request.

Headers thường dùng để truyền:

- Token xác thực.
- Kiểu dữ liệu gửi lên.
- Kiểu dữ liệu mong muốn nhận về.
- Thông tin ngôn ngữ.
- Thông tin client.

Ví dụ:

```
Authorization: Bearer token
Content-Type: application/json
Accept: application/json
```

Ý nghĩa:

- `Authorization`: dùng để xác thực người gọi API.
- `Content-Type`: cho server biết dữ liệu gửi lên có định dạng gì.
- `Accept`: cho server biết client muốn nhận dữ liệu định dạng gì.

Ví dụ lỗi bảo mật liên quan headers:

```
API yêu cầu token trong Authorization header
Nhưng không truyền token mà vẫn lấy được dữ liệu
=> Đây là bug
```

---

## 10. Parameters trong Request

**Parameters** là tham số gửi kèm request.

Parameters thường dùng để:

- Lọc dữ liệu.
- Tìm kiếm.
- Phân trang.
- Truyền id của tài nguyên cần lấy.
- Sắp xếp dữ liệu.

Ví dụ:

```
/todos.php?id=1
```

Trong đó:

```
id=1
```

là parameter.

Ý nghĩa:

```
GET /todos.php?id=1
=> Lấy todo có id = 1.
```

Ví dụ khác:

```
/users.php?page=2&limit=20&status=active
```

Ý nghĩa:

```
Lấy danh sách user:
- Trang số 2
- Mỗi trang 20 user
- Chỉ lấy user có status = active
```

---

## 11. Body trong Request

**Body** là dữ liệu gửi lên server.

Body thường dùng với các method:

- POST
- PUT
- PATCH

Ví dụ request body dạng JSON:

```json
{
  "title": "Hello"
}
```

Ý nghĩa:

```
Gửi dữ liệu title = "Hello" lên server.
```

Ví dụ:

```
POST /todos.php
Body:
{
  "title": "Learn API testing"
}
```

Kết quả mong muốn là server tạo mới một todo có title là `Learn API testing`.

Một số format body thường gặp:

| Format | Ví dụ sử dụng |
| --- | --- |
| JSON | API hiện đại, REST API |
| XML | Một số hệ thống cũ |
| form-data | Upload file, submit form |
| x-www-form-urlencoded | Form truyền thống |

---

## 12. Response là gì?

**Response** là phản hồi server trả về sau khi nhận request.

Một response thường gồm:

- Status Code
- Headers
- Body

Ví dụ response tạo todo thành công:

```
Status Code: 201 Created
```

Response body:

```json
{
  "success": true,
  "todo": {
    "id": 13,
    "title": "Hello"
  }
}
```

---

## 13. Status Code

**Status Code** là mã trạng thái cho biết kết quả xử lý request.

Một số status code phổ biến:

| Status Code | Ý nghĩa |
| --- | --- |
| 200 OK | Request thành công |
| 201 Created | Tạo mới thành công |
| 204 No Content | Thành công nhưng không trả body |
| 400 Bad Request | Request sai |
| 401 Unauthorized | Chưa xác thực |
| 403 Forbidden | Không có quyền |
| 404 Not Found | Không tìm thấy tài nguyên |
| 409 Conflict | Xung đột dữ liệu |
| 422 Unprocessable Entity | Dữ liệu không hợp lệ |
| 500 Internal Server Error | Lỗi server |

Ví dụ:

```
POST tạo todo mới thành công
=> Response status code có thể là 201 Created.
```

Ví dụ khác:

```
GET todo với id không tồn tại
=> Response status code có thể là 404 Not Found.
```

---

## 13.1. Nhóm status code

Có thể chia status code thành các nhóm:

| Nhóm | Ý nghĩa |
| --- | --- |
| 2xx | Thành công |
| 3xx | Chuyển hướng |
| 4xx | Lỗi từ phía client/request |
| 5xx | Lỗi từ phía server |

Ví dụ:

```
200, 201
=> Thành công

400, 401, 403, 404
=> Request/client có vấn đề

500
=> Server có lỗi
```

---

## 14. Headers trong Response

**Response Headers** là thông tin bổ sung server trả về.

Ví dụ:

```
Content-Type
Server
Cache-Control
```

Response headers giúp client biết:

- Dữ liệu trả về có định dạng gì.
- Có được cache response hay không.
- Một số thông tin kỹ thuật khác từ server.

Ví dụ:

```
Content-Type: application/json
```

Nghĩa là response body có định dạng JSON.

---

## 15. Body trong Response

**Response Body** là dữ liệu chính server trả về.

API thường trả dữ liệu dạng JSON.

Ví dụ:

```json
{
  "success": true,
  "todo": {
    "id": 13,
    "title": "hello"
  }
}
```

Trong API testing, tester thường kiểm tra body để đảm bảo dữ liệu trả về đúng.

Ví dụ cần verify:

- `success` có đúng là `true` không.
- `id` có được tạo không.
- `title` có đúng với dữ liệu đã gửi lên không.
- Các field bắt buộc có tồn tại không.
- Kiểu dữ liệu của từng field có đúng không.

Ví dụ:

```
Request body gửi title = "Hello"

Response body phải có:
"title": "Hello"
```

---

## 16. Cách tester nhìn một API

Khi test API, tester cần quan tâm các điểm sau:

- API dùng HTTP method gì?
- Endpoint là gì?
- Request cần headers nào?
- Request cần parameters nào?
- Request cần body gì?
- Response trả về status code gì?
- Response body có đúng dữ liệu không?
- API có yêu cầu xác thực không?
- API có đảm bảo bảo mật không?
- API có phản hồi đủ nhanh không?

Ví dụ với API tạo todo:

```
Method: POST
Endpoint: /todos.php

Request body:
{
  "title": "Hello"
}

Expected:
- Status Code = 201 Created
- Response body có success = true
- Response body có title = "Hello"
```

---

## 17. Một số testcase cơ bản khi test API

Khi test API, có thể chia testcase thành các nhóm:

---

### 17.1. Positive case

Kiểm tra request hợp lệ.

Ví dụ:

```
POST /todos.php
Body:
{
  "title": "Learn API"
}

Expected:
- Status code = 201
- success = true
- title = "Learn API"
```

---

### 17.2. Required field validation

Kiểm tra thiếu field bắt buộc.

Ví dụ:

```
POST /todos.php
Body:
{
}
```

Expected:

```
- API trả lỗi
- Status code có thể là 400 hoặc 422
- Message báo thiếu title
```

---

### 17.3. Invalid data type

Kiểm tra sai kiểu dữ liệu.

Ví dụ:

```
Field title yêu cầu string
Nhưng gửi number
```

Request body:

```json
{
  "title": 12345
}
```

Expected:

```
API trả lỗi validate dữ liệu
```

---

### 17.4. Not found

Kiểm tra tài nguyên không tồn tại.

Ví dụ:

```
GET /todo.php?id=999999
```

Expected:

```
- Status code = 404
- Message báo không tìm thấy todo
```

---

### 17.5. Unauthorized

Kiểm tra không truyền token.

Ví dụ:

```
GET /users.php
Không truyền Authorization header
```

Expected:

```
- Status code = 401 Unauthorized
- Không trả dữ liệu user
```

---

### 17.6. Forbidden

Kiểm tra user không có quyền.

Ví dụ:

```
User thường gọi API xóa user khác
```

Expected:

```
- Status code = 403 Forbidden
- Không được xóa dữ liệu
```

---

### 17.7. Delete case

Kiểm tra xóa dữ liệu.

Ví dụ:

```
DELETE /todo.php?id=1
```

Expected:

```
- Xóa thành công
- Gọi GET lại id = 1 thì không còn dữ liệu
```

---

## 18. Ví dụ API Todo

Giả sử có endpoint:

```
<https://material.playwrightvn.com/api/todo-app/v1/todos.php>
```

---

### 18.1. Lấy danh sách todo

```
GET <https://material.playwrightvn.com/api/todo-app/v1/todos.php>
```

Expected:

```
- Status code = 200 OK
- Response body trả về danh sách todo
```

---

### 18.2. Tạo todo mới

```
POST <https://material.playwrightvn.com/api/todo-app/v1/todos.php>
```

Request body:

```json
{
  "title": "Learn API testing"
}
```

Expected:

```
- Status code = 201 Created
- success = true
- title = "Learn API testing"
```

---

### 18.3. Cập nhật todo

```
PUT <https://material.playwrightvn.com/api/todo-app/v1/todo.php?id=1>
```

Request body:

```json
{
  "title": "Updated todo",
  "completed": true
}
```

Expected:

```
- Status code = 200 OK
- Todo được cập nhật đúng
```

---

### 18.4. Xóa todo

```
DELETE <https://material.playwrightvn.com/api/todo-app/v1/todo.php?id=1>
```

Expected:

```
- Status code = 200 OK hoặc 204 No Content
- Todo bị xóa
- Gọi GET lại không tìm thấy todo đó
```

---

## 19. Tóm tắt kiến thức cần nhớ

```
API = bộ quy tắc giúp phần mềm giao tiếp với nhau.

Client gửi Request qua API.
Server xử lý và trả Response.

Request gồm:
- Headers
- Parameters
- Body

Response gồm:
- Status Code
- Headers
- Body

HTTP Method phổ biến:
- GET: lấy dữ liệu
- POST: tạo mới
- PUT: cập nhật toàn bộ
- PATCH: cập nhật một phần
- DELETE: xóa

API Documentation thường dùng Swagger.

Cần test API để:
- Đảm bảo hoạt động đúng
- Phát hiện lỗi sớm
- Kiểm tra bảo mật
- Kiểm tra hiệu năng
- Tránh phụ thuộc frontend/mobile
- Dễ bảo trì khi sửa code
```

---

## 20. Ghi nhớ nhanh

| Thành phần | Ý nghĩa |
| --- | --- |
| API | Cầu nối giúp phần mềm giao tiếp với nhau |
| Endpoint | Địa chỉ API cần gọi |
| Method | Hành động muốn thực hiện |
| Request | Dữ liệu client gửi lên server |
| Response | Dữ liệu server trả về |
| Headers | Thông tin bổ sung |
| Parameters | Tham số trên URL |
| Body | Dữ liệu chính gửi lên hoặc trả về |
| Status Code | Kết quả xử lý request |
| Swagger | Tài liệu hướng dẫn dùng API |
| Domain | Địa chỉ server |
| Path | Đường dẫn tới chức năng cụ thể |
| Query parameter | Tham số truyền trên URL sau dấu `?` |

---

## 21. Ví dụ dễ hiểu

API giống như gọi món ở nhà hàng.

```
Client = khách hàng
API = nhân viên nhận order
Server = nhà bếp
Request = món khách gọi
Response = món ăn hoặc phản hồi từ bếp
Status Code = gọi món thành công hay có lỗi
```

Ví dụ:

```
Khách gọi món phở
=> Nhân viên chuyển order vào bếp
=> Bếp làm món
=> Nhân viên mang món ra cho khách
```

Tương tự API:

```
Client gửi request
=> API chuyển request tới server
=> Server xử lý
=> API trả response về cho client
```

---

## 22. Công thức đọc một API

Khi nhìn một API, có thể đọc theo công thức:

```
Method + Endpoint + Request => Response
```

Ví dụ:

```
POST <https://material.playwrightvn.com/api/user-management/login.php>
```

Request body:

```json
{
  "username": "test_user",
  "password": "123456"
}
```

Đọc là:

```
Dùng method POST
Gọi đến API login
Gửi username và password lên server
Server xử lý đăng nhập
Server trả response về cho client
```

Expected response:

```json
{
  "success": true,
  "token": "abcxyz"
}
```

Tester cần verify:

```
Status code đúng
success đúng
token có tồn tại
Sai username/password thì API trả lỗi đúng
Không lộ thông tin nhạy cảm
```

---

## 23. Checklist API Testing cơ bản

Khi test một API, có thể checklist như sau:

```
1. Endpoint có đúng không?
2. Method có đúng không?
3. Headers có đầy đủ không?
4. Query parameters có đúng không?
5. Body gửi lên có đúng format không?
6. Required field có được validate không?
7. Sai kiểu dữ liệu có báo lỗi không?
8. Status code trả về có đúng không?
9. Response body có đúng dữ liệu không?
10. Response headers có đúng không?
11. Không có token thì API xử lý thế nào?
12. Không có quyền thì API xử lý thế nào?
13. ID không tồn tại thì API xử lý thế nào?
14. API có trả dữ liệu nhạy cảm không?
15. API phản hồi có đủ nhanh không?
```

---

## 24. Kết luận

API là cầu nối giúp các phần mềm giao tiếp với nhau.

Khi học API testing, cần nắm chắc:

- API là gì.
- API giải quyết bài toán gì.
- Vì sao cần test API.
- Endpoint là gì.
- HTTP method dùng để làm gì.
- Request gồm những phần nào.
- Response gồm những phần nào.
- Cách đọc API documentation.
- Cách nhìn một API dưới góc độ tester.

Hiểu được các thành phần này sẽ giúp tester viết testcase API tốt hơn, phát hiện lỗi sớm hơn và kiểm tra hệ thống độc lập với frontend/mobile.

## 25. API với Postman

## 25.1. API là gì?

API là cơ chế giúp các hệ thống, ứng dụng hoặc dịch vụ giao tiếp với nhau.

Khi gọi API, phía client sẽ gửi một request tới server với các thông tin cần thiết. Sau khi xử lý request, server sẽ trả về response.

Luồng cơ bản:

```
Client gửi request
        ↓
API / Server xử lý
        ↓
Server trả response
```

API thường được dùng để:

- Lấy dữ liệu
- Tạo mới dữ liệu
- Cập nhật dữ liệu
- Xóa dữ liệu
- Kết nối giữa frontend và backend
- Kết nối giữa các hệ thống khác nhau

---

## 26. Gọi API là gì?

Gọi API nghĩa là gửi request tới API với các thông tin cần thiết để lấy về kết quả.

Ví dụ:

```
Gọi API lấy danh sách TODO
```

Tức là mình gửi request tới endpoint TODO, server xử lý request và trả về danh sách TODO hiện có.

Có nhiều cách gọi API:

- Command line: cURL
- Giao diện: Postman
- Automation: Playwright, RestAssured, JMeter

---

## 27. Các HTTP method thường gặp

| Method | Ý nghĩa |
| --- | --- |
| GET | Lấy dữ liệu |
| POST | Tạo mới dữ liệu |
| PUT | Cập nhật toàn bộ dữ liệu |
| PATCH | Cập nhật một phần dữ liệu |
| DELETE | Xóa dữ liệu |

Ví dụ với TODO API:

| Chức năng | Method thường dùng |
| --- | --- |
| Lấy danh sách TODO | GET |
| Tạo mới TODO | POST |
| Cập nhật một phần TODO | PATCH |
| Cập nhật toàn bộ TODO | PUT |
| Xóa TODO | DELETE |

---

## 28. Postman là gì?

Postman là công cụ hỗ trợ gọi và kiểm thử API thông qua giao diện trực quan.

Thay vì phải viết code hoặc dùng terminal, mình có thể dùng Postman để:

- Nhập URL API
- Chọn method như GET, POST, PUT, PATCH, DELETE
- Gửi request
- Xem response trả về
- Quản lý các request theo collection
- Quản lý biến môi trường
- Xem documentation
- Tạo mock server
- Theo dõi API tự động bằng monitor

---

## 29. Giao diện Postman

Giao diện Postman gồm một số khu vực chính:

```
Sidebar bên trái
Main Workspace ở giữa
Right Sidebar bên phải
```

---

## 30. Sidebar bên trái trong Postman

Sidebar bên trái dùng để quản lý các thành phần chính khi làm việc với API.

### 30.1. Collections

Collections dùng để tổ chức các API request thành từng nhóm.

Ví dụ:

```
API testing course
    └── todo-app
        ├── Get Todo
        ├── Create todo
        └── Get todos
```

Collections giúp mình quản lý request gọn hơn, đặc biệt khi project có nhiều API.

### 30.2. Environments

Environments dùng để quản lý các biến môi trường.

Ví dụ:

```
dev
staging
production
```

Có thể tạo biến như:

```
base_url = <http://localhost>...
```

Khi đó trong request có thể dùng biến thay vì nhập full URL nhiều lần.

Ví dụ:

```
{{base_url}}/api/todo-app/v1/todos.php
```

### 30.3. History

History dùng để lưu lại lịch sử các request đã gửi.

Nhờ History, mình có thể xem lại các request đã gọi trước đó.

### 30.4. Mock Servers

Mock Servers dùng để tạo server giả lập.

Khi backend chưa hoàn thiện, có thể dùng mock server để frontend hoặc tester test trước.

### 30.5. Monitors

Monitors dùng để theo dõi API tự động.

Có thể dùng monitor để kiểm tra API còn hoạt động hay không theo lịch định kỳ.

---

## 31. Main Workspace trong Postman

Main Workspace là khu vực làm việc chính của Postman.

Đây là nơi mình:

- Tạo request
- Nhập URL
- Chọn method
- Cấu hình Params
- Cấu hình Headers
- Cấu hình Body
- Bấm Send
- Xem response trả về

Ví dụ trong Main Workspace, mình có thể tạo request:

```
GET <https://material.playwrightvn.com/api/todo-app/v1/todos.php>
```

Sau đó bấm `Send` để lấy kết quả.

---

## 32. Right Sidebar trong Postman

Right Sidebar nằm bên phải giao diện Postman.

Khu vực này hỗ trợ thêm các thông tin như:

- Documentation
- Comments
- Code snippets

### 32.1. Documentation

Documentation hiển thị tài liệu liên quan đến request hoặc collection.

### 32.2. Comments

Comments dùng để comment, trao đổi hoặc ghi chú trong quá trình làm việc nhóm.

### 32.3. Code snippets

Code snippets dùng để sinh code mẫu cho request.

Ví dụ từ một request trong Postman, mình có thể lấy code mẫu dạng:

- cURL
- JavaScript
- Python
- Node.js
- Java
- C#

---

## 33. Ví dụ gọi API bằng Postman

Với Postman, mình có thể gọi API bằng cách:

1. Chọn HTTP method, ví dụ: `GET`
2. Nhập URL API
3. Bấm `Send`
4. Xem kết quả trả về ở phần response

Ví dụ API lấy danh sách TODO:

```
GET <https://material.playwrightvn.com/api/todo-app/v1/todos.php>
```

Sau khi bấm `Send`, Postman sẽ hiển thị response trả về từ server.

Response thường có dạng JSON, ví dụ:

```json
{
  "success": true,
  "todos": [
    {
      "id": 6,
      "user_id": 1,
      "title": "Task 2212025",
      "description": "Task Desc 2212025",
      "status": "in_progress"
    }
  ]
}
```

---

## 34. Ví dụ gọi API bằng cURL

Ngoài Postman, mình cũng có thể gọi API bằng command line thông qua `curl`.

Ví dụ:

```bash
curl <https://material.playwrightvn.com/api/todo-app/v1/todos.php>
```

Khi chạy lệnh này, terminal sẽ gửi request tới API và in response trả về.

---

## 35. Ví dụ gọi API bằng Playwright

Playwright không chỉ dùng để test UI, mà còn có thể dùng để gọi API.

Ví dụ:

```tsx
import { test } from '@playwright/test';

test('API test cơ bản - response text', async ({ request }) => {
    const URL = '<https://material.playwrightvn.com/api/todo-app/v1/todos.php>';

    const response = await request.get(URL);
    const responseText = await response.text();

    console.log(responseText);
});
```

Giải thích:

```tsx
const response = await request.get(URL);
```

Dòng này gửi request method `GET` tới URL API.

```tsx
const responseText = await response.text();
```

Dòng này lấy response trả về dưới dạng text.

```tsx
console.log(responseText);
```

Dòng này in response ra terminal để kiểm tra.

---

# 36. JSON trong API

## 36.1. JSON là gì?

JSON là viết tắt của:

```
JavaScript Object Notation
```

JSON là định dạng dữ liệu phổ biến nhất để trao đổi thông tin giữa client và server.

Đặc điểm của JSON:

- Dễ đọc
- Dễ viết
- Máy dễ xử lý
- Nhẹ
- Truyền tải nhanh
- Hỗ trợ hầu hết các ngôn ngữ lập trình

---

## 37. Cấu trúc cơ bản của JSON

JSON thường có dạng object gồm các cặp key-value.

Ví dụ:

```json
{
  "key1": "value1",
  "key2": "value2",
  "key3": "value3"
}
```

Trong đó:

```
key   = tên thuộc tính
value = giá trị của thuộc tính
```

---

## 38. Object trong JSON

Object trong JSON được đặt trong cặp dấu ngoặc nhọn `{}`.

Ví dụ:

```json
{
  "name": "Nguyễn Văn A",
  "age": 25,
  "email": "nguyenvana@example.com"
}
```

Lưu ý:

- Key phải đặt trong dấu ngoặc kép `""`
- Key luôn có kiểu string
- Các key không được trùng nhau
- Mỗi cặp key-value cách nhau bằng dấu phẩy `,`
- Không có dấu phẩy ở phần tử cuối cùng

Ví dụ đúng:

```json
{
  "key1": "value1",
  "key2": "value2",
  "key3": "value3"
}
```

Ví dụ sai vì có dấu phẩy ở phần tử cuối:

```json
{
  "key1": "value1",
  "key2": "value2",
  "key3": "value3",
}
```

---

## 39. Key trong JSON

Key là tên thuộc tính trong object.

Ví dụ:

```json
{
  "key1": "value1",
  "key2": "value2"
}
```

Trong ví dụ trên:

```
"key1"
"key2"
```

là các key.

Lưu ý:

- Key phải là string
- Key phải đặt trong dấu ngoặc kép
- Key không được trùng nhau trong cùng một object

---

## 40. Value trong JSON

Value là giá trị tương ứng với key.

Value trong JSON có thể thuộc nhiều kiểu dữ liệu khác nhau.

Ví dụ:

```json
{
  "key1": "value1",
  "key2": 123,
  "key3": true,
  "key4": null,
  "key5": {
    "name": "Phong"
  },
  "key6": ["guitar", "code"]
}
```

Các kiểu dữ liệu thường gặp:

| Kiểu dữ liệu | Ví dụ |
| --- | --- |
| String | `"text"` |
| Number | `123`, `3.14` |
| Boolean | `true`, `false` |
| Null | `null` |
| Object | `{}` |
| Array | `[]` |

---

## 41. Ví dụ JSON đầy đủ

```json
{
  "hoTen": "Nguyễn Văn A",
  "tuoi": 25,
  "email": "nguyenvana@example.com",
  "daKetHon": false,
  "diaChi": {
    "duong": "123 Lê Lợi",
    "quocGia": "Việt Nam"
  },
  "soThich": [
    "đọc sách",
    "âm nhạc"
  ],
  "diemThi": [8.5, 9.0, 7.5]
}
```

Giải thích:

| Trường | Kiểu dữ liệu | Ý nghĩa |
| --- | --- | --- |
| `hoTen` | String | Họ tên |
| `tuoi` | Number | Tuổi |
| `email` | String | Email |
| `daKetHon` | Boolean | Trạng thái đã kết hôn |
| `diaChi` | Object | Object lồng bên trong object |
| `soThich` | Array | Danh sách sở thích |
| `diemThi` | Array | Danh sách điểm thi |

---

# 42. Thực hành API TODO

## 42.1. Swagger API TODO

Bài thực hành sử dụng API TODO tại:

```
<https://material.playwrightvn.com/api/todo-app/swagger.html>
```

Các thao tác cần thực hành:

- Lấy danh sách TODO
- Tạo mới TODO
- Cập nhật TODO
- Xóa TODO

---

## 43. Lấy danh sách TODO

Mục tiêu:

```
Lấy danh sách TODO hiện có từ server
```

Method thường dùng:

```
GET
```

Ví dụ endpoint:

```
GET <https://material.playwrightvn.com/api/todo-app/v1/todos.php>
```

Kết quả mong muốn:

- API trả về status thành công
- Response có danh sách TODO
- Response có dữ liệu dạng JSON

---

## 44. Tạo mới TODO

Mục tiêu:

```
Tạo một TODO mới
```

Method thường dùng:

```
POST
```

Dữ liệu gửi lên thường nằm trong body request.

Ví dụ body:

```json
{
  "title": "Task mới",
  "description": "Nội dung task mới",
  "status": "in_progress"
}
```

Kết quả mong muốn:

- API tạo mới TODO thành công
- Response trả về thông tin TODO vừa tạo
- TODO mới xuất hiện trong danh sách khi gọi API lấy danh sách

---

## 45. Cập nhật TODO

Có 2 dạng cập nhật:

```
Cập nhật một phần
Cập nhật toàn bộ
```

### 45.1. Cập nhật một phần TODO

Cập nhật một phần nghĩa là chỉ thay đổi một hoặc một vài field của TODO.

Yêu cầu bài học:

```
description = lớp học hiện tại
```

Ví dụ lớp học hiện tại là `K19`, body có thể là:

```json
{
  "description": "K19"
}
```

Mục tiêu kiểm tra:

- API cập nhật thành công
- TODO sau khi cập nhật có `description` mới
- Các thông tin khác không bị thay đổi ngoài ý muốn

### 45.2. Cập nhật toàn bộ TODO

Cập nhật toàn bộ nghĩa là gửi lên đầy đủ thông tin mới của TODO.

Yêu cầu bài học:

```
description = new + lớp học hiện tại
title = new + tên bạn
```

Ví dụ:

```json
{
  "title": "new Nguyen Thi Hai Yen",
  "description": "new K19"
}
```

Mục tiêu kiểm tra:

- API cập nhật thành công
- TODO sau khi cập nhật có `title` mới
- TODO sau khi cập nhật có `description` mới

---

## 46. Xóa TODO

Mục tiêu:

```
Xóa một TODO đã tạo
```

Method thường dùng:

```
DELETE
```

Thông thường khi xóa, cần biết `id` của TODO cần xóa.

Flow kiểm thử:

```
1. Tạo mới TODO
2. Lưu lại id của TODO vừa tạo
3. Gọi API xóa TODO theo id
4. Gọi lại API lấy danh sách
5. Kiểm tra TODO đã xóa không còn trong danh sách
```

Kết quả mong muốn:

- API xóa TODO thành công
- TODO đã xóa không còn xuất hiện trong danh sách TODO

---

# 47. Tổng kết kiến thức cần nhớ

## 47.1. API

API giúp client và server giao tiếp với nhau.

```
Client gửi request
Server xử lý request
Server trả response
```

---

## 47.2. Gọi API

Gọi API là gửi request tới endpoint để nhận kết quả.

Có thể gọi API bằng:

- cURL
- Postman
- Playwright
- RestAssured
- JMeter

---

## 47.3. Postman

Postman là công cụ dùng để gọi và kiểm thử API qua giao diện.

Các khu vực chính trong Postman:

- Sidebar bên trái
- Main Workspace ở giữa
- Right Sidebar bên phải

---

## 47.4. JSON

JSON là định dạng dữ liệu phổ biến dùng trong API.

JSON gồm các cặp key-value.

Ví dụ:

```json
{
  "key": "value"
}
```

Cần nhớ:

- Object nằm trong `{}`
- Array nằm trong `[]`
- Key phải đặt trong dấu ngoặc kép
- Key không được trùng nhau
- Không có dấu phẩy ở phần tử cuối cùng
- Value có thể là string, number, boolean, null, object hoặc array

---

## 47.5. HTTP methods

| Method | Ý nghĩa |
| --- | --- |
| GET | Lấy dữ liệu |
| POST | Tạo mới dữ liệu |
| PUT | Cập nhật toàn bộ dữ liệu |
| PATCH | Cập nhật một phần dữ liệu |
| DELETE | Xóa dữ liệu |

---

## 48. Bài thực hành TODO

Các thao tác chính:

```
GET    - Lấy danh sách TODO
POST   - Tạo mới TODO
PATCH  - Cập nhật một phần TODO
PUT    - Cập nhật toàn bộ TODO
DELETE - Xóa TODO
```

---

## 49. Ghi nhớ nhanh

```
API = cách các hệ thống giao tiếp với nhau.

Request = thông tin client gửi lên server.

Response = kết quả server trả về.

Postman = công cụ gọi API bằng giao diện.

cURL = công cụ gọi API bằng command line.

Playwright = có thể dùng để gọi API trong automation test.

JSON = định dạng dữ liệu phổ biến trong API.

GET = lấy dữ liệu.
POST = tạo mới dữ liệu.
PATCH = cập nhật một phần.
PUT = cập nhật toàn bộ.
DELETE = xóa dữ liệu.
```

## 50.1. Playwright API Testing là gì?

Playwright không chỉ dùng để test giao diện UI trên trình duyệt, mà còn có thể dùng để gọi và kiểm thử API.

Khi test API bằng Playwright, mình không cần thao tác qua browser như click, fill, select. Thay vào đó, mình dùng `request fixture` để gửi request trực tiếp tới API.

Ví dụ:

```tsx
test('API test cơ bản', async ({ request }) => {
    // code gọi API ở đây
});
```

Trong đó:

```
request = fixture của Playwright dùng để gọi API
```

---

## 51. Request fixture trong Playwright

Trong Playwright API Testing, mình dùng `request` để thực hiện các thao tác gọi API trực tiếp trong code.

Ví dụ:

```tsx
import { test } from '@playwright/test';

test('API test cơ bản - response text', async ({ request }) => {
    const URL = '<https://material.playwrightvn.com/api/todo-app/v1/todos.php>';

    const response = await request.get(URL);

    const responseText = await response.text();

    console.log(responseText);
});
```

Giải thích:

```tsx
async ({ request }) => {
```

Dòng này lấy `request` fixture từ Playwright.

```tsx
const response = await request.get(URL);
```

Dòng này gọi API bằng method `GET`.

```tsx
const responseText = await response.text();
```

Dòng này lấy response trả về ở dạng text.

```tsx
console.log(responseText);
```

Dòng này in response ra terminal để kiểm tra.

---

## 52. Vì sao dùng request fixture?

Dùng `request fixture` giúp mình gọi API trực tiếp trong code mà không cần thao tác qua trình duyệt.

Lợi ích:

- Không cần mở UI
- Không cần click button
- Không cần nhập form
- Gọi API nhanh hơn test UI
- Dễ kiểm tra status code
- Dễ kiểm tra dữ liệu response
- Phù hợp để test backend hoặc test API độc lập

Ví dụ:

```
Thay vì mở browser để kiểm tra danh sách TODO,
mình có thể gọi thẳng API GET TODO và verify response.
```

---

## 53. Cú pháp gọi API GET bằng Playwright

Cú pháp cơ bản:

```tsx
request.get('link');
```

Ví dụ:

```tsx
const url = '<https://material.playwrightvn.com/api/todo-app/v1/todos.php>';

const response = await request.get(url);
```

Ý nghĩa:

```
Gửi request GET tới URL
Lấy kết quả trả về
Gán kết quả vào biến response
```

---

## 54. Response trong Playwright API Testing

Sau khi gọi API, Playwright trả về object `response`.

Ví dụ:

```tsx
const response = await request.get(url);
```

Từ `response`, mình có thể lấy dữ liệu theo nhiều dạng khác nhau.

Hai dạng thường dùng:

```tsx
const responseText = await response.text();
const responseJSON = await response.json();
```

Trong đó:

```
response.text() = lấy response ở dạng string
response.json() = lấy response ở dạng object
```

Thông thường, khi cần verify dữ liệu trong response, mình hay dùng:

```tsx
await response.json()
```

vì object dễ kiểm tra field hơn string.

---

## 55. Lấy response dạng text

Ví dụ:

```tsx
const responseText = await response.text();

console.log(responseText);
```

`response.text()` dùng để lấy toàn bộ response dưới dạng chuỗi.

Dạng này phù hợp khi:

- Muốn in response ra terminal
- Muốn xem nhanh API trả về gì
- Chưa cần kiểm tra chi tiết từng field

Ví dụ response text có thể là:

```json
{
  "success": true,
  "todos": [
    {
      "id": 1,
      "title": "Task 1"
    }
  ]
}
```

Nhưng khi dùng `response.text()`, dữ liệu này được hiểu là string.

---

## 56. Lấy response dạng JSON

Ví dụ:

```tsx
const responseJSON = await response.json();
```

`response.json()` dùng để parse response JSON thành object trong TypeScript/JavaScript.

Dạng này phù hợp khi cần kiểm tra dữ liệu cụ thể.

Ví dụ response trả về:

```json
{
  "success": true,
  "todos": [
    {
      "id": 1,
      "title": "Task 1"
    }
  ]
}
```

Sau khi dùng:

```tsx
const responseJSON = await response.json();
```

Mình có thể kiểm tra:

```tsx
responseJSON.success
responseJSON.todos
responseJSON.todos.length
responseJSON.todos[0].title
```

---

## 57. Kiểm tra status code của API

Khi gọi API, một trong những điều quan trọng nhất cần kiểm tra là status code.

Ví dụ:

```tsx
const response = await request.get(url);

expect(response.status()).toBe(200);
```

Ý nghĩa:

```
Gọi API thành công thì status code phải là 200
```

Một số status code thường gặp:

| Status code | Ý nghĩa |
| --- | --- |
| 200 | Request thành công |
| 201 | Tạo mới thành công |
| 400 | Request sai |
| 401 | Chưa đăng nhập hoặc thiếu token |
| 403 | Không có quyền |
| 404 | Không tìm thấy API hoặc dữ liệu |
| 500 | Lỗi server |

---

## 58. Kiểm tra số lượng phần tử trong response

Ví dụ API trả về danh sách TODO.

Nếu response có dạng:

```json
{
  "success": true,
  "todos": [
    {},
    {},
    {}
  ]
}
```

Mình có thể kiểm tra số lượng TODO bằng:

```tsx
const responseJSON = await response.json();

expect(responseJSON.todos.length).toBe(7);
```

Ý nghĩa:

```
Lấy response dạng JSON
Truy cập vào mảng todos
Kiểm tra mảng todos có đúng 7 phần tử
```

---

## 59. Ví dụ kiểm tra API GET TODO

Ví dụ kiểm tra:

```
Status code trả về 200
Response có 7 phần tử
```

Code mẫu:

```tsx
import { test, expect } from '@playwright/test';

test('API Get TODO - verify status and length', async ({ request }) => {
    const url = '<https://material.playwrightvn.com/api/todo-app/v1/todos.php>';

    const response = await request.get(url);

    expect(response.status()).toBe(200);

    const responseJSON = await response.json();

    expect(responseJSON.todos.length).toBe(7);
});
```

Giải thích:

```tsx
expect(response.status()).toBe(200);
```

Kiểm tra API gọi thành công.

```tsx
expect(responseJSON.todos.length).toBe(7);
```

Kiểm tra danh sách TODO trả về có đúng 7 phần tử.

---

# 60. Làm việc với các HTTP methods trong API

## 60.1. API methods là gì?

API methods là các phương thức HTTP dùng để xác định hành động muốn thực hiện với dữ liệu.

Các method phổ biến:

| Method | Ý nghĩa |
| --- | --- |
| GET | Lấy dữ liệu |
| POST | Tạo mới dữ liệu |
| PUT | Cập nhật toàn bộ dữ liệu |
| PATCH | Cập nhật một phần dữ liệu |
| DELETE | Xóa dữ liệu |

---

## 61. GET method

`GET` dùng để lấy dữ liệu từ server.

Ví dụ:

```tsx
const response = await request.get(url);
```

Ứng dụng:

```
Lấy danh sách TODO
Lấy thông tin chi tiết một user
Lấy danh sách user
```

GET thường không cần body request.

---

## 62. POST method

`POST` dùng để tạo mới dữ liệu.

Ví dụ:

```tsx
const response = await request.post(url, {
    data: {
        title: 'Task mới',
        description: 'Nội dung task mới',
        status: 'in_progress'
    }
});
```

Ứng dụng:

```
Tạo mới TODO
Tạo mới user
Login
Gửi form
```

POST thường có body request.

---

## 63. PUT method

`PUT` dùng để cập nhật toàn bộ dữ liệu.

Ví dụ:

```tsx
const response = await request.put(url, {
    data: {
        title: 'new Nguyen Thi Hai Yen',
        description: 'new K19',
        status: 'done'
    }
});
```

Ý nghĩa:

```
Gửi lên toàn bộ thông tin mới của object
Server cập nhật lại object theo dữ liệu mới
```

---

## 64. PATCH method

`PATCH` dùng để cập nhật một phần dữ liệu.

Ví dụ:

```tsx
const response = await request.patch(url, {
    data: {
        description: 'K19'
    }
});
```

Ý nghĩa:

```
Chỉ cập nhật field description
Các field khác giữ nguyên
```

---

## 65. DELETE method

`DELETE` dùng để xóa dữ liệu.

Ví dụ:

```tsx
const response = await request.delete(url);
```

Ứng dụng:

```
Xóa TODO
Xóa user
Xóa bản ghi không còn cần thiết
```

Khi xóa, thường cần truyền `id` của object cần xóa.

---

# 66. API Authentication

## 66.1. Authentication trong API là gì?

Authentication là quá trình xác thực người dùng trước khi cho phép truy cập API.

Một số API yêu cầu người dùng phải đăng nhập trước. Sau khi đăng nhập thành công, server sẽ trả về `token`.

Token này được dùng để gọi các API phía sau.

---

## 67. Luồng authentication trong API

Đối với các luồng cần authentication, thường có 2 bước:

```
Bước 1: Đăng nhập với username và password
        API trả về token

Bước 2: Sử dụng token trong header
        để gọi các API phía sau
```

Ví dụ:

```
Gọi API /login
→ trả về token abc123...xyz

Gọi API update user
→ đính kèm token abc123...xyz ở header
```

Nếu không có token trong header, API có thể trả về lỗi.

---

## 68. Token là gì?

Token là chuỗi ký tự đại diện cho phiên đăng nhập hoặc quyền truy cập của user.

Ví dụ:

```
abc123...xyz
```

Token thường được gửi trong request header.

Ví dụ:

```tsx
headers: {
    Authorization: `Bearer ${token}`
}
```

Ý nghĩa:

```
Tôi đang gửi request với token này.
Server hãy kiểm tra token trước khi cho phép truy cập dữ liệu.
```

---

## 69. Vì sao cần gửi token trong header?

Với các API cần đăng nhập, server cần biết request hiện tại đến từ user nào và user đó có quyền hay không.

Nếu request không có token, server không xác định được người dùng.

Khi đó API có thể trả về lỗi:

```
401 Unauthorized
```

---

## 70. Status 401 là gì?

Status `401` nghĩa là request chưa được xác thực.

Một số nguyên nhân thường gặp:

- Chưa login
- Không gửi token
- Token sai
- Token hết hạn
- Header Authorization sai format

Ví dụ:

```tsx
expect(response.status()).toBe(401);
```

Ý nghĩa:

```
Kiểm tra API trả về lỗi 401 khi gọi API mà không có token
```

---

# 71. Thực hành API User Management

## 71.1. Swagger API User Management

Bài thực hành sử dụng Swagger:

```
<https://material.playwrightvn.com/api/user-management/swagger.html>
```

Các yêu cầu thực hành:

```
1. API Get users → verify gặp lỗi 401
2. API login với admin user → verify login thành công
3. API Get users với token ở bước trên → verify get list user thành công
```

---

## 72. Test API Get users không có token

Mục tiêu:

```
Gọi API Get users khi chưa login hoặc không gửi token
Verify API trả về lỗi 401
```

Code mẫu:

```tsx
import { test, expect } from '@playwright/test';

test('Get users without token should return 401', async ({ request }) => {
    const url = '<https://material.playwrightvn.com/api/user-management/v1/users>';

    const response = await request.get(url);

    expect(response.status()).toBe(401);
});
```

Ý nghĩa:

```
Gọi API danh sách user mà không gửi token.
Vì API cần authentication nên phải trả về 401.
```

---

## 73. Test API login với admin user

Mục tiêu:

```
Gọi API login với admin user
Verify login thành công
Lấy token từ response
```

Code mẫu tham khảo:

```tsx
import { test, expect } from '@playwright/test';

test('Login with admin user should return token', async ({ request }) => {
    const loginUrl = '<https://material.playwrightvn.com/api/user-management/v1/login>';

    const response = await request.post(loginUrl, {
        data: {
            username: 'admin',
            password: 'admin'
        }
    });

    expect(response.status()).toBe(200);

    const responseJSON = await response.json();

    expect(responseJSON.token).toBeTruthy();
});
```

Giải thích:

```tsx
const response = await request.post(loginUrl, {
    data: {
        username: 'admin',
        password: 'admin'
    }
});
```

Dòng này gửi request login bằng method `POST`.

```tsx
expect(response.status()).toBe(200);
```

Kiểm tra login thành công.

```tsx
expect(responseJSON.token).toBeTruthy();
```

Kiểm tra response có trả về token.

---

## 74. Test API Get users với token

Mục tiêu:

```
Login trước để lấy token
Sau đó dùng token gọi API Get users
Verify lấy danh sách user thành công
```

Code mẫu tham khảo:

```tsx
import { test, expect } from '@playwright/test';

test('Get users with token should return user list', async ({ request }) => {
    const loginUrl = '<https://material.playwrightvn.com/api/user-management/v1/login>';
    const usersUrl = '<https://material.playwrightvn.com/api/user-management/v1/users>';

    const loginResponse = await request.post(loginUrl, {
        data: {
            username: 'admin',
            password: 'admin'
        }
    });

    expect(loginResponse.status()).toBe(200);

    const loginResponseJSON = await loginResponse.json();

    const token = loginResponseJSON.token;

    expect(token).toBeTruthy();

    const usersResponse = await request.get(usersUrl, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    expect(usersResponse.status()).toBe(200);

    const usersResponseJSON = await usersResponse.json();

    expect(usersResponseJSON.users.length).toBeGreaterThan(0);
});
```

Giải thích:

```tsx
const token = loginResponseJSON.token;
```

Lấy token từ response login.

```tsx
headers: {
    Authorization: `Bearer ${token}`
}
```

Gửi token trong header khi gọi API Get users.

```tsx
expect(usersResponse.status()).toBe(200);
```

Kiểm tra Get users thành công.

```tsx
expect(usersResponseJSON.users.length).toBeGreaterThan(0);
```

Kiểm tra danh sách user có dữ liệu.

---

## 75. Tổng kết luồng authentication API

Luồng authentication thường gồm:

```
1. Gọi API không có token
   → server trả 401

2. Gọi API login bằng username/password
   → server trả token

3. Gọi API cần quyền truy cập kèm token trong header
   → server trả dữ liệu thành công
```

Ghi nhớ:

```
Không có token → thường bị 401
Có token hợp lệ → gọi API thành công
Token thường được gửi trong header Authorization
```

---

# 76. Ghi nhớ nhanh phần Playwright API Testing

```
Playwright có thể test API bằng request fixture.

request.get(url)
= gọi API method GET.

request.post(url, { data })
= gọi API method POST.

response.status()
= lấy status code.

response.text()
= lấy response dạng string.

response.json()
= lấy response dạng object.

expect(response.status()).toBe(200)
= kiểm tra API thành công.

expect(response.status()).toBe(401)
= kiểm tra API bị lỗi unauthorized.

Token dùng để xác thực request.

Với API cần authentication:
- login trước
- lấy token
- gửi token trong header
- gọi API phía sau
```

## 77.1. Header trong API request là gì?

Header là phần thông tin bổ sung được gửi kèm theo API request.

Nếu ví request là một lá thư gửi tới server, thì header giống như phần thông tin ở ngoài phong bì, giúp server biết thêm request này là loại gì, ai gửi, gửi dữ liệu kiểu gì, có quyền truy cập hay không.

Ví dụ một API request có thể gồm:

```
URL
Method
Headers
Body
```

Trong đó:

```
URL     = địa chỉ API cần gọi
Method  = hành động muốn thực hiện: GET, POST, PUT, PATCH, DELETE
Headers = thông tin bổ sung gửi kèm request
Body    = dữ liệu gửi lên server, thường dùng với POST, PUT, PATCH
```

Ví dụ header thường gặp:

```json
{
  "Authorization": "Bearer abc123...xyz",
  "Content-Type": "application/json",
  "Accept": "application/json"
}
```

---

## 78. Header dùng để làm gì?

Header có nhiều mục đích khác nhau.

Các mục đích thường gặp:

```
1. Gửi token để xác thực người dùng
2. Báo cho server biết kiểu dữ liệu client gửi lên
3. Báo cho server biết kiểu dữ liệu client muốn nhận về
4. Gửi thông tin custom phục vụ logging, tracking hoặc phân quyền
```

Ví dụ:

| Header | Ý nghĩa |
| --- | --- |
| `Authorization` | Gửi token hoặc thông tin xác thực |
| `Content-Type` | Cho server biết body request đang gửi lên thuộc định dạng nào |
| `Accept` | Cho server biết client muốn nhận response dạng nào |
| `Cookie` | Gửi cookie kèm request |
| `User-Agent` | Cho biết request đến từ client/tool nào |
| `X-Request-ID` | Mã tracking request, thường dùng để trace log |

---

## 79. Header `Authorization`

`Authorization` là header rất hay dùng khi API cần đăng nhập hoặc cần quyền truy cập.

Ví dụ:

```tsx
headers: {
    Authorization: `Bearer ${token}`
}
```

Ý nghĩa:

```
Tôi đang gửi request kèm token này.
Server hãy kiểm tra token để xác định tôi là ai và có quyền gọi API này không.
```

Trong đó:

```
Authorization = tên header
Bearer        = kiểu xác thực dùng token
token         = chuỗi token nhận được sau khi login thành công
```

Ví dụ token là:

```
abc123...xyz
```

Thì header thực tế gửi đi sẽ là:

```json
{
  "Authorization": "Bearer abc123...xyz"
}
```

Lưu ý quan trọng:

```
Giữa Bearer và token phải có dấu cách.
```

Đúng:

```tsx
Authorization: `Bearer ${token}`
```

Sai:

```tsx
Authorization: `Bearer${token}`
```

---

## 80. Vì sao cần dùng token trong header?

Với các API cần authentication, server không cho phép gọi tự do.

Luồng thường gặp là:

```
Bước 1: Gọi API login với username/password
        ↓
Server trả về token

Bước 2: Gọi API cần quyền truy cập
        ↓
Gửi token trong header Authorization

Bước 3: Server kiểm tra token
        ↓
Nếu token hợp lệ: trả dữ liệu
Nếu token thiếu/sai/hết hạn: trả lỗi
```

Ví dụ trong bài học:

```
Gọi API login
→ nhận token abc123...xyz

Gọi API get users
→ gửi token abc123...xyz trong header Authorization
```

Nếu không gửi token, API có thể trả về:

```
401 Unauthorized
```

---

# 81. Luồng authentication trong API testing

## 81.1. Authentication là gì?

Authentication là quá trình xác thực người dùng.

Nói dễ hiểu:

```
Authentication = kiểm tra xem bạn là ai
```

Ví dụ khi login bằng username/password, server kiểm tra tài khoản có đúng không. Nếu đúng, server trả về token.

Token đó được dùng cho các API phía sau.

---

## 82. Luồng authentication gồm mấy bước?

Đối với API cần authentication, thường có 2 bước chính:

```
1. Đăng nhập với username/password
   → API trả về token

2. Dùng token trong header
   → Gọi các API cần quyền truy cập
```

Ví dụ:

```
Login API
    ↓
Response trả về token
    ↓
Get users API
    ↓
Gửi token trong Authorization header
    ↓
Response trả về danh sách users
```

---

## 83. Ví dụ tổng quát về login và dùng token

Ví dụ trong Playwright API Testing:

```tsx
import { test, expect } from '@playwright/test';

test('Login and get users with token', async ({ request }) => {
    const baseURL = '<https://material.playwrightvn.com/api/user-management/v1>';

    const loginResponse = await request.post(`${baseURL}/login.php`, {
        data: {
            username: 'admin',
            password: 'admin',
        },
    });

    expect(loginResponse.status()).toBe(200);

    const loginResponseJSON = await loginResponse.json();

    const token = loginResponseJSON.data.token;

    const usersResponse = await request.get(`${baseURL}/users.php`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    expect(usersResponse.status()).toBe(200);

    const usersResponseJSON = await usersResponse.json();

    console.log(usersResponseJSON);
});
```

Trong đoạn trên:

```tsx
const loginResponse = await request.post(`${baseURL}/login.php`, {
    data: {
        username: 'admin',
        password: 'admin',
    },
});
```

Là bước gọi API login.

```tsx
const loginResponseJSON = await loginResponse.json();
```

Là bước chuyển response login từ JSON text thành object để đọc được field bên trong.

```tsx
const token = loginResponseJSON.data.token;
```

Là bước lấy token từ response login.

```tsx
headers: {
    Authorization: `Bearer ${token}`,
}
```

Là bước gửi token vào header khi gọi API Get users.

---

# 84. Cú pháp truyền headers trong Playwright API request

## 84.1. Truyền header cho một request cụ thể

Cú pháp:

```tsx
const response = await request.get(url, {
    headers: {
        HeaderName: 'Header value',
    },
});
```

Ví dụ:

```tsx
const response = await request.get(`${baseURL}/users.php`, {
    headers: {
        Authorization: `Bearer ${token}`,
    },
});
```

Ý nghĩa:

```
Chỉ request này được gửi kèm header Authorization.
Các request khác không tự động có header này.
```

---

## 84.2. Truyền nhiều header cùng lúc

Có thể gửi nhiều header trong cùng một request:

```tsx
const response = await request.post(`${baseURL}/todos.php`, {
    headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
    data: {
        title: 'Task mới',
        description: 'Nội dung task mới',
    },
});
```

Trong đó:

```
Authorization = gửi token
Accept = mong muốn response trả về JSON
Content-Type = body request gửi lên là JSON
```

Lưu ý:

```
Tên header có dấu gạch ngang như Content-Type phải đặt trong dấu nháy.
```

Đúng:

```tsx
'Content-Type': 'application/json'
```

Sai:

```tsx
Content-Type: 'application/json'
```

Vì TypeScript sẽ hiểu dấu `-` là phép trừ.

---

## 84.3. Dùng headers với GET request

GET thường dùng để lấy dữ liệu.

Ví dụ GET users với token:

```tsx
const usersResponse = await request.get(`${baseURL}/users.php`, {
    headers: {
        Authorization: `Bearer ${token}`,
    },
});
```

GET thường không cần body, nhưng có thể cần header nếu API yêu cầu authentication.

---

## 84.4. Dùng headers với POST request

POST thường dùng để tạo mới dữ liệu hoặc login.

Ví dụ login:

```tsx
const loginResponse = await request.post(`${baseURL}/login.php`, {
    data: {
        username: 'admin',
        password: 'admin',
    },
});
```

Ví dụ tạo user có token:

```tsx
const createUserResponse = await request.post(`${baseURL}/users.php`, {
    headers: {
        Authorization: `Bearer ${token}`,
    },
    data: {
        name: 'Nguyen Thi Hai Yen',
        email: 'yen.nguyen@example.com',
    },
});
```

---

## 84.5. Dùng headers với PUT request

PUT thường dùng để cập nhật toàn bộ dữ liệu.

Ví dụ:

```tsx
const updateResponse = await request.put(`${baseURL}/users/1.php`, {
    headers: {
        Authorization: `Bearer ${token}`,
    },
    data: {
        name: 'new Nguyen Thi Hai Yen',
        email: 'new-yen.nguyen@example.com',
    },
});
```

Ý nghĩa:

```
Cập nhật toàn bộ thông tin user id = 1.
Request này cần token nên phải gửi Authorization header.
```

---

## 84.6. Dùng headers với PATCH request

PATCH thường dùng để cập nhật một phần dữ liệu.

Ví dụ:

```tsx
const patchResponse = await request.patch(`${baseURL}/users/1.php`, {
    headers: {
        Authorization: `Bearer ${token}`,
    },
    data: {
        email: 'updated-yen.nguyen@example.com',
    },
});
```

Ý nghĩa:

```
Chỉ cập nhật email của user id = 1.
Các field khác giữ nguyên.
```

---

## 84.7. Dùng headers với DELETE request

DELETE dùng để xóa dữ liệu.

Ví dụ:

```tsx
const deleteResponse = await request.delete(`${baseURL}/users/1.php`, {
    headers: {
        Authorization: `Bearer ${token}`,
    },
});
```

Ý nghĩa:

```
Xóa user id = 1.
Request này cần token nên phải gửi Authorization header.
```

---

# 85. Phân biệt `data` và `headers`

Trong Playwright API Testing, `headers` và `data` nằm cùng cấp trong options.

Ví dụ đúng:

```tsx
const response = await request.post(url, {
    headers: {
        Authorization: `Bearer ${token}`,
    },
    data: {
        title: 'Task mới',
        description: 'Nội dung task mới',
    },
});
```

Trong đó:

```
headers = thông tin bổ sung gửi kèm request
data    = body request gửi lên server
```

Ví dụ sai:

```tsx
const response = await request.post(url, {
    data: {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        title: 'Task mới',
    },
});
```

Sai vì lúc này `headers` bị đặt bên trong body data, server sẽ không hiểu đó là request header.

---

# 86. `Content-Type` trong API request

## 86.1. `Content-Type` là gì?

`Content-Type` cho server biết body request đang gửi lên thuộc định dạng nào.

Ví dụ:

```tsx
headers: {
    'Content-Type': 'application/json',
}
```

Nghĩa là:

```
Body request đang gửi lên là JSON.
```

Khi dùng Playwright và truyền `data` là object, Playwright có thể tự serialize object thành JSON và tự set `content-type` là `application/json` nếu mình không set thủ công.

Ví dụ:

```tsx
await request.post(url, {
    data: {
        title: 'Task mới',
        description: 'Nội dung task mới',
    },
});
```

Trong đa số case cơ bản, mình không cần tự thêm:

```tsx
'Content-Type': 'application/json'
```

Nhưng nếu API yêu cầu rõ trong Swagger hoặc tài liệu, mình vẫn có thể thêm thủ công.

---

## 87. `Accept` trong API request

`Accept` cho server biết client mong muốn nhận response dạng nào.

Ví dụ:

```tsx
headers: {
    Accept: 'application/json',
}
```

Nghĩa là:

```
Client mong muốn server trả response dạng JSON.
```

Trong test API thông thường, nếu API mặc định trả JSON thì không nhất thiết phải thêm `Accept`.

Nhưng với các API có nhiều kiểu response, thêm `Accept` giúp request rõ ràng hơn.

---

# 88. `response.json()` và token

## 88.1. Vì sao phải dùng `response.json()`?

Sau khi gọi API login:

```tsx
const loginResponse = await request.post(`${baseURL}/login.php`, {
    data: {
        username: 'admin',
        password: 'admin',
    },
});
```

Response trả về là một object response của Playwright, chưa phải object data thật.

Muốn đọc token bên trong response body, mình cần dùng:

```tsx
const loginResponseJSON = await loginResponse.json();
```

Sau đó mới lấy token:

```tsx
const token = loginResponseJSON.data.token;
```

Nếu không gọi `json()`, mình không lấy được token trực tiếp từ response.

---

## 88.2. Khác nhau giữa `response.text()` và `response.json()`

| Cách lấy response | Kết quả nhận được | Khi nào dùng |
| --- | --- | --- |
| `response.text()` | String | Khi muốn in ra xem response thô |
| `response.json()` | Object | Khi muốn verify field trong response |

Ví dụ dùng text:

```tsx
const responseText = await response.text();

console.log(responseText);
```

Ví dụ dùng json:

```tsx
const responseJSON = await response.json();

expect(responseJSON.data.token).toBeTruthy();
```

Khi test API, thường dùng `response.json()` nhiều hơn vì dễ verify từng field.

---

# 89. Verify API response khi có header

## 89.1. Verify status code

Ví dụ:

```tsx
expect(usersResponse.status()).toBe(200);
```

Ý nghĩa:

```
API Get users gọi thành công.
```

Nếu không gửi token:

```tsx
expect(usersResponse.status()).toBe(401);
```

Ý nghĩa:

```
API trả lỗi Unauthorized như mong đợi.
```

---

## 89.2. Verify token tồn tại

Sau khi login:

```tsx
const loginResponseJSON = await loginResponse.json();

expect(loginResponseJSON.data.token).toBeTruthy();
```

Ý nghĩa:

```
Token phải tồn tại và không được rỗng.
```

`toBeTruthy()` nghĩa là giá trị phải có thật, không phải `null`, `undefined`, chuỗi rỗng hoặc false.

---

## 89.3. Verify danh sách users

Sau khi gọi Get users với token:

```tsx
const usersResponseJSON = await usersResponse.json();

expect(usersResponseJSON.data.length).toBeGreaterThan(0);
```

Ý nghĩa:

```
Danh sách users phải có ít nhất 1 user.
```

Tùy response thực tế, field có thể là:

```tsx
usersResponseJSON.data
```

hoặc:

```tsx
usersResponseJSON.users
```

Cần xem response thực tế trong terminal hoặc Swagger để chọn đúng field.

---

# 90. Bài thực hành User Management API

## 90.1. Swagger User Management API

Bài thực hành sử dụng Swagger:

```
<https://material.playwrightvn.com/api/user-management/swagger.html>
```

Yêu cầu:

```
1. API Get users
   → verify gặp lỗi 401

2. API login với admin user
   → verify login thành công

3. API Get users với token ở bước trên
   → verify get list user thành công
```

---

## 91. Test case 1: Get users không có token

Mục tiêu:

```
Kiểm tra API Get users cần authentication.
Nếu gọi API này mà không truyền token thì phải trả về 401.
```

Code mẫu:

```tsx
import { test, expect } from '@playwright/test';

test('Get users without token should return 401', async ({ request }) => {
    const baseURL = '<https://material.playwrightvn.com/api/user-management/v1>';

    const response = await request.get(`${baseURL}/users.php`);

    expect(response.status()).toBe(401);

    const responseJSON = await response.json();

    console.log(responseJSON);
});
```

Ý nghĩa:

```
Gọi users API nhưng không truyền Authorization header.
Vì thiếu token nên API trả về 401.
```

---

## 92. Test case 2: Login với admin user

Mục tiêu:

```
Kiểm tra login thành công và response trả về token.
```

Code mẫu:

```tsx
import { test, expect } from '@playwright/test';

test('Login with admin user should return token', async ({ request }) => {
    const baseURL = '<https://material.playwrightvn.com/api/user-management/v1>';

    const loginResponse = await request.post(`${baseURL}/login.php`, {
        data: {
            username: 'admin',
            password: 'admin',
        },
    });

    expect(loginResponse.status()).toBe(200);

    const loginResponseJSON = await loginResponse.json();

    expect(loginResponseJSON.success).toBe(true);
    expect(loginResponseJSON.data.token).toBeTruthy();
});
```

Ý nghĩa:

```
Gửi username/password lên API login.
Nếu đúng, API trả status 200 và token.
```

---

## 93. Test case 3: Get users với token

Mục tiêu:

```
Login trước để lấy token.
Dùng token đó gọi API Get users.
Verify lấy danh sách user thành công.
```

Code mẫu:

```tsx
import { test, expect } from '@playwright/test';

test('Get users with token should return users successfully', async ({ request }) => {
    const baseURL = '<https://material.playwrightvn.com/api/user-management/v1>';

    const loginResponse = await request.post(`${baseURL}/login.php`, {
        data: {
            username: 'admin',
            password: 'admin',
        },
    });

    expect(loginResponse.status()).toBe(200);

    const loginResponseJSON = await loginResponse.json();

    const token = loginResponseJSON.data.token;

    expect(token).toBeTruthy();

    const usersResponse = await request.get(`${baseURL}/users.php`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    expect(usersResponse.status()).toBe(200);

    const usersResponseJSON = await usersResponse.json();

    expect(usersResponseJSON.success).toBe(true);
    expect(usersResponseJSON.data.length).toBeGreaterThan(0);
});
```

Flow của test này:

```
1. Login bằng admin user
2. Verify login status = 200
3. Lấy token từ response login
4. Gọi Get users kèm Authorization header
5. Verify Get users status = 200
6. Verify response có danh sách user
```

---

# 94. Cách viết gọn khi nhiều API dùng chung token

Nếu nhiều request phía sau đều cần token, mình có thể tạo một biến `headers` dùng chung.

Ví dụ:

```tsx
const authHeaders = {
    Authorization: `Bearer ${token}`,
};
```

Sau đó dùng lại:

```tsx
const usersResponse = await request.get(`${baseURL}/users.php`, {
    headers: authHeaders,
});
```

Nếu có API khác cũng cần token:

```tsx
const updateResponse = await request.put(`${baseURL}/users/1.php`, {
    headers: authHeaders,
    data: {
        name: 'new Nguyen Thi Hai Yen',
    },
});
```

Lợi ích:

```
Không phải viết lại Authorization nhiều lần
Dễ sửa nếu format header thay đổi
Code gọn và dễ đọc hơn
```

---

# 95. Cách cấu hình header dùng chung trong Playwright config

Ngoài cách truyền header trong từng request, Playwright còn có thể cấu hình header dùng chung bằng `extraHTTPHeaders`.

Ví dụ trong `playwright.config.ts`:

```tsx
import { defineConfig } from '@playwright/test';

export default defineConfig({
    use: {
        baseURL: '<https://material.playwrightvn.com/api/user-management/v1>',
        extraHTTPHeaders: {
            Accept: 'application/json',
        },
    },
});
```

Sau đó trong test có thể gọi ngắn hơn:

```tsx
const response = await request.get('/users.php');
```

Lưu ý:

```
extraHTTPHeaders phù hợp với header dùng chung cho nhiều request.
Authorization token động sau login thì thường không đặt cố định trong config,
vì token chỉ có sau khi gọi API login.
```

---

# 96. Khi nào truyền header trực tiếp, khi nào dùng config?

| Cách dùng | Phù hợp khi nào |
| --- | --- |
| Truyền `headers` trực tiếp trong request | Header chỉ dùng cho request đó hoặc token lấy động sau login |
| Dùng `extraHTTPHeaders` trong config | Header cố định, dùng chung cho nhiều request |
| Tạo biến `authHeaders` trong test | Nhiều request trong cùng test dùng chung token |
| Tạo helper function | Nhiều file test cần login và dùng token |

---

# 97. Helper function lấy token

Khi nhiều test đều cần login, mình có thể tách logic login thành function riêng.

Ví dụ:

```tsx
import { APIRequestContext, expect } from '@playwright/test';

async function getAdminToken(request: APIRequestContext): Promise<string> {
    const baseURL = '<https://material.playwrightvn.com/api/user-management/v1>';

    const loginResponse = await request.post(`${baseURL}/login.php`, {
        data: {
            username: 'admin',
            password: 'admin',
        },
    });

    expect(loginResponse.status()).toBe(200);

    const loginResponseJSON = await loginResponse.json();

    const token = loginResponseJSON.data.token;

    expect(token).toBeTruthy();

    return token;
}
```

Sau đó test dùng lại:

```tsx
test('Get users with helper token', async ({ request }) => {
    const baseURL = '<https://material.playwrightvn.com/api/user-management/v1>';

    const token = await getAdminToken(request);

    const response = await request.get(`${baseURL}/users.php`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    expect(response.status()).toBe(200);
});
```

Lợi ích:

```
Code login chỉ viết một lần
Test case chính dễ đọc hơn
Nếu API login đổi thì sửa ở một nơi
```

---

# 98. Các lỗi thường gặp khi dùng headers

## 98.1. Quên truyền token

Sai:

```tsx
const usersResponse = await request.get(`${baseURL}/users.php`);
```

Kết quả có thể là:

```
401 Unauthorized
```

Đúng:

```tsx
const usersResponse = await request.get(`${baseURL}/users.php`, {
    headers: {
        Authorization: `Bearer ${token}`,
    },
});
```

---

## 98.2. Sai format Bearer token

Sai:

```tsx
Authorization: `Bearer${token}`
```

Đúng:

```tsx
Authorization: `Bearer ${token}`
```

Khác nhau ở dấu cách sau chữ `Bearer`.

---

## 98.3. Lấy sai đường dẫn token trong response

Sai nếu response thực tế là `data.token`:

```tsx
const token = loginResponseJSON.token;
```

Đúng:

```tsx
const token = loginResponseJSON.data.token;
```

Cách kiểm tra:

```tsx
console.log(loginResponseJSON);
```

Sau đó nhìn response thực tế để lấy đúng field.

---

## 98.4. Quên `await response.json()`

Sai:

```tsx
const loginResponseJSON = loginResponse.json();
const token = loginResponseJSON.data.token;
```

Đúng:

```tsx
const loginResponseJSON = await loginResponse.json();
const token = loginResponseJSON.data.token;
```

Vì `response.json()` là async, nên cần `await`.

---

## 98.5. Đặt headers sai vị trí

Sai:

```tsx
await request.get(`${baseURL}/users.php`, {
    data: {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    },
});
```

Đúng:

```tsx
await request.get(`${baseURL}/users.php`, {
    headers: {
        Authorization: `Bearer ${token}`,
    },
});
```

`headers` phải nằm trực tiếp trong object options của request.

---

## 98.6. Viết sai tên header

Sai:

```tsx
headers: {
    Authentication: `Bearer ${token}`,
}
```

Đúng:

```tsx
headers: {
    Authorization: `Bearer ${token}`,
}
```

Tên thường dùng cho bearer token là `Authorization`.

---

# 99. Checklist khi test API có authentication

Trước khi gọi API cần token, nên kiểm tra theo checklist:

```
1. Login API đã trả status 200 chưa?
2. Response login có token không?
3. Mình lấy đúng field token chưa?
4. Header đã đúng tên Authorization chưa?
5. Format đã đúng Bearer + dấu cách + token chưa?
6. Header có được truyền đúng vị trí chưa?
7. API phía sau đã trả status 200 chưa?
8. Response API phía sau có dữ liệu mong muốn chưa?
```

---

# 100. Ghi nhớ nhanh về headers trong Playwright API Testing

```
Header = thông tin bổ sung gửi kèm API request.

Authorization header = dùng để gửi token.

Bearer token = format phổ biến khi gửi token:
Authorization: Bearer <token>

Không có token hoặc token sai
→ thường nhận 401 Unauthorized.

Trong Playwright:
request.get(url, { headers })
request.post(url, { headers, data })
request.put(url, { headers, data })
request.patch(url, { headers, data })
request.delete(url, { headers })

Login trước để lấy token.
Dùng token trong header để gọi API cần quyền truy cập.

response.json()
= lấy response dạng object để đọc token hoặc verify field.

response.text()
= lấy response dạng string để xem raw response.

extraHTTPHeaders
= cấu hình header dùng chung cho nhiều request trong Playwright config.

Header truyền trong từng request
= phù hợp với token động lấy sau login.
```