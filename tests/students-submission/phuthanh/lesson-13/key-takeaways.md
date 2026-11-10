# Playwright Test – Kiến Thức Tổng Hợp

---

# 1. Object Destructuring trong JavaScript/TypeScript

## Overview

**Destructuring** (phân rã cấu trúc) là cú pháp cho phép **trích xuất** giá trị từ object (hoặc array) và gán vào các biến riêng lẻ trong một dòng code duy nhất.

> **Tại sao cần biết?** Playwright Test sử dụng destructuring **rất nhiều** — từ việc lấy `page`, `request` trong fixture, đến việc trích xuất config, response data. Nắm vững destructuring giúp bạn đọc hiểu code test nhanh hơn.
> 

## Core Concepts

### Bản chất

- **Không phá hủy** object gốc — chỉ **sao chép giá trị** từ thuộc tính vào biến mới.
- Tên biến **phải khớp** với tên thuộc tính (trừ khi dùng alias).
- Chỉ lấy những thuộc tính bạn cần, phần còn lại bị bỏ qua.

### Không dùng Destructuring (cách truyền thống)

```tsx
const myClass = {
  school: "QA Academy",
  course: "Playwright",
  students: 30
};

// Truy cập từng thuộc tính riêng lẻ
const school = myClass.school;     // "QA Academy"
const course = myClass.course;     // "Playwright"
const students = myClass.students; // 30
```

### Dùng Destructuring (cách hiện đại)

```tsx
const myClass = {
  school: "QA Academy",
  course: "Playwright",
  students: 30
};

// Một dòng duy nhất — lấy đúng thuộc tính cần dùng
const { school, course } = myClass;

console.log(school);  // "QA Academy"
console.log(course);  // "Playwright"
```

> **Quy tắc:** Tên biến bên trong `{ }` phải trùng với tên thuộc tính của object.
> 

## Syntax & Examples

### 1. Basic Destructuring — Lấy một hoặc nhiều thuộc tính

```tsx
const user = { name: "An", role: "QA", level: "Junior" };

const { name } = user;                  // Lấy 1 thuộc tính
const { name, role, level } = user;     // Lấy nhiều thuộc tính

console.log(name);  // "An"
console.log(role);  // "QA"
console.log(level); // "Junior"
```

### . Default Value — Giá trị mặc định khi thuộc tính không tồn tại

```tsx
const config = { baseURL: "<https://example.com>" };

// timeout không tồn tại trong config → dùng giá trị mặc định 30000
const { baseURL, timeout = 30000 } = config;

console.log(baseURL); // "<https://example.com>"
console.log(timeout); // 30000
```

> **Lưu ý:** Default value chỉ được dùng khi thuộc tính có giá trị `undefined`. Nếu thuộc tính là `null` hoặc `0`, default value **không** được áp dụng.
> 

```tsx
const obj = { value: null };
const { value = 10 } = obj;
console.log(value); // null (KHÔNG phải 10)
```

### 3. Alias (Rename) — Đặt tên khác cho biến

```tsx
const response = { status: 200, statusText: "OK" };

// Đổi tên: status → statusCode, statusText → message
const { status: statusCode, statusText: message } = response;

console.log(statusCode); // 200
console.log(message);    // "OK"
// console.log(status);  // ❌ ReferenceError — tên gốc không tồn tại
```

> **Khi nào dùng alias?**
> 
> - Tên thuộc tính trùng với biến đã có.
> - Tên thuộc tính không rõ nghĩa, muốn đặt lại cho dễ đọc.

### 4. Nested Destructuring — Trích xuất object lồng nhau

```tsx
const testResult = {
  testName: "Login Test",
  result: {
    status: "passed",
    duration: 1500
  }
};

// Destructuring sâu vào object `result`
const { testName, result: { status, duration } } = testResult;

console.log(testName); // "Login Test"
console.log(status);   // "passed"
console.log(duration); // 1500
// console.log(result); // ❌ ReferenceError — `result` chỉ là "đường dẫn", không phải biến
```

### 5. Rest Operator — Lấy phần còn lại

