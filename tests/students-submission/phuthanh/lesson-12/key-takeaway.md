# Playwright Automation: Async/Await & Kiến Trúc API Object Model (AOM)

!image.png

---

## 📑 MỤC LỤC

- 1. Phần 1: Cơ Chế Bất Đồng Bộ (Async/Await) Trong Playwright
    - 1.1. Overview
    - 1.2. Core Concepts: Event Loop & Promises
    - 1.3. Quy Tắc Vàng: Khi Nào Dùng `await` vs Không Dùng `await`
    - 1.4. Phân Biệt Web-First Assertions vs Generic Assertions
    - 1.5. Common Gotchas & Best Practices
- 2. Phần 2: Áp Dụng POM Vào API Testing (API Object Model - AOM)
    - 2.1. Overview: Khái Niệm AOM / ROM
    - 2.2. Core Concepts: `APIRequestContext` & Cấu Trúc AOM
    - 2.3. Các Design Pattern Tổ Chức POM Trong Playwright
    - 2.4. Giải Mã: Vì Sao Singleton & Factory Là Anti-Pattern Trong Playwright?
    - 2.5. Code Minh Họa Chuẩn Thực Tế (Production-Ready Code)
    - 2.6. Chiến Lược Quản Lý BaseURL & Authentication Token
    - 2.7. So Sánh: `expect(response).toBeOK()` vs `expect(response.status()).toBe(200)`
- 3. Key Takeaways Cho Junior QA

---

# 1. Phần 1: Cơ Chế Bất Đồng Bộ (Async/Await) Trong Playwright

## 1.1. Overview

JavaScript là ngôn ngữ **đơn luồng (single-threaded)** nhưng có cơ chế non-blocking I/O nhờ **Event Loop**.
Trong kiểm thử tự động (Automation Testing), hầu như mọi hành động đều cần thời gian để xử lý qua mạng (Network latency), giao tiếp giữa tiến trình Node.js và tiến trình Browser (IPC - Inter-Process Communication), hoặc chờ server phản hồi.

Do đó, Playwright được thiết kế 100% hướng bất đồng bộ (asynchronous-first). Cú pháp `async/await` giúp code bất đồng bộ trông tuần tự, trực quan và dễ đọc như code đồng bộ.

---

## 1.2. Core Concepts: Event Loop & Promises

```
+-------------------------------------------------------------+
|                      CALL STACK                             |
|  [ await page.click('#submit') ] ---> Đẩy sang Web API/IPC  |
+-------------------------------------------------------------+
                               |
                               v
+-------------------------------------------------------------+
|               EVENT LOOP / MICROTASK QUEUE                  |
|  Đợi browser click xong -> Trả Promise resolved về Stack    |
+-------------------------------------------------------------+
```

1. **`async` keyword:**
    - Đặt trước khai báo hàm (ví dụ: `async () => {}` hoặc `async function foo() {}`).
    - Tự động bọc giá trị trả về của hàm vào một `Promise<T>`.
2. **`await` keyword:**
    - Chỉ được dùng bên trong hàm `async`.
    - Tạm dừng thực thi các dòng code tiếp theo trong hàm đó cho tới khi Promise được giải quyết (`resolved` hoặc `rejected`).
3. **Cơ chế Auto-waiting của Playwright:**
    - Khi gọi `await locator.click()`, Playwright tự động chờ element thỏa mãn các điều kiện: **Visible**, **Stable** (không animation), **Receives Events**, và **Enabled**.
    - Tuy nhiên, thao tác này trả về một `Promise` nên **bắt buộc phải có `await`** để Playwright thực sự hoàn tất toàn bộ chu trình chờ và click.

---

## 1.3. Quy Tắc Vàng: Khi Nào Dùng `await` vs Không Dùng `await`

