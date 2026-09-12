# Playwright tests

## Test group/ suite

### 1. Test describe

+ **Test Suite** = một tập hợp các test case có liên quan với nhau.
+ Trong Playwright, **test.describe()** được sử dụng để ***nhóm nhiều test case vào cùng một suite***.

#### **Mục đích:**

+ Nhóm các test có cùng chức năng/feature.
+ Dễ tổ chức và quản lý test.
+ Giúp cấu trúc test rõ ràng hơn.

#### **Cú Pháp**

```ts
test.describe("<tên suite>", async () => {

    test("<test 1>", async ({ page }) => {
        // code ...
    });

    test("<test 2>", async ({ page }) => {
        // code ...
    });

});
```

#### **Ví dụ**

```ts
import {test, expect} from "@playwright/test";

test.describe("Material Site", async () => {
    
    test("User registration page", async ({page}) => {
        await test.step("Go to material page", async () => {
            await page.goto("https://material.playwrightvn.com/");
        });

        await test.step("Click to User registration page", async () => {
            await page.locator("//a[@href='01-xpath-register-page.html']").click();
        })
    });

    test("Product page", async ({page}) => {
        await test.step("Go to material page", async () => {
            await page.goto("https://material.playwrightvn.com/");
        });

        await test.step("Click to product page", async () => {
            await page.locator("//a[@href='02-xpath-product-page.html']").click();
        })
    });
});
```

## Test Hooks

**Hooks** là các **thời điểm/cơ chế** được Playwright cung cấp để thực hiện ***một đoạn code trước*** hoặc ***sau khi test chạy***.

### Các thời điểm chạy (Hooks)

1. **Test:**
    + Trước khi chạy
    + Trong khi chạy
    + Sau khi chạy

2. **Suite**
    + Trước khi chạy
    + Trong khi chạy
    + Sau khi chạy

### Playwright có 4 hook chính

#### 1. **beforeAll** : chạy **một lần** trước tất cả các test trong scope.

+ **Benefit** : Thường dùng cho những bước chuẩn bị chung cho toàn bộ test

  + Khởi tạo test environment
  + Seed database
  + Thực hiện các bước dùng chung
  + Tạo dữ liệu dùng chung
  + Chuẩn bị resource dùng chung

+ **Cú pháp:**

```js
test.beforeAll(async () => {
    console.log("Before all tests");
});
```

#### 2. **beforeEach** : chạy trước mỗi test

+ **Benefit** : Dùng cho các bước cần thực hiện lại trước **từng test**

  + Mở trang cần test
  + Login trước mỗi test
  + Reset state
  + Tạo dữ liệu dùng chung
  + Chuẩn bị dữ liệu riêng cho từng test

+ **Cú pháp:**

```js
test.beforeEach(async ({ page }) => {
    await page.goto("https://example.com");
});
```

#### 3. **afterEach** : chạy sau mỗi test

+ **Benefit** : Thường dùng để

  + Cleanup dữ liệu sau mỗi test
  + Logout
  + Xóa test data
  + Ghi log
  + Thu thập thông tin sau test
  + Reset trạng thái

+ **Cú pháp:**

```js
test.afterEach(async ({ page }) => {
    console.log("Test finished");
});
```

#### 4. **afterAll** : chạy **một lần** sau khi tất cả test trong scope hoàn thành

+ **Benefit** : Dùng cho cleanup chung sau toàn bộ suite

  + Xóa dữ liệu test dùng chung
  + Cleanup database
  + Đóng resource dùng chung
  + Cleanup test environment

+ **Cú pháp:**

```js
test.afterAll(async () => {
    console.log("After all tests");
});
```

💡**Best practice tips:** -> Để tổ chức code hiệu quả và dễ maintain, ***nên đưa toàn bộ Hooks lên trên đầu.***

### Ví dụ

```js

import {test, expect} from "@playwright/test";

test.describe("Material Site", async () => {

    test.beforeAll(async ({page}) => { //Test hook trước khi chạy test
        await page.goto("https://material.playwrightvn.com/");
    });

    test.beforeEach(async ({page}) => { //Test hook trước khi chạy test
        await test.step("Go to material page", async () => {
            await page.goto("https://material.playwrightvn.com/index..html");
        });
    });

    test.afterEach(async ({page}) => { //Test hook trước khi chạy test
        await page.goto("https://google.com/");
    });

    test.afterAll(async ({page}) => {
        console.log("Tất cả đã xong");
    });

    test("User registration page", async ({page}) => {
        await test.step("Click to User registration page", async () => {
            await page.locator("//a[@href='01-xpath-register-page.html']").click();
        });
    });

    test("Product page", async ({page}) => {
        await test.step("Click to product page", async () => {
            await page.locator("//a[@href='02-xpath-product-page.html']").click();
    });
    });
});
```

## Playwright Assertion