```tsx
const testConfig = {
  browser: "chromium",
  headless: true,
  timeout: 5000,
  retries: 2
};

const { browser, ...otherConfig } = testConfig;

console.log(browser);     // "chromium"
console.log(otherConfig); // { headless: true, timeout: 5000, retries: 2 }
```

### 6. Destructuring trong Function Parameters — Hay gặp trong Playwright

```tsx
// Playwright fixture dùng destructuring ở tham số hàm
test('login test', async ({ page, request }) => {
  // page và request được destructure từ fixture object
  await page.goto('<https://example.com>');
});
```

```tsx
// Destructuring tham số hàm thông thường
function printUser({ name, role }: { name: string; role: string }) {
  console.log(`${name} - ${role}`);
}

printUser({ name: "An", role: "QA" }); // "An - QA"
```

## Comparison

| Kỹ thuật | Cú pháp | Khi nào dùng |
| --- | --- | --- |
| **Basic** | `const { a, b } = obj` | Lấy thuộc tính đơn giản |
| **Default** | `const { a = 10 } = obj` | Thuộc tính có thể không tồn tại |
| **Alias** | `const { a: newName } = obj` | Đổi tên biến cho rõ nghĩa |
| **Nested** | `const { a: { b } } = obj` | Object lồng nhau |
| **Rest** | `const { a, ...rest } = obj` | Tách 1 phần, giữ phần còn lại |
| **Params** | `function({ a, b })` | Destructure tham số hàm |

## Best Practices

✅ **Nên làm:**

- Chỉ destructure những thuộc tính bạn thực sự cần dùng.
- Dùng default value cho config/option để tránh `ndefined`.
- Dùng alias khi tên thuộc tính không rõ nghĩa.

❌ **Tránh làm:**

- Destructure quá sâu (>2 cấp) — khó đọc, khó debug.
- Nhầm lẫn giữa **Object destructuring** `{ }` và **Array destructuring** `[ ]`.

## Key Takeaways

- Destructuring = trích xuất giá trị từ object vào biến, **không** phá hủy object gốc.
- Playwright dùng destructuring ở **mọi nơi**: fixture params `({ page })`, config, response.
- Nhớ 5 biến thể: basic, default, alias, nested, rest.

---

# . Fixtures trong Playwright Test

## Overview

**Fixture** là cơ chế cốt lõi của Playwright Test để **cung cấp môi trường** (environment) cho mỗi test. Mỗi test nhận được các object cần thiết (page, browser, context...) thông qua fixture — thay vì tự tạo trong `beforeEach`/`afterEach`.

> **Hình dung đơn giản:** Fixture giống như một **bàn thí nghiệm đã chuẩn bị sẵn** — bạn chỉ cần ngồi vào và thực hiện test, không cần tự setup thiết bị.
> 

## Core Concepts

### Fixture giải quyết những bài toán gì?

| Bài toán | Cách cũ (beforeEach) | Cách mới (Fixture) |
| --- | --- | --- |
| Setup/Teardown | Viết trong `beforeEach`/`afterEach` | Gói gọn trong fixture, tự động cleanup |
| Chia sẻ object giữa test | Biến global, dễ conflict | Mỗi test nhận instance riêng |
| Môi trường test độc lập | Khó đảm bảo isolation (sự độc lập) | Mỗi test có fixture riêng biệt |
| Mở rộng khả năng test | Viết helper function rời rạc | Extend fixture, có type-safety |
| Nhóm test theo ngữ nghĩa | Dùng `describe` lồng nhau | Fixture tự tổ chức theo dependency |

### Cách Fixture hoạt động

```
Test yêu cầu fixture → Playwright tạo fixture → Test chạy → Playwright dọn dẹp fixture
                              ↑                                       ↓
                         (setup code)                          (teardown code)
```

1. **Lazy initialization:** Fixture chỉ được tạo khi test **thực sự yêu cầu** (destructure nó).
2. **Isolation:** Mỗi test nhận instance riêng — test A không ảnh hưởng test B.
3. **Auto cleanup:** Code sau `await use()` tự động chạy sau khi test kết thúc (teardown).

