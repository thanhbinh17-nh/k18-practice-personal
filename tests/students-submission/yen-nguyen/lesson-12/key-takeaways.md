Lesson 12: POM API, Other POM Styles, Async/Await

## 1. Nội dung buổi học

Bài học này tập trung vào 3 phần chính:

```
1. POM cho API
2. Một số biến thể của POM
3. Async, await
```

---

# 2. POM API là gì?

## 2.1. Khái niệm POM API

POM API là cách tổ chức code test API theo mô hình POM.

POM thường được dùng nhiều trong UI automation, ví dụ:

```
LoginPage
DashboardPage
ProductPage
CartPage
```

Với API testing, tư duy tương tự vẫn được áp dụng, nhưng thay vì quản lý element trên giao diện, mình quản lý các API endpoint và các hàm gọi API.

Ví dụ:

```
TodoApiPage
ProductApiPage
UserApiPage
```

---

## 2.2. Vì sao cần tổ chức API test theo POM?

Khi số lượng API test ít, mình có thể viết trực tiếp trong file test.

Nhưng khi project có nhiều API, nếu viết tất cả request trong file test thì code sẽ bị dài, khó quản lý và khó sửa.

POM API giúp:

```
- Tổ chức code API rõ ràng hơn
- Tách phần gọi API ra khỏi phần test case
- Dễ tái sử dụng các API method
- Dễ bảo trì khi endpoint thay đổi
- Giúp test case ngắn gọn, dễ đọc hơn
```

---

## 2.3. Tư duy POM API

Với POM UI, mình thường có:

```
Thuộc tính: locator, page
Phương thức: click, fill, check, select
```

Với POM API, mình có:

```
Thuộc tính:
- request fixture
- baseURL
- token nếu API cần authentication

Phương thức:
- các hàm gọi API
- getTodos()
- createTodo()
- getProducts()
- login()
- getUsers()
```

Ví dụ tư duy:

```
TodoApiPage
    ├── request
    ├── baseURL
    ├── getTodos()
    ├── createTodo()
    ├── updateTodo()
    └── deleteTodo()
```

---

# 3. Cấu trúc cơ bản của POM API

## 3.1. Class API Page

Ví dụ class `TodoApiPage`:

```tsx
import { APIRequestContext } from '@playwright/test';

export class TodoApiPage {
    request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }
}
```

Giải thích:

```tsx
import { APIRequestContext } from '@playwright/test';
```

Import kiểu dữ liệu cho `request fixture` của Playwright.

```tsx
export class TodoApiPage {
```

Tạo class đại diện cho nhóm API liên quan đến TODO.

```tsx
request: APIRequestContext;
```

Khai báo thuộc tính `request` để class có thể gọi API.

```tsx
constructor(request: APIRequestContext) {
    this.request = request;
}
```

Khi tạo object từ class, mình truyền `request` từ test vào class.

---

## 3.2. Vì sao cần truyền `request` vào constructor?

Trong Playwright API Testing, mình gọi API thông qua `request fixture`.

Ví dụ trong test:

```tsx
test('API test', async ({ request }) => {
    const response = await request.get(url);
});
```

Nếu muốn đưa logic gọi API vào class POM, class đó cũng cần có `request`.

Vì vậy mình truyền `request` vào constructor:

```tsx
const todoApiPage = new TodoApiPage(request);
```

Sau đó bên trong class có thể gọi:

```tsx
this.request.get(url);
this.request.post(url);
this.request.put(url);
this.request.patch(url);
this.request.delete(url);
```

---

# 4. Lưu `baseURL` trong POM API

## 4.1. Vì sao nên lưu `baseURL`?

Nếu trong nhiều method đều phải gọi cùng một domain, việc viết lặp lại full URL sẽ làm code dài và khó sửa.

Ví dụ không tối ưu:

```tsx
await request.get('<https://material.playwrightvn.com/api/todo-app/v1/todos.php>');

await request.post('<https://material.playwrightvn.com/api/todo-app/v1/todos.php>');

await request.delete('<https://material.playwrightvn.com/api/todo-app/v1/todos.php>');
```

Nếu domain thay đổi, mình phải sửa nhiều chỗ.

Cách tốt hơn là lưu `baseURL`:

```tsx
baseURL = '<https://material.playwrightvn.com/api/todo-app/v1>';
```