| Hành động | Cú pháp | Cần `await`? | Lý do kỹ thuật |
| --- | --- | --- | --- |
| **Tạo Locator** | `page.locator('button')`<br>`page.getByRole('button')` | ❌ **KHÔNG** | `locator` là **Lazy Pointer** (con trỏ trễ). Lúc này Playwright chỉ định nghĩa selector chứ chưa hề truy vấn DOM của browser. Hàm này là synchronous. |
| **Tương tác Browser / Page** | `page.goto(url)`<br>`page.waitForURL(url)` | ✅ **BẮT BUỘC** | Phải gửi lệnh qua WebSocket/CDP tới Browser process và chờ network navigation hoàn tất. |
| **Thao tác Element (Actions)** | `locator.click()`<br>`locator.fill('text')`<br>`locator.selectOption('1')` | ✅ **BẮT BUỘC** | Cần thực hiện chuỗi Actionability checks và dispatch sự kiện sang browser; trả về `Promise<void>`. |
| **Web-First Assertions** | `expect(locator).toBeVisible()`<br>`expect(locator).toHaveText('Hi')` | ✅ **BẮT BUỘC** | Tự động retry trong khoảng thời gian timeout (mặc định 5s) cho đến khi element thỏa mãn condition. Trả về `Promise<void>`. |
| **Generic Assertions** | `expect(response.status()).toBe(200)`<br>`expect(users.length).toBe(10)` | ❌ **KHÔNG** | So sánh 2 giá trị đã có sẵn trong bộ nhớ RAM tại thời điểm đó (Synchronous check). |
| **Gọi API Request** | `request.get('/api/users')`<br>`request.post('/api/login')` | ✅ **BẮT BUỘC** | Gửi HTTP request qua mạng và chờ HTTP response trả về. |
| **Trích xuất dữ liệu Response** | `response.json()`<br>`response.text()` | ✅ **BẮT BUỘC** | Stream dữ liệu từ network stream và parse cú pháp JSON là tác vụ async, trả về `Promise<T>`. |
| **Lấy thuộc tính đồng bộ của Response** | `response.status()`<br>`response.ok()`<br>`response.url()` | ❌ **KHÔNG** | Sau khi `response` đã có, các metadata này đã nằm sẵn trên object. |

---

## 1.4. Phân Biệt Web-First Assertions vs Generic Assertions

> 💡 **Callout Quan Trọng**: Lỗi phổ biến nhất của Junior QA là quên `await` ở assertion hoặc dùng nhầm assertion loại đồng bộ cho các phần tử UI đang chờ render.
> 

```tsx
// ❌ SAI LẦM: Quên await trên Web-First Assertion
// Test có thể PASS sai (False Positive) hoặc pass trước khi element kịp render!
expect(page.locator('.success-alert')).toBeVisible();

// ✅ ĐÚNG: Web-First Assertion (tự động retry đến 5s)
await expect(page.locator('.success-alert')).toBeVisible();

// ✅ ĐÚNG: Generic Assertion (so sánh giá trị thuần túy, không retry)
const status = response.status();
expect(status).toBe(200); // KHÔNG cần await
```

---

## 1.5. Common Gotchas & Best Practices

### Cạm bẫy 1: Quên `await` dẫn đến Race Condition & Flaky Test

Nếu bạn viết:

```tsx
// ❌ SAI: page.click không được await
page.click('#submit-btn');
await expect(page.locator('.message')).toHaveText('Done');
```

Code sẽ gửi lệnh `click` nhưng không chờ lệnh này chạy xong mà nhảy ngay sang kiểm tra `.message`. Test sẽ thất bại ngẫu nhiên tùy thuộc vào tốc độ mạng và CPU.

### Cạm bẫy 2: Dùng `Array.prototype.forEach` với hàm `async`

`forEach` không chờ `Promise` bên trong hoàn thành!

```tsx
// ❌ SAI: forEach chạy đồng bộ và bỏ qua các await bên trong
items.forEach(async (item) => {
  await page.locator(`#${item}`).click();
});

// ✅ ĐÚNG: Dùng vòng lặp for...of tuần tự
for (const item of items) {
  await page.locator(`#${item}`).click();
}