### Built-in Fixtures

Playwright cung cấp sẵn các fixture sau:

| Fixture | Type | Scope | Mô tả |
| --- | --- | --- | --- |
| `page` | `Page` | Per test | Một tab browser riêng biệt cho mỗi test |
| `context` | `BrowserContext` | Per test | Browser context (giống cửa sổ incognito) |
| `browser` | `Browser` | Per worker | Instance browser, chia sẻ giữa các test trong cùng worker |
| `browserName` | `string` | Per worker | Tên browser đang chạy: `chromium`, `firefox`, `webkit` |
| `request` | `APIRequestContext` | Per test | Gửi API request mà không cần browser |

> **Scope quan trọng:**
> 
> - **Per test**: Tạo mới cho mỗi test → đảm bảo isolation.
> - **Per worker**: Tạo một lần, dùng chung cho nhiều test trong worker → tiết kiệm tài nguyên.

### Mối quan hệ giữa các Built-in Fixture

```
browser (per worker)
   └── context (per test)
          └── page (per test)
```

- `browser` tạo `context`, `context` tạo `page`.
- Khi bạn dùng `page`, Playwright tự động tạo `context` và `browser` phía sau.

## Syntax & Examples

### Sử dụng Built-in Fixture

```tsx
import { test, expect } from '@playwright/test';

// Destructure fixture `page` từ tham số
test('basic navigation', async ({ page }) => {
  await page.goto('<https://playwright.dev>');
  await expect(page).toHaveTitle(/Playwright/);
});

// Dùng nhiều fixture cùng lúc
test('API + UI test', async ({ page, request }) => {
  // Dùng request fixture để gọi API
  const response = await request.get('/api/users');
  expect(response.ok()).toBeTruthy();

  // Dùng page fixture để kiểm tra UI
  await page.goto('/users');
  await expect(page.locator('.user-list')).toBeVisible();
});
```

### Custom Fixture — Tạo fixture riêng

**Bước 1:** Tạo Page Object Model (POM)

```tsx
// pages/material.page.ts
import { Page } from '@playwright/test';

export class MaterialPage {
  constructor(public page: Page) {}

  async go() {
    await this.page.goto('<https://example.com/materials>');
  }

  async searchMaterial(keyword: string) {
    await this.page.getByPlaceholder('Tìm kiếm').fill(keyword);
    await this.page.getByRole('button', { name: 'Tìm' }).click();
  }
}
```

**Bước 2:** Tạo custom fixture

```tsx
// fixtures/base.fixture.ts
import { test as base, expect } from '@playwright/test';
import { MaterialPage } from '../pages/material.page';

// Khai báo type cho custom fixture
type MyFixtures = {
  materialPage: MaterialPage;
};

// Extend base test với custom fixture
const test = base.extend<MyFixtures>({
  materialPage: async ({ page }, use) => {
    // ===== SETUP (chạy TRƯỚC test) =====
    const materialPage = new MaterialPage(page);
    await materialPage.go();
    await expect(
      materialPage.page.getByText('Tài liệu học automation test')
    ).toBeVisible();

    // ===== HANDOFF (chuyển fixture cho test) =====
    await use(materialPage);

    // ===== TEARDOWN (chạy SAU test) =====
    // Cleanup code ở đây (nếu cần)
    // Ví dụ: await materialPage.clearTestData();
  },
});

export { test };
export { expect } from '@playwright/test';
```

**Bước 3:** Sử dụng trong test

```tsx
// tests/material.spec.ts
import { test, expect } from '../fixtures/base.fixture';

test('search material', async ({ materialPage }) => {
  // materialPage đã được navigate và verify sẵn!
  await materialPage.searchMaterial('Playwright');
  await expect(materialPage.page.locator('.result')).toBeVisible();
});
```

### Fixture nâng cao — Nhiều fixture, fixture phụ thuộc nhau