Sau đó dùng:

```tsx
`${this.baseURL}/todos.php`
```

---

## 4.2. Ví dụ POM API có `baseURL`

```tsx
import { APIRequestContext } from '@playwright/test';

export class TodoApiPage {
    request: APIRequestContext;
    baseURL: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.baseURL = '<https://material.playwrightvn.com/api/todo-app/v1>';
    }

    async getTodos() {
        const response = await this.request.get(`${this.baseURL}/todos.php`);

        return response;
    }
}
```

Giải thích:

```tsx
baseURL: string;
```

Khai báo thuộc tính `baseURL`.

```tsx
this.baseURL = '<https://material.playwrightvn.com/api/todo-app/v1>';
```

Gán giá trị URL gốc cho `baseURL`.

```tsx
await this.request.get(`${this.baseURL}/todos.php`);
```

Gọi API bằng cách ghép `baseURL` với endpoint cụ thể.

---

# 5. Method trong POM API

## 5.1. Method là gì?

Method trong POM API là các hàm đại diện cho hành động gọi API.

Ví dụ:

```
getTodos()
createTodo()
updateTodo()
deleteTodo()
getProducts()
login()
getUsers()
```

Thay vì viết trực tiếp trong test:

```tsx
const response = await request.get(`${baseURL}/todos.php`);
```

Mình viết thành method:

```tsx
async getTodos() {
    return await this.request.get(`${this.baseURL}/todos.php`);
}
```

Khi test cần dùng, chỉ cần gọi:

```tsx
const response = await todoApiPage.getTodos();
```

---

## 5.2. Ví dụ method `getTodos`

```tsx
async getTodos() {
    const response = await this.request.get(`${this.baseURL}/todos.php`);

    return response;
}
```

Ý nghĩa:

```
Gọi API GET danh sách TODO
Lưu kết quả vào biến response
Trả response ra ngoài để test case verify
```

---

# 6. Test case sử dụng POM API

## 6.1. Ví dụ test get TODO

```tsx
import { test, expect } from '@playwright/test';
import { TodoApiPage } from './todo-api-page';

test('Get todos successfully', async ({ request }) => {
    const todoApiPage = new TodoApiPage(request);

    const response = await todoApiPage.getTodos();

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.todos.length).toBeGreaterThan(0);
});
```

Giải thích:

```tsx
const todoApiPage = new TodoApiPage(request);
```

Tạo object từ class `TodoApiPage`.

```tsx
const response = await todoApiPage.getTodos();
```

Gọi method `getTodos()` đã được định nghĩa trong POM API.

```tsx
expect(response.status()).toBe(200);
```

Verify API trả status code thành công.

```tsx
const responseBody = await response.json();
```

Lấy response body dạng object để kiểm tra dữ liệu.

---

# 7. POM API nâng cao

## 7.1. Lưu token trong POM API

Với các API cần authentication, sau khi login thành công, server thường trả về token.

Token này sẽ được dùng cho các API phía sau.

Có thể lưu token trong class POM API:

```tsx
token: string;
```

Ví dụ:

```tsx
import { APIRequestContext, expect } from '@playwright/test';

export class UserApiPage {
    request: APIRequestContext;
    baseURL: string;
    token: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.baseURL = '<https://material.playwrightvn.com/api/user-management/v1>';
        this.token = '';
    }

    async loginAsAdmin() {
        const response = await this.request.post(`${this.baseURL}/login.php`, {
            data: {
                email: 'admin@example.com',
                password: 'password',
            },
        });

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        this.token = responseBody.data.token;

        return response;
    }

    async getUsers() {
        const response = await this.request.get(`${this.baseURL}/users.php`, {
            headers: {
                Authorization: `Bearer ${this.token}`,
            },
        });

        return response;
    }
}
```

---

## 7.2. Lợi ích của việc lưu token

Nếu nhiều API cần token, mình không cần truyền token đi truyền token lại nhiều lần.

Ví dụ sau khi login:

```tsx
await userApiPage.loginAsAdmin();
```

Token đã được lưu trong:

```tsx
this.token
```

Sau đó các method khác có thể dùng lại:

```tsx
Authorization: `Bearer ${this.token}`
```

Lợi ích:

```
- Code gọn hơn
- Không phải copy header nhiều lần
- Dễ quản lý token
- Dễ dùng lại cho nhiều API cần authentication
```

---

# 8. Bài thực hành POM API

## 8.1. Tạo POM cho Todo API

API doc:

```
<https://material.playwrightvn.com/api/todo-app/swagger.html>
```

Yêu cầu:

```
Tạo POM cho Todo API
```

Có thể tạo class:

```
TodoApiPage
```

Các method nên có:

```
getTodos()
createTodo()
updateTodo()
deleteTodo()
```

Ví dụ:

```tsx
import { APIRequestContext } from '@playwright/test';

export class TodoApiPage {
    request: APIRequestContext;
    baseURL: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.baseURL = '<https://material.playwrightvn.com/api/todo-app/v1>';
    }

    async getTodos() {
        return await this.request.get(`${this.baseURL}/todos.php`);
    }

    async createTodo(title: string, description: string) {
        return await this.request.post(`${this.baseURL}/todos.php`, {
            data: {
                title,
                description,
            },
        });
    }
}
```

---

## 8.2. Tạo POM cho Product Catalog API

API doc:

```
<https://material.playwrightvn.com/api/product-catalog/swagger.html>
```

Yêu cầu:

```
Tạo POM cho Product Catalog API
Có 1 method: getProducts
Viết test case: assert có 10 product trả về
```

Có thể tạo class:

```
ProductCatalogApiPage
```

Ví dụ:

```tsx
import { APIRequestContext } from '@playwright/test';

export class ProductCatalogApiPage {
    request: APIRequestContext;
    baseURL: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.baseURL = '<https://material.playwrightvn.com/api/product-catalog>';
    }

    async getProducts() {
        return await this.request.get(`${this.baseURL}/products.php`);
    }
}
```

Test case:

```tsx
import { test, expect } from '@playwright/test';
import { ProductCatalogApiPage } from './product-catalog-api-page';

test('Get products successfully', async ({ request }) => {
    const productCatalogApiPage = new ProductCatalogApiPage(request);

    const response = await productCatalogApiPage.getProducts();

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.products.length).toBe(10);
});
```

Lưu ý:

```
Field responseBody.products có thể thay đổi tùy response thực tế.
Khi làm bài, nên console.log(responseBody) một lần để xem đúng field.
```

---

# 9. Một số POM styles

## 9.1. Style đang sử dụng: kế thừa

Style đang dùng trước đó là style kế thừa.

Nghĩa là page phía sau kế thừa page phía trước hoặc kế thừa từ base page.

Ví dụ:

```
BasePage
    ↓
LoginPage
    ↓
DashboardPage
```

Hoặc:

```tsx
export class LoginPage extends BasePage {
    // code
}
```

Trong đó:

```
extends = kế thừa
```

Page con có thể dùng lại thuộc tính và method của page cha.

---

## 9.2. Style 2: POM Manager

POM Manager là cách tạo một class trung tâm để quản lý nhiều Page Object.

Thay vì trong test phải tự tạo nhiều page object:

```tsx
const loginPage = new LoginPage(page);
const dashboardPage = new DashboardPage(page);
```

Mình có thể tạo một class quản lý:

```tsx
const pomManager = new PomManager(page);

const loginPage = pomManager.getLoginPage();
const dashboardPage = pomManager.getDashboardPage();
```

---

## 9.3. Lợi ích của POM Manager

POM Manager giúp:

```
- Quản lý nhiều page object
- Các page object có thể được tạo và truy cập từ một nơi duy nhất
- Các page object độc lập với nhau
- Chỉ tạo page object khi cần thiết
- Test case gọn hơn
```

---

## 9.4. Ví dụ POM Manager

```tsx
import { Page } from '@playwright/test';
import { LoginPage } from './login-page';
import { DashboardPage } from './dashboard-page';

export class PomManager {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    getLoginPage() {
        return new LoginPage(this.page);
    }

    getDashboardPage() {
        return new DashboardPage(this.page);
    }
}
```

Cách dùng trong test:

```tsx
const pomManager = new PomManager(page);

const loginPage = pomManager.getLoginPage();

await loginPage.login();
```

---

## 9.5. Style 3: Return POM from another POM

Style này nghĩa là method của một Page Object trả về một Page Object khác.

Ví dụ flow:

```
login > add to cart > checkout > confirm
```

Sau khi login xong, method `login()` có thể trả về `DashboardPage`.

Ví dụ:

```tsx
import { Page } from '@playwright/test';
import { DashboardPage } from './dashboard-page';

export class LoginPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async login() {
        // thực hiện login ở đây

        return new DashboardPage(this.page);
    }
}
```

Cách dùng:

```tsx
const dashboardPage = await loginPage.login();
```

Ý nghĩa:

```
Login xong thì chuyển sang DashboardPage.
Method login trả về object DashboardPage để test dùng tiếp.
```

---

## 9.6. Khi nào dùng Return POM?

Dùng khi các màn hình hoặc page có luồng chuyển tiếp rõ ràng.

Ví dụ:

```
LoginPage.login()
    → trả về DashboardPage

ProductPage.addToCart()
    → trả về CartPage

CartPage.checkout()
    → trả về CheckoutPage

CheckoutPage.confirm()
    → trả về OrderSuccessPage
```

Lợi ích:

```
- Code thể hiện đúng flow nghiệp vụ
- Test case đọc giống hành trình người dùng
- Giảm việc tự tạo page object rời rạc trong test
```

---

# 10. So sánh các POM styles

| POM style | Ý nghĩa | Phù hợp khi |
| --- | --- | --- |
| Kế thừa | Page con kế thừa BasePage hoặc page cha | Có nhiều logic dùng chung |
| POM Manager | Một class trung tâm quản lý nhiều Page Object | Project có nhiều page object |
| Return POM | Method của page này trả về page khác | Flow nghiệp vụ đi theo từng bước rõ ràng |

---

# 11. Async/Await

## 11.1. Async/Await là gì?

Async/Await là cách viết code JavaScript/TypeScript để xử lý các tác vụ bất đồng bộ một cách dễ đọc hơn.

Bất đồng bộ nghĩa là tác vụ không hoàn thành ngay lập tức, cần thời gian chờ.

Ví dụ trong automation:

```
Mở trang web
Tìm element
Click button
Gọi API
Chờ server phản hồi
```

Các thao tác này đều có thể mất thời gian, nên thường cần `await`.

---

## 11.2. `async` là gì?

`async` được đặt trước function để biến function đó thành async function.

Async function sẽ trả về Promise.

Ví dụ:

```tsx
test('name', async ({ request }) => {
    // code here
});
```

Trong đó:

```tsx
async ({ request }) => {
```

nghĩa là function này có thể dùng `await` bên trong.

---

## 11.3. `await` là gì?

`await` được đặt trước một Promise để chờ Promise đó hoàn thành trước khi chạy tiếp.

Ví dụ:

```tsx
const response = await request.get(url);
```

Ý nghĩa:

```
Chờ API GET chạy xong
Sau đó mới gán kết quả vào biến response
```

Nếu không có `await`, code phía dưới có thể chạy tiếp khi request chưa hoàn thành.

---

# 12. Vì sao cần async/await?

## 12.1. JavaScript có cơ chế Event Loop

JavaScript hoạt động theo cơ chế Event Loop và thường chạy trên một luồng chính.

Vì vậy, các thao tác mất thời gian như network, IO, gọi API, mở page, chờ element không nên chặn toàn bộ chương trình.

Async/Await giúp mình viết code bất đồng bộ nhưng vẫn nhìn giống code tuần tự.

Ví dụ:

```tsx
const response = await request.get(url);
const responseBody = await response.json();

expect(response.status()).toBe(200);
```

Nhìn code từ trên xuống dưới rất dễ hiểu:

```
1. Gọi API
2. Lấy body
3. Verify status
```

---

## 12.2. Các thao tác automation thường cần chờ

Trong automation test, nhiều thao tác không xảy ra ngay lập tức.

Ví dụ:

| Thao tác | Vì sao cần chờ |
| --- | --- |
| Mở trang web | Trang cần thời gian load |
| Tìm element | Element có thể chưa xuất hiện ngay |
| Click button | Có thể cần chờ button sẵn sàng |
| Fill input | Cần chờ input sẵn sàng |
| Gọi API | Cần chờ server phản hồi |
| Verify bằng expect | Cần chờ điều kiện đúng |

---

# 13. Luôn dùng `await` với gì?

