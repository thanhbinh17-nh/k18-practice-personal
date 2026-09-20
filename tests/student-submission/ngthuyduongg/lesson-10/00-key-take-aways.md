# Key Takeaways — TypeScript & Page Object Model (POM)


## 1. JavaScript & TypeScript

### 1.1. Quan hệ giữa TS và JS

- **TypeScript là superset của JavaScript** — nghĩa là **mở rộng** của JavaScript.
- Mọi code JavaScript hợp lệ đều là code TypeScript hợp lệ; TypeScript thêm phần "kiểu dữ liệu" lên trên.


### 1.2. TypeScript phải được biên dịch

- Code **TypeScript cần được biên dịch qua JavaScript trước khi chạy**.
- Trình biên dịch là **`tsc`** (TypeScript Compiler): nhiều file `.ts` → đi qua `tsc` → ra các file `.js` tương ứng.

```bash
npm install -d typescript
npx tsc <file_path>
```

Ví dụ thực tế trong VS Code:

```bash
npx tsc tests/abc.spec.ts
```

- Kết quả: từ `abc.spec.ts` sinh ra `abc.spec.js` nằm cạnh file gốc.
- File `.js` sinh ra thường dài và khó đọc hơn nhiều so với file `.ts` (chứa `"use strict"`, `__awaiter`, `__generator`… do compiler tự tạo ra để mô phỏng `async/await`). Đây là code cho máy chạy, không phải cho người đọc.

### 1.3. Vì sao nên dùng TypeScript

**Dùng TypeScript vì có nhiều ưu điểm so với JavaScript:**

- Có **hệ thống kiểu dữ liệu**
- **Phát hiện lỗi sớm** (ngay lúc viết code / biên dịch, thay vì lúc chạy)
- **Interface & type alias**
- **OOP features** (lập trình hướng đối tượng)
- **Generic**
- …

## 2. Define type — Định nghĩa kiểu dữ liệu

Trong TypeScript, có thể định nghĩa "kiểu dữ liệu" thông qua **`type`** hoặc **`interface`**.

> Định nghĩa kiểu dữ liệu giúp code trở nên **rõ ràng**, **dễ đọc** hơn!

### 2.1. Cách 1 — `type`

Cú pháp tổng quát:

```ts
type <type_name> = {
    prop1: dataType1;
    prop2: dataType2;
    ...
}
```

Ví dụ:

```ts
type User = {
    name: string;
    age: number;
}

const user1: User = {
    name: "Phong",
    age: 18,
}
```

### 2.2. Cách 2 — `interface`

```ts
interface User {
    name: string;
    age: number;
}

const user1: User = {
    name: "Phong",
    age: 18,
}
```

- ⚠️ **Lưu ý: `interface` không có dấu `=`** (khác với `type`).

### 2.3. So sánh nhanh

| | `type` | `interface` |
|---|---|---|
| Dấu `=` | Có | **Không** |
| Mục đích | Đặt tên cho một kiểu dữ liệu | Mô tả cấu trúc của một đối tượng |
| Cách dùng khi khai báo biến | `const x: User = {...}` | `const x: User = {...}` |

---

## 3. Class — Nhắc lại về class

### 3.1. Class là gì

- **Dùng để mô hình hoá một đối tượng**: có các **thuộc tính (property)** và **hành vi (methods)**.
  - **property**: các đặc tính (đặc điểm mô tả đối tượng)
  - **methods**: các hành động mà đối tượng có thể có

```js
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  sayHello() {
    console.log(`Hello, my name is ${this.name}`);
  }
}
```

### 3.2. Ví dụ: KHÔNG dùng class

```ts
const user1 = {
  name: "An",
  email: "an@example.com",
  age: 25
};

const user2 = {
  name: "Binh",
  email: "binh@example.com",
  age: 30
};

// lazy declare
function getUserInfo(user: { name: string; email: string; age: number }): string {
  return `${user.name} (${user.email}) - ${user.age} tuổi`;
}

function isAdult(user: { age: number }): boolean {
  return user.age >= 18;
}

function updateEmail(user: { email: string }, newEmail: string): void {
  user.email = newEmail;
}

// Sử dụng
console.log(getUserInfo(user1));
console.log(isAdult(user1));
updateEmail(user1, "newemail@example.com");
```

**Nhược điểm:**

- ❌ Code rải rác, khó quản lý
- ❌ Dễ tạo object sai cấu trúc
- ❌ Khó tái sử dụng