```tsx
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';

type MyFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  authenticatedPage: DashboardPage; // fixture đã login sẵn
};

const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  // Fixture phụ thuộc fixture khác
  authenticatedPage: async ({ loginPage, dashboardPage }, use) => {
    await loginPage.goto();
    await loginPage.login('admin', 'password123');
    // dashboardPage giờ đã ở trạng thái authenticated
    await use(dashboardPage);
  },
});

export { test };
```

### Worker-scoped Fixture — Chia sẻ giữa các test

```tsx
import { test as base } from '@playwright/test';

// Fixture worker-scope: khai báo ở generic thứ 2
const test = base.extend<{}, { apiToken: string }>({
  apiToken: [async ({}, use) => {
    // Chạy MỘT LẦN cho cả worker
    const token = await fetchAuthToken();
    await use(token);
  }, { scope: 'worker' }],  // ← Chỉ định scope
});
```

## Comparison — Fixture vs beforeEach/afterEach

| Tiêu chí | `beforeEach` / `afterEach` | Fixture |
| --- | --- | --- |
| **Scope** | File-level | Có thể chia sẻ cross-file |
| **Isolation** | Phải tự quản lý | Tự động isolation |
| **Lazy** | Luôn chạy | Chỉ chạy khi test cần |
| **Composable** | Khó kết hợp | Fixture dùng fixture khác |
| **Type-safe** | Không | Có TypeScript generics |
| **Cleanup** | Dễ quên `afterEach` | Tự động qua `use()` |
| **Reusable** | Copy-paste | Import & extend |

## Best Practices

✅ **Nên làm:**

- Dùng fixture thay vì `beforeEach`/`afterEach` cho setup phức tạp.
- Đặt tên fixture rõ nghĩa: `authenticatedPage`, `testData`, `apiClient`.
- Luôn export cả `test` và `expect` từ fixture file.
- Viết teardown code **sau** `await use()` để đảm bảo cleanup.

❌ **Tránh làm:**

- Đừng tạo fixture quá nhiều tầng phụ thuộc (>3 cấp).
- Đừng dùng worker-scoped fixture cho data có thể thay đổi giữa các test.
- Đừng quên `await` trước `se()` — sẽ gây lỗi khó debug.

## Key Takeaways

- Fixture = **cơ chế cung cấp environment** cho test, thay thế beforeEach/afterEach.
- Cấu trúc fixture: **Setup → `await use(object)` → Teardown**.
- Built-in fixtures: `page`, `context`, `browser`, `browserName`, `request`.
- Custom fixture: dùng `base.extend<Type>({ ... })` để tạo.
- Fixture có **lazy init**, **auto cleanup**, và **isolation** tự động.
- 📖 Docs: https://playwright.dev/docs/test-fixtures

---

# 3. Test Generator (Codegen)

## Overview

**Test Generator** (hay còn gọi **Codegen**) là công cụ tích hợp sẵn trong Playwright, cho phép bạn **ghi lại thao tác trên trình duyệt** và **tự động sinh ra code test** tương ứng. Đây là cách nhanh nhất để tạo test script mà không cần viết code từ đầu.

> **Hình dung:** Bạn thao tác trên web như người dùng bình thường — click, nhập text, navigate — Playwright "nhìn" và viết code test cho bạn.
> 

## Core Concepts

### Cách hoạt động

```
Chạy lệnh codegen → Browser mở ra → Bạn thao tác trên web
                                              ↓
              Code test tự động sinh ← Playwright ghi lại mọi action
```

- Playwright mở **cửa sổ**: browser để thao tác + Playwright Inspector để hiển thị code.
- Mỗi action (click, fill, navigate...) được chuyển thành **một dòng code**.
- Playwright tự chọn **locator tốt nhất** (ưu tiên role-based, text-based).

### Những gì Codegen ghi lại được

| Action | Code sinh ra |
| --- | --- |
| Click vào element | `await page.getByRole('button', { name: 'Submit' }).click()` |
| Nhập text | `await page.getByLabel('Email').fill('test@mail.com')` |
| Navigate | `await page.goto('<https://example.com>')` |
| Select dropdown | `await page.getByLabel('Country').selectOption('VN')` |
| Check/Uncheck | `await page.getByLabel('Remember me').check()` |
| Assert (thêm thủ công) | Dùng toolbar trong Inspector để thêm assertion |