## 13.1. Các method thường cần `await`

Luôn dùng `await` với các thao tác trả về Promise.

Trong Playwright, thường dùng `await` với:

```
page.goto()
page.click()
page.fill()
locator.click()
locator.fill()
request.get()
request.post()
request.put()
request.patch()
request.delete()
response.text()
response.json()
expect() assertions
Bất kỳ method nào trả về Promise
```

Ví dụ:

```tsx
await page.goto('<https://material.playwrightvn.com/>');
await page.locator('#username').fill('Yen');
await page.locator('#submit').click();

const response = await request.get(url);
const responseBody = await response.json();

await expect(page.locator('#message')).toBeVisible();
```

---

## 13.2. Dùng `await` với API request

Ví dụ:

```tsx
const response = await request.get(url);
```

Cần `await` vì gọi API cần thời gian server phản hồi.

Sau đó:

```tsx
const responseBody = await response.json();
```

Cần `await` vì parse body response cũng là thao tác bất đồng bộ.

---

## 13.3. Dùng `await` với assertion

Ví dụ:

```tsx
await expect(page.locator('#success-message')).toBeVisible();
```

Playwright assertion có cơ chế auto-wait, nên nên dùng `await`.

Nó sẽ chờ trong một khoảng thời gian để điều kiện đúng trước khi fail test.

---

# 14. Không cần `await` với gì?

## 14.1. Không cần `await` với `page.locator()`

Không cần dùng `await` với:

```tsx
page.locator()
```

Vì `page.locator()` chỉ tạo locator, chưa thực hiện hành động thật.

Ví dụ đúng:

```tsx
const usernameInput = page.locator('#username');
```

Sau đó khi thao tác thật mới cần `await`:

```tsx
await usernameInput.fill('Yen');
```

Ví dụ không cần thiết:

```tsx
const usernameInput = await page.locator('#username');
```

Không nên viết như vậy.

---

## 14.2. Không cần `await` với biến thông thường

Ví dụ:

```tsx
const name = 'Nguyen Thi Hai Yen';
const age = 30;
const baseURL = '<https://material.playwrightvn.com/api>';
```

Đây là các phép gán thông thường, không trả về Promise, nên không cần `await`.

---

## 14.3. Không cần `await` với synchronous operations

Synchronous operations là các thao tác đồng bộ, chạy xong ngay.

Ví dụ:

```tsx
const total = 1 + 2;
const fullName = firstName + lastName;
const email = `yen.${Date.now()}@example.com`;
const isAdmin = role === 'admin';
```

Các dòng này không cần `await`.

---

# 15. Ví dụ đúng và sai khi dùng async/await

## 15.1. Đúng: await khi gọi API

```tsx
test('Get todos', async ({ request }) => {
    const url = '<https://material.playwrightvn.com/api/todo-app/v1/todos.php>';

    const response = await request.get(url);

    expect(response.status()).toBe(200);
});
```

---

## 15.2. Sai: quên await khi gọi API

```tsx
test('Get todos', async ({ request }) => {
    const url = '<https://material.playwrightvn.com/api/todo-app/v1/todos.php>';

    const response = request.get(url);

    expect(response.status()).toBe(200);
});
```

Sai vì:

```
response lúc này là Promise, chưa phải APIResponse thật.
```

Nên gọi:

```tsx
response.status()
```

có thể bị lỗi.

---

## 15.3. Đúng: không await khi tạo locator

```tsx
const submitButton = page.locator('#submit');

await submitButton.click();
```

---

## 15.4. Không nên: await khi tạo locator

```tsx
const submitButton = await page.locator('#submit');
```

Không cần thiết vì `page.locator()` chỉ tạo locator.

---

## 15.5. Đúng: await khi lấy response JSON

```tsx
const response = await request.get(url);

const responseBody = await response.json();

expect(responseBody.products.length).toBe(10);
```

---

## 15.6. Sai: quên await khi lấy response JSON

```tsx
const response = await request.get(url);

const responseBody = response.json();

expect(responseBody.products.length).toBe(10);
```

Sai vì:

```
response.json() trả về Promise.
Muốn lấy object thật thì phải await.
```

---

# 16. Checklist dùng async/await đúng cách

Khi viết test, có thể tự hỏi:

```
1. Dòng này có gọi API không?
   Nếu có → thường cần await.

2. Dòng này có thao tác với page không?
   Nếu là goto, click, fill → cần await.

3. Dòng này chỉ tạo locator thôi không?
   Nếu chỉ page.locator() → không cần await.

4. Dòng này có lấy response text/json không?
   Nếu có response.text() hoặc response.json() → cần await.

5. Dòng này có expect Playwright không?
   Nếu là web assertion → nên dùng await.

6. Dòng này chỉ gán biến, cộng chuỗi, tạo object không?
   Nếu có → không cần await.
```

---

# 17. Ghi nhớ nhanh

```
POM API = tổ chức test API theo mô hình POM.

POM API giúp code dễ quản lý, dễ tái sử dụng, dễ bảo trì.

Trong POM API:
- Thuộc tính thường có request, baseURL, token.
- Method thường là các hàm gọi API.

baseURL giúp gọi API ngắn gọn hơn.

token dùng cho các API cần authentication.

POM Manager = class trung tâm quản lý nhiều Page Object.

Return POM = method của Page Object này trả về Page Object khác.

async = đặt trước function để dùng await bên trong.

await = chờ Promise hoàn thành rồi mới chạy tiếp.

Luôn await với:
- page.goto()
- locator.click()
- locator.fill()
- request.get()
- request.post()
- response.json()
- response.text()
- expect assertions
- method trả về Promise

Không cần await với:
- page.locator()
- biến thông thường
- phép tính đồng bộ
- tạo object thường
```

---

# 18. Tóm tắt bài học

Bài học này mở rộng kiến thức từ POM UI sang POM API.

Thay vì để toàn bộ request API trong file test, mình có thể tách chúng vào class riêng như `TodoApiPage`, `ProductCatalogApiPage`, `UserApiPage`. Trong các class này, mình lưu các thông tin cần thiết như `request`, `baseURL`, `token` và tạo các method tương ứng với từng API.

Ngoài ra, bài học giới thiệu thêm các style tổ chức POM như POM Manager và Return POM. Đây là các cách giúp code automation rõ ràng hơn khi project lớn dần.

Phần cuối bài học nhấn mạnh cách dùng `async` và `await`. Đây là kiến thức rất quan trọng trong Playwright vì hầu hết thao tác automation như mở trang, click, fill, gọi API, lấy response đều là bất đồng bộ và cần được chờ đúng cách.

```
Viết POM tốt giúp code dễ đọc.
Dùng async/await đúng giúp test chạy ổn định.
```

# 19. Bất đồng bộ là gì?

## 19.1. Đồng bộ là gì?

Đồng bộ nghĩa là code chạy lần lượt từ trên xuống dưới, dòng trước chạy xong thì dòng sau mới chạy.

Ví dụ:

```tsx
const a = 1;
const b = 2;
const total = a + b;

console.log(total);
```

Luồng chạy:

```
Dòng 1 chạy xong
↓
Dòng 2 chạy xong
↓
Dòng 3 chạy xong
↓
Dòng 4 chạy
```

Các dòng này chạy rất nhanh và có kết quả ngay, nên gọi là thao tác đồng bộ.

Ví dụ thao tác đồng bộ:

```tsx
const name = 'Yen';
const age = 30;
const email = `yen.${Date.now()}@example.com`;
const total = 1 + 2;
```

Những dòng này không cần `await`.

---

## 19.2. Bất đồng bộ là gì?

Bất đồng bộ nghĩa là có những thao tác không hoàn thành ngay lập tức.

Ví dụ:

```
Mở một trang web
Gọi API
Chờ server trả response
Click button rồi chờ màn hình thay đổi
Chờ element xuất hiện
Đọc response JSON
```

Các thao tác này cần thời gian, có thể mất vài mili giây hoặc vài giây.

Ví dụ gọi API:

```tsx
const response = request.get(url);
```

Dòng này không trả về kết quả API ngay lập tức. Nó trả về một `Promise`.

Hiểu đơn giản:

```
Promise = lời hứa sẽ có kết quả trong tương lai
```

Nghĩa là request đã được gửi đi, nhưng response có thể chưa về ngay.

---

## 19.3. Ví dụ đời thường

Ví dụ anh đi mua trà sữa.

### Cách đồng bộ

