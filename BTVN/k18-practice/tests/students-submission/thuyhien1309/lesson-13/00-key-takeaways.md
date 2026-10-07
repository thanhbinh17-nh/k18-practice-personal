
---

## 1. Object destructuring

### 1.1. Là gì

Cú pháp ES6 cho phép "bóc" các thuộc tính của object ra thành các biến riêng, theo tên thuộc tính.

### 1.2. Giải quyết bài toán gì

- Tránh viết lặp `obj.a`, `obj.b`, `obj.c` nhiều lần.
- Code ngắn gọn, dễ đọc hơn.
- Có thể đặt tên mới, gán giá trị mặc định, và lấy thuộc tính lồng nhau.
- Đây là nền tảng để hiểu cú pháp `async ({ page }) => {}` trong Playwright.

### 1.3. Ví dụ: không dùng và có dùng

```javascript
const user = { name: "An", age: 25, address: { city: "Hà Nội" } };

// Không dùng destructuring
const name = user.name;
const age = user.age;
const city = user.address.city;

// Có dùng destructuring
const { name, age, address: { city } } = user;

// Đổi tên + giá trị mặc định
const { name: userName, role = "guest" } = user;
```

Trong Playwright, Playwright truyền vào test một object chứa nhiều fixture, và bạn chỉ "bóc" cái cần dùng:

```javascript
// Không dùng
test('demo', async (args) => {
  await args.page.goto('https://example.com');
});

// Có dùng: chỉ lấy page, không lấy browser, context...
test('demo', async ({ page }) => {
  await page.goto('https://example.com');
});
```

---

## 2. Fixture

### 2.1. Là gì

Fixture là môi trường/tài nguyên được chuẩn bị sẵn cho test (page, context, dữ liệu, trang đã login...). Test chỉ cần khai báo tên fixture trong `{ }`, Playwright sẽ tự **setup trước test** và **teardown (dọn dẹp) sau test**.

### 2.2. Giải quyết bài toán gì

- Tránh lặp code setup/teardown ở mỗi test (như `beforeEach`/`afterEach` lặp đi lặp lại).
- Mỗi test có môi trường **độc lập, sạch sẽ**.
- Chỉ khởi tạo cái test thực sự cần (lazy), giúp chạy nhanh hơn.
- Dễ tái sử dụng và chia sẻ giữa nhiều file test.

### 2.3. Ví dụ: không có fixture và có fixture

** Không có fixture: lặp setup ở mọi nơi**

```typescript
test.describe('Dashboard', () => {
  let loginPage: LoginPage;
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('admin', '123456');
  });
  test('xem danh sách', async ({ page }) => { /* ... */ });
});
// File khác lại phải copy beforeEach này
```

** Có fixture: định nghĩa 1 lần, dùng mọi nơi**

```typescript
// fixtures.ts
import { test as base, Page } from '@playwright/test';

export const test = base.extend<{ loggedInPage: Page }>({
  loggedInPage: async ({ page }, use) => {
    // Setup
    await page.goto('/login');
    await page.fill('#user', 'admin');
    await page.fill('#pass', '123456');
    await page.click('button[type=submit]');

    await use(page);   // test chạy tại đây

    // Teardown (nếu cần)
  },
});
export { expect } from '@playwright/test';
```

```typescript
// dashboard.spec.ts
import { test, expect } from './fixtures';

test('xem danh sách', async ({ loggedInPage }) => {
  await expect(loggedInPage.locator('h1')).toHaveText('Dashboard');
});
```
## 3. Test generator (Codegen)

### 3.1. Là gì

Công cụ của Playwright cho phép **ghi lại thao tác của bạn trên trình duyệt và tự sinh ra code test**.

### 3.2. Giải quyết bài toán gì

