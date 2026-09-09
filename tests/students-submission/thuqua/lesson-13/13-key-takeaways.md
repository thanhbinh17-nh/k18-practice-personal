# Playwright: Object Destructuring, Fixture, Test Generator & Video Recording

## 1. Object Destructuring

### Object Destructuring là gì?

**Object Destructuring** là cú pháp của JavaScript/TypeScript dùng để lấy các thuộc tính từ một object và gán vào các biến.

#### Ví dụ

```typescript
const user = {
  name: 'Alex',
  age: 25,
  email: 'alex@test.com',
};

const { name, age, email } = user;
```
👉 Có thể sử dụng trực tiếp:
```typescript
console.log(name);
console.log(age);
console.log(email);
```

### Destructuring trong Playwright
Playwright sử dụng Object Destructuring rất nhiều.
```typescript
test('Login', async ({ page }) => {
  await page.goto('https://example.com');
});
```
Trong:
```typescript
async ({ page }) => {}
```
`page` được lấy ra từ object fixture mà Playwright truyền vào test.

## 2. Fixture
### Fixture là gì?
**Fixture** là cơ chế cung cấp các đối tượng hoặc dữ liệu cần thiết cho test.

#### Ví dụ:
```typescript
test('Example', async ({ page }) => {
  // Test code
});
```
Ở đây:
```typescript
{ page }
```
là fixture được Playwright cung cấp.

#### Fixture giải quyết bài toán gì?
Fixture giúp:
- Chuẩn bị dữ liệu trước test
- Cung cấp object cần thiết cho test
- Tái sử dụng setup
- Quản lý setup và cleanup
- Giảm code trùng lặp
- Giúp test dễ đọc và maintain hơn

#### ❌ Không sử dụng Fixture
```typescript
test('Test 1', async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Test code...

  await browser.close();
});
```
**Nếu có nhiều test, phải lặp lại phần setup.**

#### ✅ Sử dụng Fixture
```typescript
test('Test 1', async ({ page }) => {
  // Test code...
});

test('Test 2', async ({ page }) => {
  // Test code...
});
```
**👉 Playwright tự quản lý việc tạo và cleanup page.**

### Built-in Fixtures

Playwright cung cấp nhiều fixture có sẵn.
#### Một số Built-in Fixture thường dùng

| Fixture       | Mục đích                      |
|:-------------:|-------------------------------|
| `page`        | Làm việc với một browser page |
| `browser`     | Browser instance              |
| `context`     | Browser context               |
| `request`     | Gửi API request               |
| `browserName` | Tên browser đang chạy         |
| `baseURL`     | Base URL của project          |

##### Ví dụ
**Web test**
```typescript
test('Web test', async ({ page }) => {
  await page.goto('/');
});
```

**API Test**
```typescript
test('API test', async ({ request }) => {
  const response = await request.get('/users');

  expect(response.status()).toBe(200);
});
```

### Custom Fixture
#### Custom Fixture là gì?

Custom Fixture là fixture do tester tự định nghĩa để phục vụ nhu cầu của project.

##### Ví dụ
Tạo fixture cho `LoginPage`:
```typescript
import { test as base } from '@playwright/test';
import { LoginPage } from './pages/login-page';

type Fixtures = {
  loginPage: LoginPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await use(loginPage);
  },
});
```
 **Sử dụng**
```typescript
import { test, expect } from './fixtures';

test('Login', async ({ loginPage }) => {
  await loginPage.login('admin', '123456');
});
```

👉 Không cần khởi tạo `LoginPage` trong từng test.

### Nâng cao về Fixture
Fixture có thể được cấu hình với nhiều option.
#### Fixture theo Scope
Có thể tổ chức fixture theo:
- Test scope
- Worker scope

#### Auto Fixture
Fixture có thể tự động chạy mà không cần truyền vào test.
```typescript
const test = base.extend<{
  setup: void;
}>({
  setup: [
    async ({}, use) => {
      // Setup

      await use();

      // Cleanup
    },
    { auto: true },
  ],
});
```
👉 Fixture sẽ tự động chạy cho test mà không cần:
```typescript
async ({ setup })
```

#### Multiple property
- Dùng trong trường hợp bạn muốn destructuring nhiều thuộc tính của object
```typescript 
const i prop1, prop2, ..., propN y= object
```