```
Anh gọi trà sữa
Anh đứng im chờ nhân viên pha xong
Có trà sữa rồi anh mới làm việc tiếp
```

Việc này giống như có `await`.

```tsx
const traSua = await orderTraSua();
```

Ý nghĩa:

```
Chờ orderTraSua() hoàn thành
Sau đó mới gán kết quả vào biến traSua
Rồi mới chạy dòng tiếp theo
```

---

### Cách bất đồng bộ nhưng không await

```
Anh gọi trà sữa
Nhân viên đưa phiếu hẹn
Anh chưa có trà sữa ngay
Nhưng anh đã chạy đi uống trà sữa luôn
```

Lúc này sẽ bị sai, vì trà sữa chưa làm xong.

Trong code cũng vậy:

```tsx
const response = request.get(url);

expect(response.status()).toBe(200);
```

Sai vì:

```
response lúc này chưa phải response thật.
response lúc này là Promise.
API chưa chắc đã trả kết quả xong.
```

---

## 19.4. Promise là gì?

Promise là object đại diện cho kết quả sẽ có trong tương lai.

Ví dụ:

```tsx
const responsePromise = request.get(url);
```

Biến `responsePromise` chưa phải kết quả API thật.

Nó giống như:

```
Tôi đã gửi request rồi.
Tôi hứa sẽ trả response sau.
```

Muốn lấy kết quả thật, phải dùng `await`:

```tsx
const response = await request.get(url);
```

Lúc này Playwright sẽ chờ API trả response xong rồi mới chạy tiếp.

---

## 19.5. `await` dùng để làm gì?

`await` dùng để chờ một thao tác bất đồng bộ hoàn thành.

Ví dụ:

```tsx
const response = await request.get(url);
```

Ý nghĩa:

```
Gửi API GET
Chờ server phản hồi xong
Lấy response thật
Gán response thật vào biến response
Sau đó mới chạy dòng tiếp theo
```

Sau đó mình mới có thể kiểm tra:

```tsx
expect(response.status()).toBe(200);
```

---

## 19.6. So sánh có await và không có await

### Đúng: có await

```tsx
const response = await request.get(url);

expect(response.status()).toBe(200);
```

Luồng chạy:

```
1. Gửi request GET
2. Chờ server trả response
3. Có response thật
4. Kiểm tra status code
```

---

### Sai: thiếu await

```tsx
const response = request.get(url);

expect(response.status()).toBe(200);
```

Luồng sai:

```
1. Gửi request GET
2. Chưa chờ server trả response
3. response vẫn là Promise
4. Gọi response.status()
5. Có thể lỗi vì Promise không có status()
```

---

## 19.7. Vì sao Playwright cần nhiều await?

Trong Playwright, rất nhiều thao tác là bất đồng bộ vì đều cần thời gian xử lý.

Ví dụ UI test:

```tsx
await page.goto('<https://material.playwrightvn.com/>');
await page.locator('#username').fill('Yen');
await page.locator('#submit').click();
```

Giải thích:

```
page.goto()
→ cần thời gian mở trang

fill()
→ cần chờ input sẵn sàng rồi mới nhập

click()
→ cần chờ button sẵn sàng rồi mới click
```

Ví dụ API test:

```tsx
const response = await request.get(url);
const responseBody = await response.json();
```

Giải thích:

```
request.get()
→ cần chờ server trả response

response.json()
→ cần chờ đọc và parse response body thành object
```

---

## 19.8. `async` dùng để làm gì?

Muốn dùng `await` bên trong một function, function đó thường phải có `async`.

Ví dụ:

```tsx
test('Get users', async ({ request }) => {
    const response = await request.get(url);

    expect(response.status()).toBe(200);
});
```

Trong đó:

```tsx
async ({ request }) => {
```

nghĩa là:

```
Function này là async function.
Bên trong function này được phép dùng await.
```

Nếu function không có `async`, mình không dùng được `await` bên trong function đó.

---

## 19.9. Ví dụ API đầy đủ