**Nhận diện thành phần trong đoạn code trên:**

- **Các thuộc tính**: `name`, `email`, `age` nằm rời rạc trong từng object literal.
- **Các phương thức**: `getUserInfo`, `isAdult`, `updateEmail` là các function độc lập, phải **truyền object vào làm tham số** (`user: {...}`) — chúng không "thuộc về" đối tượng nào cả.
- Kiểu dữ liệu bị khai báo kiểu "lazy declare" (viết inline `{ name: string; email: string; age: number }` lặp đi lặp lại ở từng hàm).

### 3.3. Ví dụ: CÓ dùng class

```ts
class User {
  email: string;
  name: string;
  age: number;

  constructor(email: string, name: string, age: number) {
    this.email = email;
    this.name = name;
    this.age = age;
  }

  getInfo(): string {
    return `${this.name} (${this.email}) - ${this.age} tuổi`;
  }

  isAdult(): boolean {
    return this.age >= 18;
  }

  updateEmail(newEmail: string) {
    this.email = newEmail;
  }
}

// Sử dụng
const user1 = new User("An", "an@example.com", 25);
const user2 = new User("Binh", "binh@example.com", 30);

console.log(user1.getInfo());
console.log(user1.isAdult());
user1.updateEmail("an-newemail@gmail.com");
```

**Ưu điểm thấy rõ:**

- ✅ **Các thuộc tính được gói gọn vào trong class** (`email`, `name`, `age` khai báo một lần ở đầu class).
- ✅ **Khi khởi tạo gọn gàng trong 1 dòng**: `new User("An", "an@example.com", 25)`.
- ✅ **Các phương thức "dính liền" vào đối tượng**: gọi `user1.getInfo()`, `user1.isAdult()`, `user1.updateEmail(...)` thay vì phải truyền object vào hàm rời.
- ✅ Không còn phải lặp lại việc mô tả kiểu dữ liệu ở từng hàm.

---

## 4. `extends` — Kế thừa

### 4.1. Khái niệm

- **Extends = kế thừa**, là cơ chế **kế thừa (inheritance)** cho phép một class "thừa hưởng" các **thuộc tính** và **phương thức** từ class khác.
- Hàm **`super()`** = gọi tới hàm tạo (constructor) của **class cha**.

### 4.2. Ví dụ

```ts
class LoginPage2 {
    heading: string;
    ...
    constructor() {
        this.heading = "";
        ...
    }

    fillUsername(username: string) {
        console.log(`Filling username: ${username}`);
    }

    ...
}

class DashboardPage extends LoginPage2 {
    titleLoc: string;

    constructor() {
        super()
        this.titleLoc = "";
    }
}

const dashboard = new DashboardPage();
dashboard.fillUsername("Minh Phong");
```

- `DashboardPage` không hề định nghĩa `fillUsername`, nhưng vẫn gọi được vì **kế thừa** từ `LoginPage2`.
- Trong constructor của class con, **phải gọi `super()`** trước khi dùng `this`.

---

## 5. POM — Page Object Model

### 5.1. POM là gì?

- POM là một **design pattern** — một **cấu trúc code "sạch đẹp, dễ bảo trì"**.

```ts
import { Page } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) {}
}
```

### 5.2. Hiểu đơn giản

**POM = class với:**

- **Properties**: các **thành phần của trang web** (các locator: ô username, ô password, checkbox remember me, nút login, link forgot password…)
- **Methods**: các **hành động trên trang web**
  - ⚠️ **luôn bắt đầu bởi động từ**

Ví dụ với trang login WordPress:

```
Methods:
- fill username
- fill password
- click remember me
- click login
- click forgot password
- click go back
```

Mỗi method tương ứng với một hành động người dùng thực hiện trên trang.

### 5.3. Dùng POM và không dùng POM

**Khi KHÔNG dùng POM:**

```ts
import { test, expect } from '@playwright/test';

test('Login test', async ({ page }) => {
  // Tất cả locators và logic test trộn lẫn
  await page.goto('https://example.com/login');
  await page.fill('#username', 'admin');
  await page.fill('#password', 'password123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL(/dashboard/);
});

test('Login với sai password', async ({ page }) => {
  await page.goto('https://example.com/login');
  await page.fill('#username', 'admin');
  await page.fill('#password', 'wrongpassword');
  await page.click('button[type="submit"]');
  await expect(page.locator('.error')).toContainText('Sai mật khẩu');
});

test('Logout test', async ({ page }) => {
  // Login lại từ đầu
  await page.goto('https://example.com/login');
  await page.fill('#username', 'admin');
  await page.fill('#password', 'password123');
  await page.click('button[type="submit"]');

  // Logout
  await page.click('#logout-button');
  await expect(page).toHaveURL(/login/);
});
```