// ✅ ĐÚNG: Hoặc chạy song song bằng Promise.all nếu các thao tác độc lập
await Promise.all(items.map(item => page.locator(`#${item}`).click()));
```

---

# 2. Phần 2: Áp Dụng POM Vào API Testing (API Object Model - AOM)

## 2.1. Overview: Khái Niệm AOM / ROM

Trong UI Automation, **Page Object Model (POM)** trừu tượng hóa các trang web thành các Class đại diện (encapsulate locators & UI interactions).

Khi kiểm thử API, mô hình này được áp dụng tương tự và thường được gọi là:

- **API Object Model (AOM)**, hoặc
- **Request Object Model (ROM)** / **Service Object Model**.

### Mục đích:

- Gom nhóm các endpoints theo domain/nghiệp vụ (ví dụ: `AuthApi`, `UserApi`, `ProductApi`).
- Tập trung hóa URL paths, payload contracts, headers, authentication.
- Khi API thay đổi đường dẫn hoặc tham số, chỉ cần sửa ở đúng 1 class API Object duy nhất thay vì sửa hàng loạt test cases.

---

## 2.2. Core Concepts: `APIRequestContext` & Cấu Trúc AOM

Khác với UI sử dụng `Page`, API Testing trong Playwright sử dụng interface **`APIRequestContext`**.

Một AOM chuẩn bao gồm 3 lớp:

1. **Base API Class**: Quản lý `APIRequestContext`, `baseURL`, headers chung, và các hàm helper xử lý lỗi/logging.
2. **Domain API Classes**: Kế thừa `BaseAPI` (hoặc nhận `APIRequestContext`), chứa các methods nghiệp vụ (`createUser`, `getProfile`, `updateSettings`).
3. **Test Specs / Test Cases**: Chỉ gọi các method nghiệp vụ và assert kết quả trả về.

```
+-------------------------------------------------------+
|                       TEST SPEC                       |
|   test('should create user', async ({ userApi }) =>   |
+-------------------------------------------------------+
                           |
                           v
+-------------------------------------------------------+
|             DOMAIN API CLASS (UserApi.ts)             |
|   createUser(data) { return this.post('/users', ...)} |
+-------------------------------------------------------+
                           |
                           v
+-------------------------------------------------------+
|             BASE API CLASS (BaseApi.ts)               |
|   - Holds APIRequestContext                           |
|   - Handles Auth Headers, Logging, Base URL           |
+-------------------------------------------------------+
                           |
                           v
+-------------------------------------------------------+
|           PLAYWRIGHT APIRequestContext                |
+-------------------------------------------------------+
```

---

## 2.3. Các Design Pattern Tổ Chức POM Trong Playwright

### Style 1: Inheritance (Kế thừa từ Base Page / Base API)

- **Cách làm**: `BaseApi` nắm giữ `request: APIRequestContext` và `baseURL`. Các class con `UserApi`, `AuthApi` kế thừa lại (`extends BaseApi`).
- **Lưu ý quan trọng**: Tuyệt đối **không** áp dụng kiểu "Page B kế thừa Page A" (ví dụ `DashboardPage extends LoginPage`). Đây là kiến trúc phản mẫu (Anti-pattern) gây phụ thuộc chéo chặt chẽ (tight coupling). Chỉ kế thừa từ class gốc chung (`BaseApi`).

### Style 2: POM Manager (Page Object / API Manager)

- **Cách làm**: Một class trung tâm khởi tạo và nắm giữ toàn bộ các Page / API Objects.
- **Ưu điểm**:
    - Test specs chỉ cần import một `POManager` duy nhất.
    - Sử dụng cơ chế **Lazy Initialization** (chỉ khởi tạo khi thực sự được gọi đến).
    - Giữ các domain objects hoàn toàn độc lập với nhau.

### Style 3: Return other POM (Fluent Interface / Method Chaining)

- **Cách làm**: Method của một Object trả về instance của Object tiếp theo trong luồng nghiệp vụ.
- **Ví dụ**: `await loginPage.login(user, pass)` trả về `new DashboardPage(page)`.
- **Ưu điểm**: Code test ngắn gọn, mang tính kể chuyện (story-like chaining).
- **Nhược điểm**: Làm cứng luồng nghiệp vụ (nếu login thất bại hoặc chuyển hướng sang trang khác thì phải viết overload hoặc return type phức tạp).

### Style 4 (Khuyên dùng nhất): Custom Fixtures (Playwright Idiomatic Way)

- Playwright có cơ chế Dependency Injection dựng sẵn cực kỳ mạnh mẽ mang tên **Fixtures**.
- Khởi tạo thẳng các API / Page Object vào test context. Không cần tạo POManager thủ công trong từng file test.

---

## 2.4. Giải Mã: Vì Sao Singleton & Factory Là Anti-Pattern Trong Playwright?

> ⚠️ **Cảnh Báo Kỹ Thuật**: Ghi chú gốc của bạn có nhắc: *"Singleton, Factory pattern không được recommend khi xài Playwright"*. Dưới đây là lý do bản chất mà mọi QA Engineer cần nắm rõ:
> 

| Tiêu chí | Classical Singleton Pattern | Cơ chế Playwright Workers | Hậu quả nếu dùng Singleton |
| --- | --- | --- | --- |
| **Bản chất** | Duy trì đúng 1 instance tĩnh (static) duy nhất trên toàn hệ thống. | Playwright chạy tests **song song (parallel)** trên nhiều Worker Process độc lập (Node.js child processes). | 1. **Data Leakage & Race Condition**: Khi 2 tests chạy đồng thời, cùng ghi đè biến `token` hoặc `request` trên Singleton sẽ gây xung đột dữ liệu ngẫu nhiên.<br>2. **Context Isolation bị phá vỡ**: Playwright cam kết mỗi test có một isolated browser context / request context sạch sẽ. Singleton phá bỏ tính độc lập này. |

### Vậy dùng gì thay thế?

👉 **Dùng Playwright Test Fixtures**!
Fixtures chính là dạng Factory Pattern được thiết kế riêng cho mô hình đa tiến trình của Playwright, tự động tạo mới (hoặc share ở phạm vi worker) và tự động dọn dẹp (tear-down) khi test kết thúc.

---

## 2.5. Code Minh Họa Chuẩn Thực Tế (Production-Ready Code)

### Bước 1: Base API Class (`base.api.ts`)

```tsx
import { APIRequestContext, APIResponse } from '@playwright/test';

export abstract class BaseApi {
  protected readonly request: APIRequestContext;
  protected readonly baseURL: string;

  constructor(request: APIRequestContext, baseURL = process.env.API_BASE_URL || '') {
    this.request = request;
    this.baseURL = baseURL;
  }

  // Wrapper giúp log request/response hoặc gắn headers mặc định
  protected async post(endpoint: string, options?: Parameters<APIRequestContext['post']>[1]): Promise<APIResponse> {
    return this.request.post(`${this.baseURL}${endpoint}`, options);
  }

  protected async get(endpoint: string, options?: Parameters<APIRequestContext['get']>[1]): Promise<APIResponse> {
    return this.request.get(`${this.baseURL}${endpoint}`, options);
  }
}
```

### Bước 2: Domain API Class (`user.api.ts`)

```tsx
import { APIRequestContext, APIResponse } from '@playwright/test';
import { BaseApi } from './base.api';

export interface CreateUserPayload {
  name: string;
  job: string;
}

export class UserApi extends BaseApi {
  private readonly endpoint = '/api/users';

  constructor(request: APIRequestContext, token?: string) {
    super(request);
  }

  async createUser(payload: CreateUserPayload): Promise<APIResponse> {
    return this.post(this.endpoint, {
      data: payload,
    });
  }

  async getUserById(id: number | string): Promise<APIResponse> {
    return this.get(`${this.endpoint}/${id}`);
  }
}
```

### Bước 3: Cách 1 - Sử Dụng API Manager với Lazy Loading (`api-manager.ts`)

```tsx
import { APIRequestContext } from '@playwright/test';
import { UserApi } from './user.api';

export class ApiManager {
  private readonly request: APIRequestContext;
  private _userApi?: UserApi;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  // Lazy Initialization: Chỉ khởi tạo khi được gọi đến
  get userApi(): UserApi {
    if (!this._userApi) {
      this._userApi = new UserApi(this.request);
    }
    return this._userApi;
  }
}
```

### Bước 4: Cách 2 (Khuyên Dùng) - Tích Hợp Playwright Fixtures (`fixtures.ts`)

```tsx
import { test as base } from '@playwright/test';
import { UserApi } from './user.api';
import { ApiManager } from './api-manager';

// Định nghĩa kiểu dữ liệu cho fixtures
type MyFixtures = {
  apiManager: ApiManager;
  userApi: UserApi;
};

export const test = base.extend<MyFixtures>({
  apiManager: async ({ request }, use) => {
    await use(new ApiManager(request));
  },
  userApi: async ({ request }, use) => {
    // Tự động inject userApi vào test spec với request context riêng biệt
    await use(new UserApi(request));
  },
});

export { expect } from '@playwright/test';
```

### Bước 5: Viết Test Case Hoàn Chỉnh (`user.spec.ts`)

```tsx
import { test, expect } from './fixtures';

test.describe('User Management API Tests', () => {
  test('POST /api/users - Should create user successfully', async ({ userApi }) => {
    // 1. Arrange payload
    const payload = {
      name: 'Nguyen Van QA',
      job: 'Automation Engineer',
    };

    // 2. Act
    const response = await userApi.createUser(payload);

    // 3. Assert (Dùng toBeOK để tự động debug log nếu thất bại)
    expect(response).toBeOK();
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body).toHaveProperty('id');
  });
});
```

---

## 2.6. Chiến Lược Quản Lý BaseURL & Authentication Token

### 1. Cấu hình BaseURL qua `playwright.config.ts`

Thay vì hardcode baseURL trong từng file, hãy cấu hình ở file config gốc:

```tsx
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: process.env.API_BASE_URL || '<https://reqres.in>',
    extraHTTPHeaders: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  },
});
```

Khi dùng fixture `request`, Playwright tự động gán `baseURL` này vào mọi tương tác.

### 2. Quản lý Authentication Token chuyên nghiệp

Có 2 cách xử lý token:

1. **Dynamic Bearer Token qua Fixture:**
    
    ```tsx
    export const test = base.extend<{ authUserApi: UserApi }>({
      authUserApi: async ({ playwright }, use) => {
        const token = await fetchAuthToken(); // gọi hàm login lấy token
        const authedContext = await playwright.request.newContext({
          extraHTTPHeaders: {
            Authorization: `Bearer ${token}`,
          },
        });
        await use(new UserApi(authedContext));
        await authedContext.dispose(); // Dọn dẹp context sau khi test xong
      },
    });
    ```
    
2. **Global Setup (Lưu Storage State / Environment):** Phù hợp nếu token dùng chung cho toàn bộ test suite.

---

## 2.7. So Sánh: `expect(response).toBeOK()` vs `expect(response.status()).toBe(200)`

> 💡 **Khuyến nghị từ Playwright Core Team**: Hãy ưu tiên dùng `expect(response).toBeOK()` trong hầu hết trường hợp kiểm tra gọi API thành công!
> 

| Tiêu chí | `expect(response).toBeOK()` | `expect(response.status()).toBe(200)` |
| --- | --- | --- |
| **Dải kiểm tra** | Chấp nhận tất cả mã HTTP thành công trong dải **200 đến 299** (`response.ok()`). | Kiểm tra **chính xác tuyệt đối mã 200** (nếu trả về 201 Created hoặc 204 No Content sẽ Fail). |
| **Khả năng Debug khi Fail** | ⭐⭐⭐ **Xuất sắc**: Khi fail (ví dụ 400 hoặc 500), Playwright **tự động in Status Code kèm Response Body** ra terminal log. Bạn biết ngay lỗi gì mà không cần `console.log(await response.text())`. | ⭐ **Kém hơn**: Chỉ báo dòng chữ: `Expected: 200, Received: 500`. Bạn không biết nội dung lỗi bên trong là gì nếu không log thêm. |
| **Trường hợp khuyên dùng** | Dùng khi chỉ cần xác nhận API gọi thành công hoặc trước khi parse `response.json()`. | Dùng khi test case có yêu cầu nghiệp vụ bắt buộc phải đúng status code cụ thể (ví dụ: POST phải ra 201, DELETE ra 204, hoặc GET ra 200). |

---

# 3. Key Takeaways Cho Junior QA

1. **Quy tắc vàng của `await`:**
    - Hành động có giao tiếp I/O, network, hoặc DOM action (`click`, `fill`, `goto`, `request.post`) ➔ **Cần `await`**.
    - Định nghĩa locator (`page.locator`) ➔ **Không `await`** (vì nó là lazy).
    - Assertion trên UI (`expect(locator).toBe...`) ➔ **Cần `await`** (Web-first, có auto-retry).
    - Assertion so sánh giá trị thuần (`expect(val).toBe(...)`) ➔ **Không `await`**.
2. **AOM (API Object Model):** Tách biệt rành mạch giữa **Test Spec** (chứa logic kịch bản & assertions) và **API Object** (chứa endpoints & HTTP call logic).
3. **Tuyệt đối tránh Singleton:** Không dùng `static instance` cho Page/API Object vì Playwright chạy đa luồng Worker song song, sẽ gây race conditions và rò rỉ dữ liệu giữa các tests.
4. **Tận dụng Fixtures:** Đây là "vũ khí bí mật" của Playwright giúp Dependency Injection sạch sẽ, độc lập, và chuẩn engineering nhất.
5. **Debug API nhanh:** Luôn đặt `expect(response).toBeOK()` trước khi đọc JSON body để nhận log báo lỗi chi tiết tự động từ Playwright.