```tsx
import { test, expect } from '@playwright/test';

test('Get users with token', async ({ request }) => {
    const baseURL = '<https://material.playwrightvn.com/api/user-management/v1>';

    const loginResponse = await request.post(`${baseURL}/login.php`, {
        data: {
            email: 'admin@example.com',
            password: 'password',
        },
    });

    expect(loginResponse.status()).toBe(200);

    const loginResponseBody = await loginResponse.json();

    const adminToken = loginResponseBody.data.token;

    const usersResponse = await request.get(`${baseURL}/users.php`, {
        headers: {
            Authorization: `Bearer ${adminToken}`,
        },
    });

    expect(usersResponse.status()).toBe(200);

    const usersResponseBody = await usersResponse.json();

    expect(usersResponseBody.success).toBe(true);
});
```

Luồng chạy:

```
1. Gọi API login
2. Chờ login response trả về
3. Verify status login = 200
4. Đọc body login dạng JSON
5. Lấy token từ body
6. Gọi API get users kèm token
7. Chờ users response trả về
8. Verify status get users = 200
9. Đọc body get users dạng JSON
10. Verify success = true
```

---

## 19.10. Ví dụ sai khi thiếu await

```tsx
const loginResponse = request.post(`${baseURL}/login.php`, {
    data: {
        email: 'admin@example.com',
        password: 'password',
    },
});

expect(loginResponse.status()).toBe(200);
```

Sai vì:

```
loginResponse chưa phải response thật.
loginResponse đang là Promise.
```

Cần sửa thành:

```tsx
const loginResponse = await request.post(`${baseURL}/login.php`, {
    data: {
        email: 'admin@example.com',
        password: 'password',
    },
});

expect(loginResponse.status()).toBe(200);
```

---

## 19.11. Ví dụ sai khi quên await response.json()

Sai:

```tsx
const responseBody = response.json();

const token = responseBody.data.token;
```

Sai vì:

```
response.json() cũng trả về Promise.
responseBody chưa phải object thật.
```

Đúng:

```tsx
const responseBody = await response.json();

const token = responseBody.data.token;
```

---

# 20. Khi nào một thao tác được gọi là bất đồng bộ?

Một thao tác được gọi là bất đồng bộ khi:

```
Nó không có kết quả ngay lập tức
và cần chờ một việc khác hoàn thành trước khi có kết quả.
```

Ví dụ trong automation test:

| Thao tác | Có bất đồng bộ không? | Lý do |
| --- | --- | --- |
| `page.goto()` | Có | Cần chờ trang web load |
| `locator.click()` | Có | Cần chờ element sẵn sàng và click xong |
| `locator.fill()` | Có | Cần chờ input sẵn sàng |
| `request.get()` | Có | Cần chờ server trả response |
| `request.post()` | Có | Cần chờ server xử lý và trả response |
| `response.json()` | Có | Cần đọc body và parse JSON |
| `page.locator()` | Không cần await | Chỉ tạo locator, chưa thao tác |
| `const name = 'Yen'` | Không | Gán biến thông thường |
| `const total = 1 + 2` | Không | Tính toán xong ngay |
| `Date.now()` | Không | Lấy thời gian hiện tại xong ngay |

---

# 21. Cách nhận biết dòng nào cần await

Có thể nhớ theo quy tắc này:

```
Dòng nào cần chờ kết quả từ browser, server, file, network, timer
→ thường cần await.

Dòng nào chỉ tạo biến, tạo locator, tính toán, nối chuỗi
→ không cần await.
```

Ví dụ cần `await`:

```tsx
await page.goto(url);
await page.locator('#username').fill('Yen');
await page.locator('#submit').click();

const response = await request.get(url);
const responseBody = await response.json();
```

Ví dụ không cần `await`:

```tsx
const usernameInput = page.locator('#username');
const baseURL = '<https://material.playwrightvn.com/api>';
const email = `yen.${Date.now()}@example.com`;
const total = 1 + 2;
```

---

# 22. Ghi nhớ nhanh về bất đồng bộ

```
Đồng bộ:
- Chạy xong ngay
- Dòng trước xong thì dòng sau chạy
- Ví dụ: gán biến, tính toán, nối chuỗi

Bất đồng bộ:
- Không có kết quả ngay
- Cần thời gian để hoàn thành
- Ví dụ: gọi API, mở page, click, fill, đọc JSON

Promise:
- Lời hứa sẽ có kết quả trong tương lai

async:
- Đặt trước function
- Cho phép dùng await bên trong

await:
- Chờ Promise hoàn thành
- Lấy kết quả thật rồi mới chạy tiếp
```