## Syntax & Examples

### Lệnh cơ bản

```bash
# Mở codegen với URL cụ thể
npx playwright codegen <https://example.com>

# Mở codegen không có URL (tự navigate sau)
npx playwright codegen
```

### Các options hữu ích

```bash
# Chỉ định browser
npx playwright codegen --browser=firefox <https://example.com>

# Thiết lập viewport (giả lập mobile)
npx playwright codegen --viewport-size=375,812 <https://example.com>

# Giả lập thiết bị cụ thể
npx playwright codegen --device="iPhone 13" <https://example.com>

# Lưu code ra file
npx playwright codegen --output=tests/generated.spec.ts <https://example.com>

# Chạy với ngôn ngữ khác (mặc định: TypeScript)
npx playwright codegen --target=javascript <https://example.com>

# Giả lập geolocation và timezone
npx playwright codegen --timezone="Asia/Ho_Chi_Minh" --geolocation="10.8,106.6" <https://example.com>
```

### Code sinh ra (ví dụ)

```tsx
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('<https://example.com/login>');
  await page.getByLabel('Email').fill('user@test.com');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByText('Welcome')).toBeVisible();
});
```

### Thêm Assertion trong Codegen

Trong Playwright Inspector toolbar, có các nút để thêm assertion:

| Nút | Assertion sinh ra |
| --- | --- |
| **Assert visibility** | `await expect(page.locator(...)).toBeVisible()` |
| **Assert text** | `await expect(page.locator(...)).toContainText('...')` |
| **Assert value** | `await expect(page.locator(...)).toHaveValue('...')` |

## Best Practices

✅ **Nên làm:**

- Dùng codegen để **tạo bộ khung test nhanh**, sau đó refactor thủ công.
- Review và cải thiện locator sau khi generate (codegen không phải lúc nào cũng chọn locator tốt nhất).
- Thêm assertion thủ công — codegen chủ yếu ghi lại action, ít assertion.
- Tách code generated thành Page Object Model cho dễ maintain.

❌ **Tránh làm:**

- Đừng copy code generated rồi dùng thẳng mà không review.
- Đừng dựa hoàn toàn vào codegen — nó không thể tạo test logic phức tạp (loops, conditions, data-driven).
- Đừng dùng codegen cho API testing.

## Key Takeaways

- Test Generator = công cụ **ghi lại thao tác browser → sinh code test**.
- Lệnh: `npx playwright codegen [URL]`.
- Code generated là **điểm khởi đầu**, không phải sản phẩm cuối — luôn review và refactor.
- Hỗ trợ assertion qua toolbar trong Playwright Inspector.
- 📖 Docs: https://playwright.dev/docs/codegen

---

# 4. Video Recording

## Overview

**Video Recording** là tính năng ghi lại toàn bộ quá trình test chạy dưới dạng **file video** (`.webm`). Giúp bạn **debug** lỗi trực quan và **tạo evidence** cho test report.

> **Khi nào cần?** Khi test fail mà log/screenshot không đủ thông tin — video cho bạn thấy **chính xác** chuyện gì xảy ra trên màn hình theo thời gian thực.
> 

## Core Concepts

### Cách hoạt động

- Playwright ghi lại **mọi frame** hiển thị trên browser trong suốt quá trình test.
- Video được lưu thành file `.webm` trong thư mục output.
- Video chỉ được **finalize** (hoàn thành ghi) sau khi browser context đóng (test kết thúc).

### Các chế độ ghi video

| Mode | Mô tả | Khi nào dùng |
| --- | --- | --- |
| `'off'` | Không ghi video | Mặc định, CI/CD khi không cần evidence |
| `'on'` | Ghi video cho **mọi** test | Cần evidence đầy đủ |
| `'retain-on-failure'` | Chỉ giữ video khi test **fail** | **Khuyến nghị** — tiết kiệm dung lượng |
| `'on-first-retry'` | Ghi video ở lần **retry đầu tiên** | Debug flaky test |