### **Assertion** trong lập trình nghĩa là ***"khẳng định"*** hoặc ***"xác nhận"***

+ Là một **câu lệnh** để **kiểm tra** xem một điều gì đó có **đúng như mong đợi** hay không.
+ Không có ***assertion*** = không biết test có thành công hay thất bại.
+ Playwwright assert thông qua **hàm expect**

#### 1. Các loại **Assertions**

a. **Generic Assertions** (từ thư viện expect)

+ **Cú pháp:** expect(giá trị) = (giá trị)
+ Example:

```js
import { test, expect } from '@playwright/test';

test("Demo expect", async () => {
    expect(1 + 2).toBe(3);

    //expect array length
    const arr = [1, 2, 3];
    expect(arr).toHaveLength(3);

    //expect string contains
    const str = "Hello Viet Nam"
    expect(str).toContain("Nam")
});
```

b. **Web-first Assertions** (auto-waiting)
> Dùng cho các elements trên web, **tự động chờ** đến khi **điều kiện được thảo mãn**:

+ **Cú pháp:** expect(giá trị) có (giá trị)
+ Example:

```js
await expect(page.locator('button')).tobeVisible();
await expect(page).toHaveTitle(/Homepage/);
```

#### 2. Các loại **Web-first Assertions** phổ biến

a. **Element State** ( Element đang ở trạng thái gì?)

| Assertion | Mục đích | Ví dụ |
| --- | --- | --- |
| `toBeVisible()` | Kiểm tra element đang hiển thị | `await expect(locator).toBeVisible();` |
| `toBeHidden()` | Kiểm tra element đang bị ẩn | `await expect(locator).toBeHidden();` |
| `toBeEnabled()` | Kiểm tra element đang được enable | `await expect(locator).toBeEnabled();` |
| `toBeDisabled()` | Kiểm tra element đang bị disabled | `await expect(locator).toBeDisabled();` |
| `toBeChecked()` | Kiểm tra checkbox/radio đang được chọn | `await expect(locator).toBeChecked();` |
| `toBeFocused()` | Kiểm tra element đang được focus | `await expect(locator).toBeFocused();` |

---
b. **Text & Content** (Element đang hiển thị nội dung gì?)

| Assertion | Mục đích | Ví dụ |
| --- | --- | --- |
| `toContainText()` | Kiểm tra element có chứa text | `await expect(locator).toContainText('Hello');` |
| `toHaveText()` | Kiểm tra text khớp với giá trị mong đợi | `await expect(locator).toHaveText('Welcome');` |
| `toHaveText(/regex/)` | Kiểm tra text bằng Regular Expression | `await expect(locator).toHaveText(/welcome/i);` |
| `toHaveText([...])` | Kiểm tra text của nhiều elements | `await expect(locator).toHaveText(['Item 1', 'Item 2']);` |

---
c. **Attributes & Properties** (Element có attribute, class, value hoặc count gì?)

| Assertion | Mục đích | Ví dụ |
| --- | --- | --- |
| `toHaveAttribute()` | Kiểm tra giá trị của attribute | `await expect(locator).toHaveAttribute('href', '/about');` |
| `toHaveClass()` | Kiểm tra element có class mong muốn | `await expect(locator).toHaveClass('active');` |
| `toHaveClass(/regex/)` | Kiểm tra class bằng Regular Expression | `await expect(locator).toHaveClass(/btn-primary/);` |
| `toHaveValue()` | Kiểm tra value của input/textarea | `await expect(locator).toHaveValue('john@example.com');` |
| `toHaveCount()` | Kiểm tra số lượng elements | `await expect(locator).toHaveCount(5);` |

---
d. **Page Assertions** (Page đang ở URL nào và có title gì?)

| Assertion | Mục đích | Ví dụ |
| --- | --- | --- |
| `toHaveURL()` | Kiểm tra URL chính xác | `await expect(page).toHaveURL('https://example.com/');` |
| `toHaveURL(/regex/)` | Kiểm tra URL bằng Regular Expression | `await expect(page).toHaveURL(/.*checkout/);` |
| `toHaveTitle()` | Kiểm tra title của page | `await expect(page).toHaveTitle('My App');` |

---

e. Ví dụ so sánh giữa page non-web-first và web-first

```js
// Non-web-first 
import { test, expect } from '@playwright/test';

test ("Material page -non web-first", async ({page}) => {
    await page.goto("https://material.playwrightvn.com/019-enable-form.html");
    await page.waitForTimeout(10_000);

    const isVisible = await page.locator("//button[@id='submitButton']").isEnabled();
    expect (isVisible).toEqual(true);

});

// Web-first 
test ("Material page  web-first", async ({page}) => {
    await page.goto("https://material.playwrightvn.com/019-enable-form.html");

    const submitButton = page.locator("//button[@id='submitButton']”);
    await expect (submitButton).toBeEnabled({ timeout: 7_000});

});
```

---