#### Default value
- Dùng trong trường hợp bạn muốn đặt giá trị mặc định cho một thuộc tính
```typescript
const { prop = 'Default' } = object;
```

#### Alias
- Dùng trong trường hợp bạn muốn đặt một cái tên khác cho property
```typescript
const { prop: myProp } = object;
```

#### Deep property
- Dùng trong trường hợp bạn muốn destructuring các object nằm sâu bên trong 
Một object khác
```typescript
const { prop: { deepProp } } = object;
```

## 3. Test Generator
### Test Generator là gì?

**Test Generator** là công cụ của Playwright giúp **ghi lại thao tác trên website và tự động tạo code test.**

##### Command
```bash
npx playwright codegen
```
#### Test Generator giải quyết bài toán gì?
Test Generator giúp:
- Tạo test nhanh
- Tìm locator
- Sinh code Playwright
- Hỗ trợ người mới làm quen với Playwright
- Giảm thời gian viết test thủ công

#### Sử dụng Test Generator trong Playwright
##### Mở Test Generator
```bash
npx playwright codegen
```

#### Mở Test Generator với URL
```bash
npx playwright codegen https://example.com
```

Sau đó:
```
Browser
   ↓
Thực hiện thao tác
   ↓
Playwright ghi nhận thao tác
   ↓
Sinh code
```
##### Ví dụ code được generate
```typescript
await page.getByLabel('Username').fill('admin');

await page.getByLabel('Password').fill('123456');

await page.getByRole('button', {
  name: 'Login'
}).click();
```

> Code Generator rất hữu ích để khởi đầu, nhưng nên review và refactor code trước khi đưa vào project thực tế.

## 4. Video Recording
### Video Recording là gì?
**Video Recording** là tính năng của Playwright giúp ghi lại video khi chạy test.
##### Ví dụ:
```
Test Start
    ↓
Browser mở
    ↓
User actions
    ↓
Test execution
    ↓
Test End
    ↓
Video
```

#### Video Recording giải quyết bài toán gì?
Video giúp:
- Debug test fail
- Biết test đã thực hiện những thao tác gì
- Dễ xác định nguyên nhân lỗi
- Hỗ trợ QA và Developer kiểm tra bug
- Lưu lại bằng chứng khi test thất bại

### Sử dụng Video Recording trong Playwright
Có thể cấu hình trong `playwright.config.ts`:

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    video: 'on',
  },
});
```

#### Một số option
`video: 'off'` - Không ghi video
```typescript
use: {
    video: 'off',
}
```

`video: 'on'` - Ghi video cho tất cả test
```typescript
use: {
    video: 'on',
}
```

`video: 'retain-on-failure'` - Chỉ ghi video khi test fail
```typescript
use: {
    video: 'retain-on-failure',
}
```

`video: 'on-first-retry'` - Ghi video khi test được retry lần đầu
```typescript
use: {
    video: 'on-first-retry',
}
```

#### Video Recording trong thực tế

Trong project thực tế, không nhất thiết phải ghi video cho **tất cả test** vì video có thể làm tăng:
- Thời gian chạy test
- Dung lượng lưu trữ
- Chi phí CI/CD

##### Recommendation
- Chỉ ghi video khi test fail hoặc retry
- Khi chạy local
- Chỉ ghi video cho test quan trọng hoặc test có tính năng mới

#### Flow thực tế
```
                    Test
                      ↓
                 Test Passed?
                 /          \
               Yes           No
                ↓             ↓
          Không cần video   Giữ video
                              ↓
                           Debug
                              ↓
                         Fix lỗi
```

---
## 🎯 Summary

| Khái niệm                | Ý nghĩa                                      |
|:------------------------:|----------------------------------------------|
| **Object Destructuring** | Lấy properties từ object và gán vào biến     |
| **Fixture**              | Cung cấp object/data cần thiết cho test      |
| **Built-in Fixture**     | Fixture có sẵn của Playwright                |
| **Custom Fixture**       | Fixture do tester tự định nghĩa              |
| **Test Generator**       | Ghi thao tác và tự động tạo Playwright code  |
| **`codegen`**            | Command dùng để chạy Test Generator          |
| **Video Recording**      | Ghi lại quá trình test chạy                  |
| **`video: 'on'`**        | Luôn ghi video                               |
| **`retain-on-failure`**   | Chỉ giữ video khi test fail                  |
| **`on-first-retry`**      | Ghi video khi test retry lần đầu             |