- Viết test nhanh, đặc biệt cho người mới.
- Tự gợi ý locator tốt (ưu tiên `getByRole`, `getByText`, `getByLabel`...).
- Giúp khám phá cách viết locator cho các element khó.
- Tạo bản nháp ban đầu, sau đó tinh chỉnh lại (không nên dùng nguyên xi cho dự án lớn).

### 3.3. Sử dụng test generator trong Playwright

```bash
# Mở codegen cho 1 trang
npx playwright codegen https://example.com

```

Khi chạy sẽ mở 2 cửa sổ: **trình duyệt** (để bạn thao tác) và **Playwright Inspector** (hiển thị code sinh ra). Trong đó bạn có thể:

- Bấm **Record/Stop** để bật/tắt ghi.
- Dùng **Pick locator** để lấy locator của một element.
- Thêm **assertion** (visible, text, value) bằng thanh công cụ.
- Chọn ngôn ngữ đầu ra (TypeScript, JavaScript, Python, Java, C#).
- Copy code hoặc xóa để ghi lại.

Ngoài ra, trong **VS Code extension** của Playwright có nút **"Record new"** và **"Pick locator"** để ghi trực tiếp vào file test.

---

## 4. Video recording

### 4.1. Là gì

Tính năng Playwright **quay video toàn bộ quá trình chạy test** (định dạng `.webm`), mỗi page/test một video.

### 4.2. Giải quyết bài toán gì

- Xem lại test đã làm gì, sai ở đâu khi test fail (đặc biệt trên CI, nơi không thấy trình duyệt).
- Debug lỗi **flaky** (lúc pass lúc fail) khó tái hiện.
- Làm bằng chứng/báo cáo cho team, QA, khách hàng.
- Hiểu nhanh luồng test mà không cần đọc code.

### 4.3. Sử dụng video recording trong Playwright

Cấu hình trong `playwright.config.ts`:

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    video: 'retain-on-failure',
    // Có thể tùy chỉnh kích thước:
    // video: { mode: 'on', size: { width: 1280, height: 720 } },
  },
});
```

Các giá trị của `video`:

| Giá trị | Ý nghĩa |
|---|---|
| `'off'` | Không quay (mặc định) |
| `'on'` | Quay mọi test |
| `'retain-on-failure'` | Quay mọi test, chỉ giữ lại video của test **fail** |
| `'on-first-retry'` | Chỉ quay khi test **chạy lại lần đầu** sau khi fail |

- Video được lưu trong thư mục `test-results/` và đính kèm vào **HTML report** (`npx playwright show-report`).
- Có thể lấy đường dẫn trong code: `await page.video()?.path()` (video chỉ hoàn tất sau khi page/context được đóng).
- Khi dùng Playwright library (không phải test runner): `browser.newContext({ recordVideo: { dir: 'videos/' } })`.

### 4.4. Video recording trong thực tế

- Thường dùng `retain-on-failure` hoặc `on-first-retry` để **tiết kiệm dung lượng** và thời gian chạy. Quay `'on'` cho mọi test sẽ làm chậm và tốn bộ nhớ.
- Trên **CI/CD** (GitHub Actions, GitLab CI, Jenkins), upload thư mục `test-results/` và `playwright-report/` làm artifact để cả team xem lại.
- Thường kết hợp với **screenshot** (`screenshot: 'only-on-failure'`) và **trace** (`trace: 'on-first-retry'`). Trace Viewer cho thông tin chi tiết hơn video (DOM snapshot, network, console), còn video cho cái nhìn trực quan tổng thể.
- Lưu ý dung lượng: nên đặt thời gian lưu trữ artifact (retention) hợp lý.

---

## Tóm gọn

| Chủ đề | Ý chính |
|---|---|
| Object destructuring | Bóc thuộc tính object thành biến, nền tảng cho `({ page })` |
| Fixture | Setup/teardown tái sử dụng, môi trường sạch cho từng test |
| Test generator | `npx playwright codegen` để ghi thao tác và sinh code nhanh |
| Video recording | Quay lại test để debug, cấu hình `video` trong config |
