#  POM cho API, POM Styles và Async/Await

---

## PHẦN 1. POM API là gì?

### 1.1. Định nghĩa

**POM API là việc tổ chức test API ở dạng POM để dễ quản lý hơn.**

Concept **tương tự POM UI**: thay vì viết code gọi API rải rác khắp các file test, ta gom chúng vào một class, mỗi class đại diện cho một nhóm API.

### 1.2. Tư duy tương tự POM UI

| Thành phần | POM UI | POM API |
|---|---|---|
| **Tên class** | `LoginPage`, `DashboardPage` | `TodoApiPage` (thêm hậu tố **ApiPage**) |
| **Thuộc tính** | `page: Page`, các locator | `request: APIRequestContext`, `baseURL` |
| **Phương thức** | Các hành động trên UI (click, fill…) | Các **hàm gọi API** (GET, POST, PUT, DELETE…) |

Tóm lại:

- **Thuộc tính**: những gì **cần thiết cho API** → `request` fixture, `baseURL`
- **Phương thức**: các **hàm gọi** API

### 1.3. Code mẫu

```
// APIRequestContext: kiểu dữ liệu của fixture request, chứa các hàm get/post/put/delete
import { APIRequestContext } from '@playwright/test';

export class TodoApiPage {
  request: APIRequestContext; // thuộc tính của class, tương đương page: Page bên POM UI

  constructor(request: APIRequestContext) {
    this.request = request; // gán request vào class để mọi phương thức dùng chung
  }
}
```

Cách dùng trong test — Playwright cấp sẵn fixture `request`:

```
test('ví dụ', async ({ request }) => {
  const todoApi = new TodoApiPage(request); // truyền request vào constructor
  // await todoApi.getTodos(); ...
});
```

> **Điểm cần nhớ:** POM UI xoay quanh `page`, POM API xoay quanh `request`. Cấu trúc class giống nhau hoàn toàn.

---


## PHẦN 2. POM API nâng cao

### 2.1. Lưu `baseURL` để khi gọi API ngắn gọn hơn

```
export class TodoApiPage {
  request: APIRequestContext;

  baseURL: string = 'https://material.playwrightvn.com/api/todo-app'; // đổi môi trường chỉ sửa ở đây

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getTodos() {
    return await this.request.get(`${this.baseURL}/todos`); // chỉ cần ghép thêm phần đuôi endpoint
  }
}
```

### 2.2. Thêm thuộc tính `token` để lưu lại token với các API dùng token

```
export class TodoApiPage {
  request: APIRequestContext;
  baseURL: string = 'https://material.playwrightvn.com/api/todo-app';

  token: string = ''; // nơi lưu token, mọi phương thức trong class đều đọc được

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async login(user: string, pass: string) {
    const res = await this.request.post(`${this.baseURL}/login`, {
      data: { username: user, password: pass },
    });
    const body = await res.json();
    this.token = body.token; // lưu lại, khỏi phải truyền token qua từng hàm
  }

  async getTodos() {
    return await this.request.get(`${this.baseURL}/todos`, {
      headers: { Authorization: `Bearer ${this.token}` }, // dùng lại token đã lưu
    });
  }
}
```

**Ý chính:** gọi `login()` một lần, token nằm trong object, tất cả phương thức sau đó đều dùng được.

---

## PHẦN 3. POM styles

POM không chỉ có một cách viết. Có **3 style**:

1. **"Kế thừa"** — style đang sử dụng
2. **POM manager**
3. **POM return**

### 3.1. Style 1 — "Kế thừa"

> **Style đang sử dụng gọi là "kế thừa", vì page phía sau sẽ "kế thừa" page phía trước.**

Các page object nối tiếp nhau, page sau dùng lại những gì page trước đã có.

### 3.2. Style 2 — POM manager

**Đặc điểm:**

- Quản lý nhiều page object.
- Các page objects có thể được **tạo và truy cập từ một nơi duy nhất**.
- Các page objects **độc lập với nhau**.
- Các page **chỉ được tạo khi cần thiết**.