## Syntax & Examples

### Cấu hình trong `playwright.config.ts`

```tsx
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    // Cách 1: Chỉ định mode
    video: 'retain-on-failure',

    // Cách 2: Cấu hình chi tiết với kích thước video
    video: {
      mode: 'on',
      size: { width: 1280, height: 720 },  // Kích thước video
    },
  },

  // Thư mục lưu output (bao gồm video)
  outputDir: 'test-results',
});
```

### Cấu hình cho từng project riêng

```tsx
export default defineConfig({
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        video: 'retain-on-failure',  // Chỉ giữ video khi fail
      },
    },
    {
      name: 'smoke-tests',
      use: {
        video: 'on',  // Luôn ghi video cho smoke test
      },
    },
  ],
});
```

### Cấu hình per-test bằng `test.use()`

```tsx
import { test, expect } from '@playwright/test';

// Bật video cho nhóm test cụ thể
test.describe('Critical flows', () => {
  test.use({ video: 'on' });

  test('checkout flow', async ({ page }) => {
    await page.goto('/checkout');
    // Video sẽ được ghi cho test này
  });
});
```

### Truy cập video trong test (nâng cao)

```tsx
test('test with video path', async ({ page }, testInfo) => {
  await page.goto('<https://example.com>');
  // ... test actions

  // Lấy đường dẫn video sau khi test chạy xong
  const videoPath = await page.video()?.path();
  console.log('Video saved at:', videoPath);

  // Attach video vào test report
  if (videoPath) {
    await testInfo.attach('test-video', {
      path: videoPath,
      contentType: 'video/webm',
    });
  }
});
```

### Cấu trúc thư mục output

```
test-results/
├── test-login-chromium/
│   ├── video.webm          ← Video của test
│   └── test-failed-1.png   ← Screenshot (nếu có)
├── test-checkout-chromium/
│   └── video.webm
```

## Comparison — Video vs Screenshot vs Trace

| Tiêu chí | Video | Screenshot | Trace |
| --- | --- | --- | --- |
| **Dạng output** | `.webm` file | `.png` file | `.zip` file |
| **Thông tin** | Toàn bộ quá trình | Một thời điểm | Actions + DOM + Network |
| **Dung lượng** | Lớn (MB) | Nhỏ (KB) | Trung bình (MB) |
| **Debug power** | Trực quan, dễ xem | Hạn chế | Rất mạnh (time-travel) |
| **Dùng khi** | Demo, evidence | Quick check | Deep debug |
| **Config key** | `video` | `screenshot` | `trace` |

> **💡 Tip:** Kết hợp `video: 'retain-on-failure'` + `trace: 'retain-on-failure'` để có đầy đủ evidence khi test fail mà không tốn dung lượng khi test pass.
> 

## Best Practices

✅ **Nên làm:**

- Dùng `'retain-on-failure'` trong CI/CD — chỉ lưu video khi cần.
- Thiết lập `size` hợp lý (1280×720) để cân bằng chất lượng và dung lượng.
- Attach video vào test report (HTML Reporter tự động làm điều này).
- Kết hợp với **Trace Viewer** để debug hiệu quả hơn.

❌ **Tránh làm:**

- Đừng bật `'on'` cho toàn bộ test suite trên CI — tốn dung lượng storage rất nhanh.
- Đừng quên cấu hình `.gitignore` cho thư mục `test-results/` — video không nên push lên git.

## Key Takeaways

- Video Recording ghi lại **toàn bộ quá trình test** dưới dạng `.webm`.
- 4 mode: `off`, `on`, `retain-on-failure` (khuyến nghị), `on-first-retry`.
- Cấu hình trong `playwright.config.ts` → `se.video`.
- Kết hợp với Trace Viewer và Screenshot để debug toàn diện.
- Luôn dùng `retain-on-failure` trên CI/CD để tiết kiệm dung lượng.
- 📖 Docs: https://playwright.dev/docs/videos