**Nhược điểm:**

- ❌ Locators bị lặp lại nhiều nơi (`#username`, `#password`…)
- ❌ Nếu UI thay đổi, phải sửa ở nhiều test
- ❌ Code dài dòng, khó đọc
- ❌ Khó maintain khi có nhiều tests
- ❌ Không tái sử dụng được code

> Khối 3 dòng `fill username → fill password → click submit` bị lặp lại nguyên xi ở cả 3 test case.

### 5.4. Khi DÙNG POM

Tách làm 2 phần: **file page object** (`pages/LoginPage.ts`) và **file test** (`tests/...spec.ts`).

**Phần 1 — Page Object: `pages/LoginPage.ts`**

```ts
export class LoginPage {
    page: Page;

    // Locators tập trung ở một chỗ
    logoutButton = '#logout-button';
    usernameInput = '#username';
    passwordInput = '#password';
    loginButton = 'button[type="submit"]';
    errorMessage = '.error';

    constructor(page: Page) {
        this.page = page;
    }

    async navigate() {
        await this.page.goto('https://example.com/login');
    }

    async login(username: string, password: string) {
        await this.page.fill(this.usernameInput, username);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.loginButton);
    }

    async getErrorMessage() {
        return await this.page.locator(this.errorMessage).textContent();
    }

    async logout() {
        await this.page.click(this.logoutButton);
    }

    async isDisplayed() {
        return this.page.url().includes('/dashboard');
    }
}
```

Cấu trúc class này chính là **POM = Properties + Methods**:

- **Properties**: `page` (đối tượng Page của Playwright) + toàn bộ **locators tập trung ở một chỗ** (`usernameInput`, `passwordInput`, `loginButton`, `logoutButton`, `errorMessage`).
- **Methods**: `navigate()`, `login()`, `getErrorMessage()`, `logout()`, `isDisplayed()` — đều bắt đầu bằng động từ, đều là `async` vì các thao tác Playwright đều bất đồng bộ (phải `await`).
- `constructor(page: Page)` nhận `page` từ test truyền vào và gán `this.page = page` để mọi method dùng chung.

**Phần 2 — Test: gọi lại page object**

```ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('admin', 'password123');

    expect(await loginPage.isDisplayed()).toBeTruthy();
});

test('Login với sai password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('admin', 'wrongpassword');

    expect(await loginPage.getErrorMessage()).toContain('Sai mật khẩu');
});

test('Logout test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('admin', 'password123');
    await loginPage.logout();

    await expect(page).toHaveURL(/login/);
});
```

- Mỗi test bắt đầu bằng `const loginPage = new LoginPage(page);` — khởi tạo page object với `page` mà Playwright cấp qua fixture `async ({ page }) => {}`.
- Test giờ đọc như **kịch bản nghiệp vụ** (navigate → login → kiểm tra), không còn dính locator.

### 5.5. Ba lý do dùng POM

Nhìn vào code trên, 3 dòng `login('admin', 'password123')` ở phía test ánh xạ về **một chỗ duy nhất** là method `login()` trong class:

- ✅ **Lý do 1: Dễ maintain (Bảo trì)** — UI đổi selector thì chỉ sửa **1 dòng** trong `LoginPage`, tất cả test tự đúng theo.
- ✅ **Lý do 2: Code dễ đọc hơn** — test chỉ còn vài dòng mô tả hành động, không lẫn chi tiết kỹ thuật.
- ✅ **Lý do 3: Tái sử dụng code (Reusability)** — `navigate()` và `login()` được gọi lại ở cả 3 test, viết một lần dùng nhiều nơi.

> So với bản không dùng POM: 5 nhược điểm ở mục 5.3 được giải quyết gọn bằng đúng 3 ưu điểm này.

### 5.6. Tiêu chuẩn của POM

⚠️ **Lưu ý: không có 1 chuẩn chung nào cho POM.**

Cách viết POM khác nhau tùy vào:

- **Framework** (Playwright, Selenium, Cypress… mỗi cái có cách tổ chức riêng)
- **Ngôn ngữ** (TypeScript, Java, Python…)
- **Author** (người viết / team quy ước)
- **Sở thích**
- **Kinh nghiệm**