```
import { Page } from "@playwright/test";
import { LoginPage } from "./00-pom-login";
import { DashboardPage } from "./00-pom-dashboard";

export class PomManager {
  page: Page;

  constructor(page: Page) {
    this.page = page; // tất cả page object bên dưới dùng chung page này
  }

  getLoginPage() {
    return new LoginPage(this.page); // new chỉ chạy khi hàm được gọi → page chỉ tạo khi cần
  }

  getDashboardPage() {
    return new DashboardPage(this.page); // LoginPage và DashboardPage không tham chiếu tới nhau
  }
}
```

Trong test:

```
const pm = new PomManager(page);              // chỉ cần 1 object để truy cập mọi page
await pm.getLoginPage().login('user', 'pass');
await pm.getDashboardPage().verifyTitle();
```

### 3.3. Style 3 — Return POM from another POM (POM return)

**Đặc điểm:**

- **Các method của 1 Page Object trả về Page Object khác.**

**Ví dụ luồng:** `login > add to cart > checkout > confirm`

```
import { Page } from '@playwright/test';
import { DashboardPage } from './00-pom-dashboard';

export class LoginReturnPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  login() {
    // ... các bước đăng nhập ...
    // login xong thì sang trang Dashboard, nên trả về DashboardPage
    return new DashboardPage(this.page); // dùng this.page, không dùng biến page bên ngoài
  }
}
```

Nhờ vậy test viết nối chuỗi theo đúng luồng:

```
await loginPage.login()      // → DashboardPage
                .addToCart() // → CartPage
                .checkout()  // → CheckoutPage
                .confirm();  // → ConfirmPage
```


## PHẦN 4. Async, await

Phần này gồm **3 câu hỏi**:

1. Async, await là gì?
2. Tại sao cần async, await?
3. Dùng async await đúng cách!

### 4.1. Async, await là gì?

> **Async/Await là cách viết code JavaScript/TypeScript để xử lý các tác vụ bất đồng bộ (asynchronous) một cách dễ đọc hơn.**

- **`async`**: **Đặt trước function** để biến nó thành **async function** (**trả về Promise**)
- **`await`**: **Đặt trước một Promise** để **"chờ"** nó hoàn thành trước khi chạy tiếp

Promise là giá trị chưa có ngay, sẽ có sau khi tác vụ chạy xong.

```
async function demo() {           // có async → hàm trả về Promise
  await page.goto('https://...'); // dừng tại đây tới khi trang load xong
  await page.click('#login');     // load xong mới chạy dòng này
}
// await chỉ dùng được bên trong async function
```

### 4.2. Tại sao cần async, await?

**Lý do 1 — Cơ chế hoạt động JS: Event Loop, single thread**

JavaScript chạy **một luồng (single thread)**, tại một thời điểm chỉ làm được một việc. **Event Loop** cho phép các tác vụ mất thời gian chạy ở nền, JS không đứng chờ mà chạy tiếp dòng sau, khi nào có kết quả mới quay lại xử lý. Do đó code mặc định không chờ, phải dùng `await` để yêu cầu chờ.

**Lý do 2 — Các thao tác trong automation đều là network/IO** (phải chờ bên ngoài phản hồi):

- **Mở trang web**: mất vài giây
- **Tìm element**: cần chờ element xuất hiện
- **Click button**: phải chờ animation
- **Gọi API**: chờ server phản hồi

```
page.goto('https://shop.com'); // ❌ thiếu await: trang chưa load xong đã chạy dòng dưới
page.click('#buy');            // → click khi nút chưa có → test fail không ổn định (flaky)

await page.goto('https://shop.com'); // ✅ load xong mới sang dòng sau
await page.click('#buy');
```

### 4.3. Dùng async await đúng cách!

**✅ LUÔN dùng `await` với:**

- `page.goto()`
- `page.click()`
- `page.fill()`
- `expect()` assertions
- **Bất kỳ method nào trả về Promise**

**❌ Không cần `await` với:**

- `page.locator()` — **chỉ tạo locator, chưa tương tác**
- **Biến thông thường**
- **Synchronous operations**

```
const btn = page.locator('#btn');    // ❌ không await: mới tạo locator, chưa gọi trình duyệt
const name = 'admin';                // ❌ không await: biến thông thường

await btn.click();                   // ✅ await: có tương tác với trình duyệt
await page.fill('#user', name);      // ✅ await
await expect(btn).toBeVisible();     // ✅ await: assertion trả về Promise
```

> **Quy tắc:** lệnh nào phải chờ trình duyệt hoặc server phản hồi thì cần `await`.

---

