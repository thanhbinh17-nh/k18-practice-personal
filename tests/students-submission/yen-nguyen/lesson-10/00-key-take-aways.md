# Lesson 10 - Full kiến thức

## 1. TypeScript

Từ Lesson 10, chúng ta bắt đầu dùng **TypeScript** để viết code.

TypeScript có đuôi file:

```
.ts
```

JavaScript có đuôi file:

```
.js
```

Hiểu đơn giản:

```
TypeScript = JavaScript + hệ thống kiểu dữ liệu
```

TypeScript là **superset của JavaScript**, nghĩa là TypeScript là bản mở rộng của JavaScript.

JavaScript khá “dễ dãi”, nên dễ phát sinh lỗi. TypeScript ra đời để code “khó tính” hơn, từ đó giúp giảm bớt lỗi.

---

## 2. Vì sao dùng TypeScript?

TypeScript có nhiều ưu điểm hơn JavaScript, đặc biệt khi viết automation test.

### 2.1. Có hệ thống kiểu dữ liệu

Trong JavaScript, có thể viết:

```jsx
const jsName = 'Phong';
```

Trong TypeScript, có thể khai báo rõ kiểu dữ liệu:

```tsx
const tsName: string = 'Phong';
```

Việc khai báo kiểu giúp code rõ ràng hơn và giúp IDE hiểu biến đó là kiểu gì.

### 2.2. Phát hiện lỗi sớm

TypeScript có thể phát hiện lỗi ngay khi viết code, trước khi chạy chương trình.

Ví dụ:

```tsx
type User = {
  name: string;
  age: number;
};

function greet(user: User) {
  console.log(user.name);
  console.log(user.email); // Lỗi vì User không có field email
}
```

Trong ví dụ trên, `User` chỉ có `name` và `age`, không có `email`, nên TypeScript sẽ báo lỗi sớm.

### 2.3. IDE gợi ý code tốt hơn

Khi có kiểu dữ liệu, IDE như VS Code có thể gợi ý code chính xác hơn.

Ví dụ khi dùng Playwright, IDE có thể gợi ý các method như:

```tsx
page.goto();
page.getByRole();
page.locator();
page.waitForLoadState();
```

Điều này giúp viết code nhanh hơn, ít sai hơn.

### 2.4. Hỗ trợ `type`, `interface`, OOP và Generic

TypeScript hỗ trợ các khái niệm như:

```
type
interface
class
object
constructor
method
property
extends
generic
```

Các kiến thức này rất quan trọng khi viết automation test theo Page Object Model.

---

## 3. Compile TypeScript sang JavaScript

Code TypeScript cần được biên dịch sang JavaScript trước khi chạy.

Quy trình:

```
.ts file
  ↓ npx tsc
.js file
  ↓ node
run program
```

Cài TypeScript:

```bash
npm install -D typescript
```

Biên dịch file TypeScript:

```bash
npx tsc <file_path>
```

Ví dụ:

```bash
npx tsc tests/abc.spec.ts
```

Sau khi biên dịch xong, chạy file JavaScript bằng:

```bash
node <file_path>
```

Ví dụ:

```bash
node tests/abc.spec.js
```

---

## 4. Define type

Trong TypeScript, có thể định nghĩa kiểu dữ liệu thông qua:

```
type
interface
```

Mục đích của việc define type là giúp code:

```
rõ ràng hơn
dễ đọc hơn
dễ kiểm soát cấu trúc dữ liệu hơn
dễ maintain hơn
```

---

## 5. Type

Cú pháp cơ bản:

```tsx
type <type_name> = {
  prop1: dataType1;
  prop2: dataType2;
};
```

Ví dụ:

```tsx
type User = {
  name: string;
  age: number;
};

const user1: User = {
  name: 'Phong',
  age: 18,
};
```

Ở đây `type User` là định nghĩa một kiểu dữ liệu tên là `User`.

Object `user1` phải có đúng cấu trúc:

```
name: string
age: number
```

Nếu thiếu field hoặc sai kiểu dữ liệu, TypeScript sẽ báo lỗi.

---

## 6. Interface

Ngoài `type`, TypeScript còn có `interface`.

Ví dụ:

```tsx
interface User {
  name: string;
  age: number;
}

const user1: User = {
  name: 'Phong',
  age: 18,
};
```

Lưu ý quan trọng:

```
interface không có dấu =
```

Đúng:

```tsx
interface User {
  name: string;
  age: number;
}
```

Sai:

```tsx
interface User = {
  name: string;
  age: number;
}
```

---

## 7. Vì sao cần define type/interface?

Nếu không định nghĩa kiểu dữ liệu, code dễ bị rải rác và khó quản lý.

Ví dụ:

```tsx
const user1 = {
  name: 'An',
  email: 'an@example.com',
  age: 25,
};

const user2 = {
  name: 'Binh',
  email: 'binh@example.com',
  age: 30,
};

function getUserInfo(user: { name: string; email: string; age: number }): string {
  return `${user.name} (${user.email}) - ${user.age} tuổi`;
}

function isAdult(user: { age: number }): boolean {
  return user.age >= 18;
}

function updateEmail(user: { email: string }, newEmail: string): void {
  user.email = newEmail;
}
```

Cách này có các vấn đề:

```
Code rải rác, khó quản lý
Dễ tạo object sai cấu trúc
Khó tái sử dụng
Khai báo kiểu bị lặp lại nhiều nơi
```

Tốt hơn là tách kiểu dữ liệu ra:

```tsx
type User = {
  name: string;
  email: string;
  age: number;
};

function getUserInfo(user: User): string {
  return `${user.name} (${user.email}) - ${user.age} tuổi`;
}

function isAdult(user: User): boolean {
  return user.age >= 18;
}

function updateEmail(user: User, newEmail: string): void {
  user.email = newEmail;
}
```

---

## 8. Class

`class` dùng để mô hình hóa một đối tượng.

Một class thường gồm:

```
property: thuộc tính / đặc tính của đối tượng
method: hành vi / hành động của đối tượng
```

Ví dụ:

```tsx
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
```

Trong ví dụ trên, `email`, `name`, `age` là **property**. Còn `getInfo()`, `isAdult()`, `updateEmail()` là **method**.

---

## 9. Property

Property là thuộc tính của object/class.

Ví dụ:

```tsx
class User {
  email: string;
  name: string;
  age: number;
}
```

Các property ở đây là:

```
email
name
age
```

Các property này được gói gọn trong class `User`.

---

## 10. Method

Method là function nằm bên trong class.

Ví dụ:

```tsx
getInfo(): string {
  return `${this.name} (${this.email}) - ${this.age} tuổi`;
}

isAdult(): boolean {
  return this.age >= 18;
}

updateEmail(newEmail: string) {
  this.email = newEmail;
}
```

Method là các hành động mà object có thể thực hiện.

Ví dụ sử dụng:

```tsx
const user1 = new User('an@example.com', 'An', 25);

console.log(user1.getInfo());
console.log(user1.isAdult());
user1.updateEmail('an-newemail@gmail.com');
```

---

## 11. Constructor

`constructor` là hàm đặc biệt được chạy khi tạo object mới từ class.

Ví dụ:

```tsx
class User {
  email: string;
  name: string;
  age: number;

  constructor(email: string, name: string, age: number) {
    this.email = email;
    this.name = name;
    this.age = age;
  }
}

const user1 = new User('an@example.com', 'An', 25);
const user2 = new User('binh@example.com', 'Binh', 30);
```

Constructor giúp khởi tạo object gọn gàng trong một dòng.

---

## 12. Vì sao dùng class?

Nếu không dùng class, code có thể bị rời rạc:

```tsx
const user1 = {
  name: 'An',
  email: 'an@example.com',
  age: 25,
};

function getUserInfo(user: { name: string; email: string; age: number }): string {
  return `${user.name} (${user.email}) - ${user.age} tuổi`;
}

function isAdult(user: { age: number }): boolean {
  return user.age >= 18;
}

function updateEmail(user: { email: string }, newEmail: string): void {
  user.email = newEmail;
}
```

Vấn đề:

```
Code rải rác, khó quản lý
Dễ tạo object sai cấu trúc
Khó tái sử dụng
```

Dùng class giúp gom dữ liệu và hành vi vào cùng một nơi.

---

## 13. Extends

`extends` nghĩa là **kế thừa**.

Kế thừa cho phép một class con thừa hưởng các thuộc tính và phương thức từ class cha.

Ví dụ:

```tsx
class LoginPage2 {
  heading: string;

  constructor() {
    this.heading = '';
  }

  fillUsername(username: string) {
    console.log(`Filling username: ${username}`);
  }
}

class DashboardPage extends LoginPage2 {
  titleLoc: string;

  constructor() {
    super();
    this.titleLoc = '';
  }
}

const dashboard = new DashboardPage();
dashboard.fillUsername('Minh Phong');
```

Ở đây `DashboardPage` kế thừa từ `LoginPage2`, nên object `dashboard` có thể gọi method `fillUsername()` của class cha.

---

## 14. Super

Trong class con, nếu có `constructor`, cần gọi:

```tsx
super();
```

`super()` dùng để gọi constructor của class cha.

Ví dụ:

```tsx
class DashboardPage extends LoginPage2 {
  titleLoc: string;

  constructor() {
    super();
    this.titleLoc = '';
  }
}
```

Nếu class con kế thừa class cha và có constructor riêng, `super()` giúp khởi tạo phần thuộc về class cha trước.

---

## 15. POM là gì?

**POM = Page Object Model**.

POM là một **design pattern**, tức là một cách tổ chức code giúp code automation test sạch hơn, dễ đọc hơn và dễ bảo trì hơn.

Hiểu đơn giản:

```
POM = mỗi page là một class
```

Ví dụ:

```
Login page      => LoginPage class
Dashboard page  => DashboardPage class
User page       => UserPage class
```

Trong mỗi Page class sẽ có:

```
Properties: các thành phần / locator của trang web
Methods: các hành động trên trang web
```

---

## 16. Core concept của POM

Core concept:

```
Mỗi page là một class
Mỗi page có thuộc tính và phương thức riêng
```

Ví dụ:

```tsx
import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}
}
```

Ở ví dụ trên, `LoginPage` là class đại diện cho màn Login.

---

## 17. Properties trong POM

Properties là các thành phần của trang web.

Ví dụ với Login page:

```
username input
password input
remember me checkbox
login button
forgot password link
go back link
```

Trong POM, các thành phần này thường được gom lại trong class.

Ví dụ:

```tsx
export class LoginPage {
  page: Page;

  usernameInput = '#username';
  passwordInput = '#password';
  loginButton = 'button[type="submit"]';
  errorMessage = '.error';

  constructor(page: Page) {
    this.page = page;
  }
}
```

---

## 18. Methods trong POM

Methods là các hành động trên trang web.

Tên method thường bắt đầu bằng động từ.

Ví dụ với Login page:

```
fill username
fill password
click remember me
click login
click forgot password
click go back
login
logout
navigate
get error message
is displayed
```

Ví dụ:

```tsx
export class LoginPage {
  page: Page;

  usernameInput = '#username';
  passwordInput = '#password';
  loginButton = 'button[type="submit"]';
  errorMessage = '.error';

  constructor(page: Page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('<https://example.com/login>');
  }

  async login(username: string, password: string) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async getErrorMessage() {
    return await this.page.locator(this.errorMessage).textContent();
  }

  async isDisplayed() {
    return this.page.url().includes('/dashboard');
  }
}
```

---

## 19. Không dùng POM

Nếu không dùng POM, test sẽ phải tự viết locator và action ở nhiều nơi.

Ví dụ:

```tsx
import { test, expect } from '@playwright/test';

test('Login test', async ({ page }) => {
  await page.goto('<https://example.com/login>');
  await page.fill('#username', 'admin');
  await page.fill('#password', 'password123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL(/dashboard/);
});

test('Login với sai password', async ({ page }) => {
  await page.goto('<https://example.com/login>');
  await page.fill('#username', 'admin');
  await page.fill('#password', 'wrongpassword');
  await page.click('button[type="submit"]');
  await expect(page.locator('.error')).toContainText('Sai mật khẩu');
});

test('Logout test', async ({ page }) => {
  await page.goto('<https://example.com/login>');
  await page.fill('#username', 'admin');
  await page.fill('#password', 'password123');
  await page.click('button[type="submit"]');

  await page.click('#logout-button');
  await expect(page).toHaveURL(/login/);
});
```

Vấn đề:

```
Locator bị lặp lại nhiều nơi
Nếu UI thay đổi thì phải sửa nhiều test
Code dài dòng, khó đọc
Khó maintain khi có nhiều tests
Không tái sử dụng được code tốt
```

---

## 20. Dùng POM

Khi dùng POM, locator và action được gom vào Page class.

Ví dụ:

```tsx
import { Page } from '@playwright/test';

export class LoginPage {
  page: Page;

  usernameInput = '#username';
  passwordInput = '#password';
  loginButton = 'button[type="submit"]';
  errorMessage = '.error';

  constructor(page: Page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('<https://example.com/login>');
  }

  async login(username: string, password: string) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async getErrorMessage() {
    return await this.page.locator(this.errorMessage).textContent();
  }

  async isDisplayed() {
    return this.page.url().includes('/dashboard');
  }
}
```

Test khi dùng POM:

```tsx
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
```

Test sau khi dùng POM sẽ dễ đọc hơn vì tập trung vào flow nghiệp vụ:

```
Đi tới login page
Login bằng username/password
Verify kết quả
```

---

## 21. Lợi ích của POM

### 21.1. Dễ maintain

Locator nằm tập trung trong Page class.

Nếu UI thay đổi, chỉ cần sửa trong Page class, không cần sửa ở nhiều test.

Ví dụ nếu login button đổi locator, chỉ cần sửa ở:

```tsx
loginButton = 'button[type="submit"]';
```

### 21.2. Code dễ đọc hơn

Không dùng POM:

```tsx
await page.fill('#username', 'admin');
await page.fill('#password', 'password123');
await page.click('button[type="submit"]');
```

Dùng POM:

```tsx
await loginPage.login('admin', 'password123');
```

Cách dùng POM giúp test ngắn hơn, rõ nghĩa hơn.

### 21.3. Tái sử dụng code

Các method như:

```
navigate()
login()
logout()
getErrorMessage()
isDisplayed()
```

có thể được dùng lại ở nhiều test khác nhau.

---

## 22. Tiêu chuẩn của POM

Không có một chuẩn chung duy nhất cho POM.

Cách viết POM có thể phụ thuộc vào:

```
Framework
Ngôn ngữ
Author
Sở thích
Kinh nghiệm
```

Tuy nhiên core concept thường là:

```
Mỗi page là một class
Có thuộc tính và phương thức riêng
Locator được gom trong Page class
Test file gọi method từ Page class
```

---

## 23. Multiple POM và extends

Khi có nhiều page, có thể tạo nhiều Page Object class.

Ví dụ:

```
BasePage
LoginPage
DashboardPage
UserPage
ProductPage
CartPage
CheckoutPage
```

Nếu nhiều page có phần dùng chung, có thể tạo class cha và dùng `extends`.

Ví dụ:

```tsx
import { Page } from '@playwright/test';

class BasePage {
  constructor(protected page: Page) {}

  async goBack() {
    await this.page.goBack();
  }
}

class LoginPage extends BasePage {
  async login(username: string, password: string) {
    // login logic
  }
}

class DashboardPage extends BasePage {
  async openMenu() {
    // open menu logic
  }
}
```

Ở đây:

```tsx
LoginPage extends BasePage
DashboardPage extends BasePage
```

nghĩa là `LoginPage` và `DashboardPage` kế thừa từ `BasePage`.

Nhờ đó các page con có thể dùng lại method chung từ class cha, ví dụ:

```tsx
await loginPage.goBack();
await dashboardPage.goBack();
```

---

## 24. Tổng kết Lesson 10

Lesson 10 gồm các ý chính:

```
TypeScript là superset của JavaScript
TypeScript giúp code chặt chẽ hơn nhờ hệ thống kiểu dữ liệu
TypeScript cần compile sang JavaScript bằng npx tsc
Có thể định nghĩa kiểu dữ liệu bằng type hoặc interface
Class dùng để mô hình hóa đối tượng
Class gồm property và method
Constructor dùng để khởi tạo object
Extends dùng để kế thừa
Super dùng để gọi constructor của class cha
POM là Page Object Model
POM giúp tổ chức automation test theo từng page
Mỗi page là một class
POM giúp code dễ maintain, dễ đọc và tái sử dụng tốt hơn
```

---

## 25. Ghi nhớ nhanh

```
TypeScript = JavaScript + type
type/interface = định nghĩa cấu trúc dữ liệu
class = khuôn mẫu để tạo object
property = thuộc tính
method = hành động
constructor = hàm khởi tạo object
extends = kế thừa class cha
super() = gọi constructor của class cha
POM = mỗi page là một class
```

# Class và kế thừa trong TypeScript

## 1. Class là gì?

Hiểu đơn giản:

```
Class = bản thiết kế / khuôn mẫu để tạo ra object
Object = sản phẩm thật được tạo từ class
```

Ví dụ ngoài đời:

```
Bản thiết kế xe hơi = class
Chiếc xe thật ngoài đời = object

Bản thiết kế nhà = class
Căn nhà thật = object
```

Trong code cũng vậy.

Ví dụ có class `User`:

```tsx
class User {
  name: string;
  email: string;
  age: number;

  constructor(name: string, email: string, age: number) {
    this.name = name;
    this.email = email;
    this.age = age;
  }
}
```

Class `User` là bản thiết kế. Từ class đó, mình tạo ra các object thật:

```tsx
const user1 = new User('An', 'an@example.com', 25);
const user2 = new User('Binh', 'binh@example.com', 30);
```

Ở đây:

```
user1
user2
```

là object được tạo từ class `User`.

---

## 2. Class gồm những gì?

Một class thường có 3 phần chính:

```
property
constructor
method
```

Ví dụ:

```tsx
class User {
  name: string;
  email: string;
  age: number;

  constructor(name: string, email: string, age: number) {
    this.name = name;
    this.email = email;
    this.age = age;
  }

  getInfo(): string {
    return `${this.name} (${this.email}) - ${this.age} tuổi`;
  }

  isAdult(): boolean {
    return this.age >= 18;
  }

  updateEmail(newEmail: string): void {
    this.email = newEmail;
  }
}
```

---

## 3. Property là gì?

`property` là thuộc tính / đặc điểm của object.

Trong ví dụ trên:

```tsx
name: string;
email: string;
age: number;
```

là property.

Nó mô tả object `User` có những thông tin gì.

Ví dụ:

```tsx
const user1 = new User('An', 'an@example.com', 25);

console.log(user1.name);  // An
console.log(user1.email); // an@example.com
console.log(user1.age);   // 25
```

---

## 4. Constructor là gì?

`constructor` là hàm đặc biệt, tự động chạy khi mình tạo object bằng `new`.

Ví dụ:

```tsx
const user1 = new User('An', 'an@example.com', 25);
```

Khi dòng này chạy, constructor sẽ được gọi:

```tsx
constructor(name: string, email: string, age: number) {
  this.name = name;
  this.email = email;
  this.age = age;
}
```

Constructor nhận dữ liệu truyền vào:

```
'An'
'an@example.com'
25
```

Sau đó gán dữ liệu đó vào object hiện tại thông qua `this`.

---

## 5. `this` là gì?

`this` nghĩa là object hiện tại.

Ví dụ:

```tsx
const user1 = new User('An', 'an@example.com', 25);
```

Khi tạo `user1`, thì trong constructor:

```tsx
this.name = name;
this.email = email;
this.age = age;
```

có thể hiểu là:

```tsx
user1.name = 'An';
user1.email = 'an@example.com';
user1.age = 25;
```

Nếu tạo object khác:

```tsx
const user2 = new User('Binh', 'binh@example.com', 30);
```

thì `this` lúc này là `user2`.

Ghi nhớ:

```
this = object đang được xử lý tại thời điểm đó
```

---

## 6. Method là gì?

`method` là function nằm bên trong class.

Ví dụ:

```tsx
getInfo(): string {
  return `${this.name} (${this.email}) - ${this.age} tuổi`;
}
```

Method này thuộc về class `User`, nên object tạo từ `User` có thể gọi được:

```tsx
const user1 = new User('An', 'an@example.com', 25);

console.log(user1.getInfo());
```

Kết quả:

```
An (an@example.com) - 25 tuổi
```

Một số method khác:

```tsx
isAdult(): boolean {
  return this.age >= 18;
}

updateEmail(newEmail: string): void {
  this.email = newEmail;
}
```

Sử dụng:

```tsx
console.log(user1.isAdult()); // true

user1.updateEmail('an-new@example.com');
console.log(user1.email); // an-new@example.com
```

---

## 7. Vì sao cần class?

Nếu không dùng class, code dễ bị rời rạc.

Ví dụ:

```tsx
const user1 = {
  name: 'An',
  email: 'an@example.com',
  age: 25,
};

function getUserInfo(user: { name: string; email: string; age: number }) {
  return `${user.name} (${user.email}) - ${user.age} tuổi`;
}

function isAdult(user: { age: number }) {
  return user.age >= 18;
}

function updateEmail(user: { email: string }, newEmail: string) {
  user.email = newEmail;
}
```

Code trên vẫn chạy, nhưng có một số vấn đề:

```
Object nằm một chỗ
Function xử lý object nằm chỗ khác
Kiểu dữ liệu bị lặp lại
Code khó quản lý khi project lớn
Khó tái sử dụng
```

Dùng class thì gom được cả dữ liệu và hành động vào cùng một nơi:

```tsx
class User {
  name: string;
  email: string;
  age: number;

  constructor(name: string, email: string, age: number) {
    this.name = name;
    this.email = email;
    this.age = age;
  }

  getInfo(): string {
    return `${this.name} (${this.email}) - ${this.age} tuổi`;
  }

  isAdult(): boolean {
    return this.age >= 18;
  }

  updateEmail(newEmail: string): void {
    this.email = newEmail;
  }
}
```

Nhìn vào class `User` là biết ngay:

```
User có dữ liệu gì
User làm được hành động gì
```

---

## 8. Ví dụ class trong automation test

Trong automation test, mình hay dùng class để đại diện cho một page.

Ví dụ màn Login có:

```
username input
password input
login button
error message
```

Và có hành động:

```
go to login page
fill username
fill password
click login
get error message
```

Có thể viết class như sau:

```tsx
import { Page } from '@playwright/test';

class LoginPage {
  page: Page;

  usernameInput = '#user_login';
  passwordInput = '#user_pass';
  loginButton = '#wp-submit';
  errorMessage = '#login_error';

  constructor(page: Page) {
    this.page = page;
  }

  async gotoLoginPage(): Promise<void> {
    await this.page.goto('<https://example.com/wp-admin>');
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.locator(this.usernameInput).fill(username);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginButton).click();
  }

  async getErrorMessage(): Promise<string | null> {
    return await this.page.locator(this.errorMessage).textContent();
  }
}
```

Khi dùng trong test:

```tsx
test('Login fail', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.gotoLoginPage();
  await loginPage.login('invalid_user', 'invalid_pass');

  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage).toContain('invalid_user');
});
```

Test sẽ dễ đọc hơn.

Thay vì test phải biết chi tiết:

```
#user_login
#user_pass
#wp-submit
#login_error
```

thì test chỉ cần gọi:

```tsx
loginPage.login(...)
loginPage.getErrorMessage()
```

---

## 9. Kế thừa là gì?

Kế thừa trong TypeScript dùng từ khóa:

```tsx
extends
```

Hiểu đơn giản:

```
Class con có thể thừa hưởng property và method từ class cha
```

Ví dụ:

```
Animal là class cha
Dog là class con

Dog extends Animal
=> Dog có thể dùng lại những gì Animal có
```

Code ví dụ:

```tsx
class Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  eat(): void {
    console.log(`${this.name} is eating`);
  }
}

class Dog extends Animal {
  bark(): void {
    console.log(`${this.name} is barking`);
  }
}

const dog = new Dog('Milu');

dog.eat();
dog.bark();
```

Ở đây `Dog` không tự định nghĩa `eat()`, nhưng vẫn gọi được:

```tsx
dog.eat();
```

Vì `Dog` kế thừa từ `Animal`.

---

## 10. Class cha và class con

Trong kế thừa:

```tsx
class Dog extends Animal
```

thì:

```
Animal = class cha / parent class / base class
Dog = class con / child class / derived class
```

Class con có thể dùng:

```
property của class cha
method của class cha
```

và có thể thêm property/method riêng.

Ví dụ:

```tsx
class Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  eat(): void {
    console.log(`${this.name} is eating`);
  }
}

class Dog extends Animal {
  breed: string;

  constructor(name: string, breed: string) {
    super(name);
    this.breed = breed;
  }

  bark(): void {
    console.log(`${this.name} is barking`);
  }
}
```

`Dog` có:

```
name từ Animal
eat() từ Animal
breed của riêng Dog
bark() của riêng Dog
```

---

## 11. `super()` là gì?

Khi class con có constructor riêng, bắt buộc phải gọi:

```tsx
super(...)
```

`super()` dùng để gọi constructor của class cha.

Ví dụ:

```tsx
class Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }
}

class Dog extends Animal {
  breed: string;

  constructor(name: string, breed: string) {
    super(name);
    this.breed = breed;
  }
}
```

Ở đây:

```tsx
super(name);
```

nghĩa là gọi constructor của `Animal`:

```tsx
constructor(name: string) {
  this.name = name;
}
```

Sau khi `super(name)` chạy xong, class con mới gán tiếp:

```tsx
this.breed = breed;
```

Quy tắc quan trọng:

```
Trong constructor của class con, phải gọi super() trước khi dùng this.
```

Ví dụ sai:

```tsx
class Dog extends Animal {
  breed: string;

  constructor(name: string, breed: string) {
    this.breed = breed; // Sai
    super(name);
  }
}
```

Ví dụ đúng:

```tsx
class Dog extends Animal {
  breed: string;

  constructor(name: string, breed: string) {
    super(name);
    this.breed = breed;
  }
}
```

---

## 12. Kế thừa trong POM

Trong automation test, kế thừa rất hữu ích khi nhiều page có hành động chung.

Ví dụ nhiều page đều cần:

```
go back
reload page
get page title
wait for page load
```

Thay vì viết lại ở từng page, mình tạo class cha `BasePage`.

```tsx
import { Page } from '@playwright/test';

class BasePage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }
}
```

Sau đó các page con kế thừa:

```tsx
class LoginPage extends BasePage {
  usernameInput = '#user_login';
  passwordInput = '#user_pass';
  loginButton = '#wp-submit';

  async login(username: string, password: string): Promise<void> {
    await this.page.locator(this.usernameInput).fill(username);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginButton).click();
  }
}

class DashboardPage extends BasePage {
  heading = 'Dashboard';

  async isDisplayed(): Promise<boolean> {
    return this.page.url().includes('/wp-admin');
  }
}
```

Khi dùng:

```tsx
const loginPage = new LoginPage(page);
const dashboardPage = new DashboardPage(page);

await loginPage.login('admin', 'password123');
await loginPage.goBack();

await dashboardPage.reload();
const title = await dashboardPage.getTitle();
```

`LoginPage` không tự viết `goBack()`, nhưng vẫn dùng được vì kế thừa từ `BasePage`.

`DashboardPage` không tự viết `reload()` và `getTitle()`, nhưng vẫn dùng được vì kế thừa từ `BasePage`.

---

## 13. Vì sao kế thừa hữu ích?

Kế thừa giúp:

```
Tái sử dụng code
Tránh copy/paste method giống nhau
Gom logic chung vào class cha
Page class con gọn hơn
Dễ maintain hơn
```

Ví dụ nếu 10 page đều có method `goBack()`, không nên viết lại 10 lần.

Thay vào đó:

```tsx
class BasePage {
  async goBack(): Promise<void> {
    await this.page.goBack();
  }
}
```

Rồi các page khác kế thừa:

```tsx
class LoginPage extends BasePage {}
class DashboardPage extends BasePage {}
class UserPage extends BasePage {}
```

Tất cả đều dùng được:

```tsx
await loginPage.goBack();
await dashboardPage.goBack();
await userPage.goBack();
```

---

## 14. Có nên kế thừa quá nhiều không?

Không nên lạm dụng kế thừa.

Kế thừa phù hợp khi các class thật sự có phần chung.

Ví dụ hợp lý:

```
BasePage
  ├── LoginPage
  ├── DashboardPage
  └── UserManagementPage
```

Vì các page đều là page trong hệ thống, có thể có hành động chung.

Không nên kế thừa nếu hai class không liên quan rõ ràng, vì code sẽ khó hiểu.

Ghi nhớ:

```
Dùng extends khi class con thật sự là một dạng mở rộng của class cha.
```

---

## 15. Tổng kết dễ nhớ

```
Class = bản thiết kế để tạo object

Property = dữ liệu / thuộc tính của object

Method = hành động của object

Constructor = hàm chạy khi tạo object bằng new

this = object hiện tại

extends = kế thừa từ class cha

super() = gọi constructor của class cha

Class con dùng lại được property/method của class cha

Trong POM:
Mỗi page là một class
BasePage chứa logic chung
Các page cụ thể extends BasePage
```

Ví dụ ngắn nhất:

```tsx
class BasePage {
  constructor(protected page: Page) {}

  async goBack() {
    await this.page.goBack();
  }
}

class LoginPage extends BasePage {
  async login(username: string, password: string) {
    // login logic
  }
}
```

Ở đây:

```
LoginPage extends BasePage
```

nghĩa là:

```
LoginPage kế thừa BasePage
LoginPage dùng được method goBack()
LoginPage có thể có thêm method login()
```

# POM - Page Object Model

## 1. POM là gì?

**POM** là viết tắt của **Page Object Model**.

Hiểu đơn giản:

```
POM = mỗi page/màn hình trong hệ thống được viết thành một class riêng
```

Ví dụ hệ thống có các màn:

```
Login Page
Dashboard Page
User Management Page
Product Page
Cart Page
Checkout Page
```

Thì mình có thể tạo các class tương ứng:

```
LoginPage
DashboardPage
UserManagementPage
ProductPage
CartPage
CheckoutPage
```

POM là một **design pattern**, tức là một cách tổ chức code giúp code automation test:

```
sạch hơn
dễ đọc hơn
dễ maintain hơn
dễ tái sử dụng hơn
```

---

## 2. Core concept của POM

Core concept của POM là:

```
Mỗi page là một class
Mỗi page có properties và methods riêng
```

Trong đó:

```
Properties = các thành phần trên page
Methods = các hành động trên page
```

Ví dụ với màn Login:

```
Properties:
- username input
- password input
- remember me checkbox
- login button
- forgot password link
- error message

Methods:
- navigate to login page
- fill username
- fill password
- click login
- login
- get error message
- check login page displayed
```

---

## 3. Không dùng POM thì code như thế nào?

Khi chưa dùng POM, mỗi test thường tự viết locator và action trực tiếp.

Ví dụ:

```tsx
import { test, expect } from '@playwright/test';

test('Login success', async ({ page }) => {
  await page.goto('<https://example.com/login>');

  await page.fill('#username', 'admin');
  await page.fill('#password', 'password123');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL(/dashboard/);
});

test('Login with wrong password', async ({ page }) => {
  await page.goto('<https://example.com/login>');

  await page.fill('#username', 'admin');
  await page.fill('#password', 'wrongpassword');
  await page.click('button[type="submit"]');

  await expect(page.locator('.error')).toContainText('Sai mật khẩu');
});

test('Logout', async ({ page }) => {
  await page.goto('<https://example.com/login>');

  await page.fill('#username', 'admin');
  await page.fill('#password', 'password123');
  await page.click('button[type="submit"]');

  await page.click('#logout-button');

  await expect(page).toHaveURL(/login/);
});
```

Code này vẫn chạy được, nhưng có nhiều vấn đề.

---

## 4. Vấn đề khi không dùng POM

### 4.1. Locator bị lặp lại nhiều nơi

Ví dụ locator này bị lặp lại trong nhiều test:

```tsx
'#username'
'#password'
'button[type="submit"]'
```

Nếu UI thay đổi, ví dụ:

```tsx
'#username'
```

đổi thành:

```tsx
'#user_login'
```

thì mình phải sửa ở tất cả test có dùng locator đó.

---

### 4.2. Code dài và khó đọc

Trong test có quá nhiều dòng thao tác chi tiết:

```tsx
await page.fill('#username', 'admin');
await page.fill('#password', 'password123');
await page.click('button[type="submit"]');
```

Người đọc phải tự hiểu rằng 3 dòng này nghĩa là đang login.

Nếu có nhiều test, code sẽ rất dài và khó nhìn.

---

### 4.3. Khó maintain

Khi hệ thống lớn lên, số lượng test nhiều hơn, việc sửa locator/action ở nhiều nơi sẽ rất mất thời gian.

Ví dụ có 50 test cùng login.

Nếu locator của nút login đổi, mình có thể phải sửa 50 chỗ.

---

### 4.4. Khó tái sử dụng code

Nhiều test cần login, nhưng nếu không có POM thì test nào cũng phải viết lại:

```tsx
await page.fill('#username', 'admin');
await page.fill('#password', 'password123');
await page.click('button[type="submit"]');
```

Đây là copy/paste code, không tốt cho maintain.

---

## 5. Dùng POM thì code như thế nào?

Khi dùng POM, mình tách logic của page ra một class riêng.

Ví dụ tạo class `LoginPage`:

```tsx
import { Page } from '@playwright/test';

export class LoginPage {
  page: Page;

  usernameInput = '#username';
  passwordInput = '#password';
  loginButton = 'button[type="submit"]';
  errorMessage = '.error';

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(): Promise<void> {
    await this.page.goto('<https://example.com/login>');
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async getErrorMessage(): Promise<string | null> {
    return await this.page.locator(this.errorMessage).textContent();
  }

  async isDisplayed(): Promise<boolean> {
    return this.page.url().includes('/login');
  }
}
```

Sau đó trong test file, mình dùng class `LoginPage`:

```tsx
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login success', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('admin', 'password123');

  await expect(page).toHaveURL(/dashboard/);
});

test('Login with wrong password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('admin', 'wrongpassword');

  expect(await loginPage.getErrorMessage()).toContain('Sai mật khẩu');
});
```

Nhìn test sẽ dễ hiểu hơn:

```
Đi tới login page
Login
Verify kết quả
```

Test không cần biết chi tiết locator là gì.

---

## 6. Cấu trúc cơ bản của một Page Object

Một Page Object thường có cấu trúc như sau:

```tsx
import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  // Locators / Properties
  usernameInput = '#username';
  passwordInput = '#password';
  loginButton = 'button[type="submit"]';

  // Methods / Actions
  async navigate(): Promise<void> {
    await this.page.goto('<https://example.com/login>');
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }
}
```

Gồm 3 phần chính:

```
constructor
properties / locators
methods / actions
```

---

## 7. Constructor trong POM

Trong POM, constructor thường nhận vào `page`.

Ví dụ:

```tsx
constructor(private page: Page) {}
```

Hoặc viết rõ hơn:

```tsx
page: Page;

constructor(page: Page) {
  this.page = page;
}
```

Ý nghĩa:

```
Khi tạo LoginPage, mình truyền page của Playwright vào.
Sau đó class LoginPage có thể dùng this.page để thao tác với browser.
```

Ví dụ:

```tsx
const loginPage = new LoginPage(page);
```

Khi đó trong class `LoginPage`, `this.page` chính là `page` của Playwright test.

---

## 8. Properties trong POM

Properties thường là locator hoặc thông tin cố định của page.

Ví dụ:

```tsx
usernameInput = '#username';
passwordInput = '#password';
loginButton = 'button[type="submit"]';
errorMessage = '.error';
```

Các property này đại diện cho thành phần trên page.

Ưu điểm là locator được gom lại một chỗ.

Nếu locator đổi, mình chỉ cần sửa trong Page class.

---

## 9. Methods trong POM

Methods là các hành động trên page.

Ví dụ:

```tsx
async navigate(): Promise<void> {
  await this.page.goto('<https://example.com/login>');
}

async login(username: string, password: string): Promise<void> {
  await this.page.fill(this.usernameInput, username);
  await this.page.fill(this.passwordInput, password);
  await this.page.click(this.loginButton);
}

async getErrorMessage(): Promise<string | null> {
  return await this.page.locator(this.errorMessage).textContent();
}
```

Tên method thường nên bắt đầu bằng động từ:

```
navigate
login
logout
fillUsername
fillPassword
clickLogin
getErrorMessage
isDisplayed
openMenu
createUser
deleteUser
```

Vì method là hành động.

---

## 10. Ví dụ tách method nhỏ và method tổng hợp

Trong POM có thể viết method nhỏ:

```tsx
async fillUsername(username: string): Promise<void> {
  await this.page.fill(this.usernameInput, username);
}

async fillPassword(password: string): Promise<void> {
  await this.page.fill(this.passwordInput, password);
}

async clickLogin(): Promise<void> {
  await this.page.click(this.loginButton);
}
```

Sau đó viết method tổng hợp:

```tsx
async login(username: string, password: string): Promise<void> {
  await this.fillUsername(username);
  await this.fillPassword(password);
  await this.clickLogin();
}
```

Cách này giúp tái sử dụng linh hoạt hơn.

Ví dụ test chỉ muốn fill username thì gọi:

```tsx
await loginPage.fillUsername('admin');
```

Test muốn login đầy đủ thì gọi:

```tsx
await loginPage.login('admin', 'password123');
```

---

## 11. Lợi ích của POM

### 11.1. Dễ maintain

Locator được quản lý tập trung trong Page class.

Ví dụ nếu locator nút login đổi:

```tsx
loginButton = 'button[type="submit"]';
```

thành:

```tsx
loginButton = '#login-button';
```

Mình chỉ cần sửa trong `LoginPage`.

Các test dùng:

```tsx
await loginPage.login('admin', 'password123');
```

không cần sửa.

---

### 11.2. Code dễ đọc hơn

Không dùng POM:

```tsx
await page.fill('#username', 'admin');
await page.fill('#password', 'password123');
await page.click('button[type="submit"]');
```

Dùng POM:

```tsx
await loginPage.login('admin', 'password123');
```

Dòng code ngắn hơn và dễ hiểu hơn.

---

### 11.3. Tái sử dụng tốt hơn

Nhiều test có thể dùng chung method:

```tsx
await loginPage.navigate();
await loginPage.login('admin', 'password123');
```

Không cần copy/paste code login ở nhiều file test.

---

### 11.4. Test tập trung vào nghiệp vụ

Test file không nên chứa quá nhiều chi tiết kỹ thuật như locator.

Test nên đọc giống flow nghiệp vụ:

```tsx
await loginPage.navigate();
await loginPage.login('admin', 'password123');
await dashboardPage.verifyDisplayed();
```

Nhìn vào là hiểu ngay đang làm gì.

---

## 12. Tiêu chuẩn của POM

Không có một chuẩn duy nhất cho POM.

Cách viết POM có thể phụ thuộc vào:

```
Framework
Ngôn ngữ
Author
Sở thích
Kinh nghiệm
```

Tuy nhiên với Playwright + TypeScript, có thể đi theo nguyên tắc:

```
Mỗi page là một class
Tên class theo dạng PascalCase
Tên file thường theo page name
Locator để trong Page class
Action viết thành method
Test file chỉ gọi method từ Page class
Không để quá nhiều logic UI trong test file
```

Ví dụ:

```
pages/LoginPage.ts
pages/DashboardPage.ts
tests/login.spec.ts
```

---

## 13. Ví dụ cấu trúc folder POM

Một project có thể tổ chức như sau:

```
tests/
  login.spec.ts
  user.spec.ts

pages/
  BasePage.ts
  LoginPage.ts
  DashboardPage.ts
  UserManagementPage.ts
```

Trong đó:

```
tests/ = nơi viết test case
pages/ = nơi viết Page Object
```

---

## 14. Ví dụ hoàn chỉnh: LoginPage

File:

```
pages/LoginPage.ts
```

Code:

```tsx
import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  usernameInput = '#user_login';
  passwordInput = '#user_pass';
  loginButton = '#wp-submit';
  errorMessage = '#login_error';

  async navigate(): Promise<void> {
    await this.page.goto('<https://pw-practice-dev.playwrightvn.com/wp-admin>');
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.locator(this.usernameInput).fill(username);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginButton).click();
  }

  async getErrorMessage(): Promise<string | null> {
    return await this.page.locator(this.errorMessage).textContent();
  }
}
```

File test:

```
tests/login.spec.ts
```

Code:

```tsx
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login fail', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('invalid_user', 'invalid_pass');

  const errorMessage = await loginPage.getErrorMessage();

  expect(errorMessage).toContain('invalid_user');
});
```

---

## 15. Multiple POM

Trong hệ thống thực tế sẽ có nhiều page, nên sẽ có nhiều Page Object.

Ví dụ:

```
LoginPage
DashboardPage
UserManagementPage
CreateUserPage
EditUserPage
```

Mỗi class chỉ nên chịu trách nhiệm cho page của nó.

Ví dụ:

```
LoginPage
- navigate()
- login()
- getErrorMessage()

DashboardPage
- verifyDisplayed()
- openUserMenu()
- logout()

UserManagementPage
- navigate()
- searchUser()
- deleteUser()

CreateUserPage
- fillUserInfo()
- selectRole()
- submit()
```

Không nên để `LoginPage` xử lý cả logic tạo user, vì đó không phải trách nhiệm của Login page.

---

## 16. Multiple POM với extends

Nếu nhiều page có method chung, có thể tạo class cha `BasePage`.

Ví dụ các page đều cần:

```
goBack()
reload()
getTitle()
waitForPageLoad()
```

Thay vì viết lại ở từng page, mình viết vào `BasePage`.

File:

```
pages/BasePage.ts
```

Code:

```tsx
import { Page } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
```

Sau đó `LoginPage` kế thừa `BasePage`:

```tsx
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  usernameInput = '#user_login';
  passwordInput = '#user_pass';
  loginButton = '#wp-submit';

  async navigate(): Promise<void> {
    await this.page.goto('<https://pw-practice-dev.playwrightvn.com/wp-admin>');
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.locator(this.usernameInput).fill(username);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginButton).click();
  }
}
```

Vì `LoginPage extends BasePage`, nên `LoginPage` dùng được method của `BasePage`.

Ví dụ:

```tsx
const loginPage = new LoginPage(page);

await loginPage.navigate();
await loginPage.goBack();
await loginPage.reload();
```

Mặc dù `goBack()` và `reload()` không viết trong `LoginPage`, nhưng vẫn dùng được vì kế thừa từ `BasePage`.

---

## 17. `protected page: Page` là gì?

Trong `BasePage`, thường viết:

```tsx
constructor(protected page: Page) {}
```

Ý nghĩa:

```
page được lưu vào class
class cha dùng được page
class con cũng dùng được page
bên ngoài class không truy cập trực tiếp được page
```

`protected` nghĩa là:

```
Dùng được trong class hiện tại và class con
Không dùng trực tiếp từ bên ngoài object
```

Ví dụ:

```tsx
export class BasePage {
  constructor(protected page: Page) {}
}
```

Class con:

```tsx
export class LoginPage extends BasePage {
  async navigate(): Promise<void> {
    await this.page.goto('<https://example.com/login>');
  }
}
```

`LoginPage` dùng được `this.page` vì `page` là `protected`.

---

## 18. Khi nào nên dùng POM?

Nên dùng POM khi:

```
Project có nhiều test
Nhiều test dùng chung một page
Locator bị lặp lại nhiều nơi
Muốn code dễ maintain hơn
Muốn test dễ đọc hơn
Muốn chuẩn bị cho framework automation lâu dài
```

Với project nhỏ để học, có thể viết trực tiếp trong test.

Nhưng khi số lượng test tăng, POM sẽ giúp quản lý code tốt hơn nhiều.

---

## 19. Khi nào chưa cần POM?

Không nhất thiết phải dùng POM quá sớm nếu:

```
Chỉ có 1-2 test rất nhỏ
Đang thử nhanh một locator
Đang debug một flow đơn giản
```

Nhưng khi test bắt đầu có nhiều flow lặp lại, nên tách POM.

---

## 20. Lỗi thường gặp khi viết POM

### 20.1. Đưa quá nhiều logic vào test file

Không nên viết test như này nếu đã dùng POM:

```tsx
await page.locator('#user_login').fill('admin');
await page.locator('#user_pass').fill('password123');
await page.locator('#wp-submit').click();
```

Nên viết:

```tsx
await loginPage.login('admin', 'password123');
```

---

### 20.2. Đưa sai trách nhiệm vào Page class

Ví dụ không nên để `LoginPage` xử lý tạo user.

Sai trách nhiệm:

```
LoginPage.createUser()
```

Vì tạo user thuộc về User Management hoặc Create User page.

Tốt hơn:

```
UserManagementPage.createUser()
CreateUserPage.fillUserInfo()
```

---

### 20.3. Method đặt tên không rõ nghĩa

Không nên đặt tên method quá chung chung:

```tsx
async doSomething() {}
async clickButton() {}
async action1() {}
```

Nên đặt tên rõ nghĩa:

```tsx
async login(username: string, password: string) {}
async clickLoginButton() {}
async getErrorMessage() {}
async selectRole(role: string) {}
```

---

### 20.4. POM quá lớn

Nếu một Page class quá dài, chứa quá nhiều logic, nên xem lại có cần tách page/component không.

Ví dụ có thể tách:

```
HeaderComponent
SidebarComponent
UserTableComponent
```

---

## 21. Tóm tắt dễ nhớ

```
POM = Page Object Model

POM là design pattern giúp tổ chức code automation test sạch hơn.

Mỗi page là một class.

Properties = locator / thành phần của page.

Methods = hành động trên page.

Không dùng POM:
- Locator lặp lại nhiều nơi
- Code dài
- Khó đọc
- Khó maintain
- Khó tái sử dụng

Dùng POM:
- Locator gom về một nơi
- Test dễ đọc hơn
- Code dễ maintain hơn
- Tái sử dụng method tốt hơn

Multiple POM:
- Có nhiều page thì tạo nhiều Page class

Extends trong POM:
- BasePage chứa logic chung
- Page cụ thể extends BasePage để tái sử dụng code
```

# Type vs Interface trong TypeScript

## 1. Vì sao cần `type` và `interface`?

Trong TypeScript, `type` và `interface` đều dùng để **định nghĩa kiểu dữ liệu**.

Hiểu đơn giản:

```
Khi mình tạo object, mình muốn nói rõ object đó phải có những field nào,
field đó thuộc kiểu dữ liệu gì.
```

Ví dụ một object user:

```tsx
const user = {
  name: 'Phong',
  age: 18,
};
```

Object này có 2 thuộc tính:

```
name
age
```

Nhưng nếu không khai báo kiểu, TypeScript không có “bản thiết kế” rõ ràng cho object đó.

Vì vậy mình có thể định nghĩa kiểu dữ liệu bằng `interface` hoặc `type`.

---

## 2. `interface` là gì?

`interface` dùng để định nghĩa cấu trúc của object hoặc class.

Ví dụ:

```tsx
interface User {
  name: string;
  age: number;
}

const user1: User = {
  name: 'Phong',
  age: 18,
};
```

Ở đây:

```tsx
interface User
```

nghĩa là mình đang định nghĩa một kiểu dữ liệu tên là `User`.

Kiểu `User` yêu cầu object phải có:

```
name: string
age: number
```

Nên object này đúng:

```tsx
const user1: User = {
  name: 'Phong',
  age: 18,
};
```

Nhưng object này sai:

```tsx
const user2: User = {
  name: 'Phong',
};
```

Vì thiếu `age`.

Object này cũng sai:

```tsx
const user3: User = {
  name: 'Phong',
  age: '18',
};
```

Vì `age` phải là `number`, nhưng đang truyền vào `string`.

---

## 3. `type` là gì?

`type` cũng dùng để định nghĩa kiểu dữ liệu.

Ví dụ:

```tsx
type User = {
  name: string;
  age: number;
};

const user1: User = {
  name: 'Phong',
  age: 18,
};
```

Về ví dụ object đơn giản, `type` và `interface` nhìn khá giống nhau.

Cả hai đều giúp định nghĩa object `User` gồm:

```
name: string
age: number
```

---

## 4. Điểm giống nhau giữa `type` và `interface`

Cả `type` và `interface` đều có thể dùng để định nghĩa cấu trúc dữ liệu.

Ví dụ dùng `interface`:

```tsx
interface User {
  name: string;
  age: number;
}
```

Ví dụ dùng `type`:

```tsx
type User = {
  name: string;
  age: number;
};
```

Hai cách trên đều mô tả cùng một kiểu object:

```
User có name kiểu string
User có age kiểu number
```

Vậy với object đơn giản, dùng `type` hay `interface` đều được.

---

# 5. Khác biệt chính giữa `type` và `interface`

## 5.1. Interface có thể mở rộng bằng Declaration Merging

`Declaration Merging` nghĩa là mình có thể khai báo cùng một `interface` nhiều lần, TypeScript sẽ tự động gộp chúng lại.

Ví dụ:

```tsx
interface Animal {
  name: string;
}

interface Animal {
  age: number;
}

const dog: Animal = {
  name: 'Buddy',
  age: 3,
};
```

Ở đây mình khai báo `interface Animal` hai lần.

Lần 1:

```tsx
interface Animal {
  name: string;
}
```

Lần 2:

```tsx
interface Animal {
  age: number;
}
```

TypeScript sẽ gộp lại thành:

```tsx
interface Animal {
  name: string;
  age: number;
}
```

Nên object `dog` bắt buộc có cả:

```
name
age
```

---

## 5.2. Type không thể khai báo lại cùng tên

Với `type`, không thể khai báo lại cùng một tên.

Ví dụ sai:

```tsx
type Animal = {
  name: string;
};

type Animal = {
  age: number;
};
```

TypeScript sẽ báo lỗi kiểu:

```
Duplicate identifier 'Animal'
```

Nghĩa là:

```
Tên Animal đã được dùng rồi, không được khai báo lại.
```

---

## 5.3. Khi nào Declaration Merging hữu ích?

Declaration Merging hữu ích khi làm việc với:

```
Thư viện
Public API
Framework
Plugin
Code cần cho phép mở rộng thêm
```

Ví dụ thư viện có sẵn:

```tsx
interface User {
  name: string;
}
```

Một module khác muốn bổ sung thêm field:

```tsx
interface User {
  role: string;
}
```

Sau khi gộp, `User` có:

```
name
role
```

Điều này khá tiện khi cần mở rộng kiểu dữ liệu ở nhiều nơi.

---

# 6. Type linh hoạt hơn với Union và Intersection

## 6.1. Union Type là gì?

Union nghĩa là **hoặc**.

Cú pháp:

```tsx
type Status = 'active' | 'inactive' | 'pending';
```

Hiểu là:

```
Status chỉ được nhận một trong các giá trị:
- active
- inactive
- pending
```

Ví dụ đúng:

```tsx
let status1: Status = 'active';
let status2: Status = 'inactive';
let status3: Status = 'pending';
```

Ví dụ sai:

```tsx
let status4: Status = 'done';
```

Vì `'done'` không nằm trong danh sách được cho phép.

---

## 6.2. Union với nhiều kiểu dữ liệu

Ví dụ:

```tsx
type ID = string | number;
```

Nghĩa là `ID` có thể là:

```
string
hoặc
number
```

Ví dụ đúng:

```tsx
let id1: ID = 'abc123';
let id2: ID = 123;
```

Ví dụ sai:

```tsx
let id3: ID = true;
```

Vì `true` là boolean, không phải string hoặc number.

---

## 6.3. Intersection Type là gì?

Intersection nghĩa là **kết hợp nhiều kiểu lại với nhau**.

Cú pháp dùng dấu `&`.

Ví dụ:

```tsx
type Person = {
  name: string;
};

type Employee = {
  salary: number;
};

type Worker = Person & Employee;
```

Ở đây:

```tsx
type Worker = Person & Employee;
```

nghĩa là `Worker` phải có cả field của `Person` và `Employee`.

Tức là `Worker` phải có:

```
name: string
salary: number
```

Ví dụ đúng:

```tsx
const worker1: Worker = {
  name: 'An',
  salary: 1000,
};
```

Ví dụ sai:

```tsx
const worker2: Worker = {
  name: 'An',
};
```

Vì thiếu `salary`.

---

# 7. Interface mở rộng bằng `extends`

`interface` có thể mở rộng interface khác bằng `extends`.

Ví dụ:

```tsx
interface Person {
  name: string;
}

interface Employee extends Person {
  salary: number;
}
```

Ở đây:

```tsx
interface Employee extends Person
```

nghĩa là `Employee` kế thừa toàn bộ field của `Person`.

Vậy `Employee` sẽ có:

```
name: string
salary: number
```

Ví dụ:

```tsx
const employee1: Employee = {
  name: 'An',
  salary: 1000,
};
```

---

## 7.1. So sánh `extends` của interface và `&` của type

Với interface:

```tsx
interface Person {
  name: string;
}

interface Employee extends Person {
  salary: number;
}
```

Với type:

```tsx
type Person = {
  name: string;
};

type Employee = {
  salary: number;
};

type Worker = Person & Employee;
```

Hai cách đều có thể tạo kiểu dữ liệu kết hợp.

Nhưng về mặt đọc code, `interface extends` thường rõ hơn khi làm việc với object/class structure.

---

# 8. Type có thể đặt tên cho Primitive, Union, Tuple

Đây là điểm `interface` không làm được.

## 8.1. Primitive là gì?

Primitive là các kiểu dữ liệu cơ bản như:

```
string
number
boolean
null
undefined
```

Ví dụ dùng `type` để đặt tên cho primitive:

```tsx
type Name = string;
type Age = number;
```

Sau đó dùng:

```tsx
const userName: Name = 'Phong';
const userAge: Age = 18;
```

Ở đây:

```
Name thực chất là string
Age thực chất là number
```

Việc đặt tên giúp code dễ hiểu hơn trong một số tình huống.

---

## 8.2. Tuple là gì?

Tuple là array có số lượng phần tử cố định và kiểu dữ liệu từng vị trí được xác định rõ.

Ví dụ:

```tsx
type Point = [number, number];
```

Nghĩa là `Point` là một array có đúng 2 phần tử, cả hai đều là number.

Ví dụ đúng:

```tsx
const point1: Point = [10, 20];
```

Ví dụ sai:

```tsx
const point2: Point = [10];
```

Vì thiếu phần tử thứ hai.

Ví dụ sai:

```tsx
const point3: Point = [10, '20'];
```

Vì phần tử thứ hai phải là number, nhưng đang là string.

---

## 8.3. Union với type

Như đã nói ở trên, `type` rất mạnh khi dùng Union.

Ví dụ:

```tsx
type Result = Success | Error;
```

Nghĩa là `Result` có thể là kiểu `Success` hoặc kiểu `Error`.

`interface` không dùng trực tiếp theo kiểu này được.

---

# 9. Type dùng được Mapped Types

## 9.1. Mapped Type là gì?

Mapped Type là cách tạo ra một type mới bằng cách “duyệt qua” các key của type cũ.

Nghe hơi khó, nhưng hiểu đơn giản là:

```
Lấy một object type có sẵn
Sau đó tạo ra object type mới dựa trên các field cũ
```

Ví dụ:

```tsx
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};
```

Đoạn này nghĩa là:

```
Với mỗi property P trong type T,
tạo lại property đó,
nhưng thêm readonly vào.
```

Ví dụ có type `User`:

```tsx
type User = {
  name: string;
  age: number;
};
```

Tạo type mới:

```tsx
type ReadonlyUser = Readonly<User>;
```

Kết quả tương đương:

```tsx
type ReadonlyUser = {
  readonly name: string;
  readonly age: number;
};
```

Nghĩa là:

```
name không được sửa
age không được sửa
```

Ví dụ:

```tsx
const user: ReadonlyUser = {
  name: 'Phong',
  age: 18,
};

user.name = 'An'; // Lỗi vì name là readonly
```

---

# 10. Interface extends nhiều interface

`interface` có thể extends nhiều interface khác nhau.

Ví dụ:

```tsx
interface Colorful {
  color: string;
}

interface Circle {
  radius: number;
}

interface ColorfulCircle extends Colorful, Circle {}
```

Ở đây:

```tsx
interface ColorfulCircle extends Colorful, Circle {}
```

nghĩa là `ColorfulCircle` kế thừa cả:

```
Colorful
Circle
```

Vậy `ColorfulCircle` sẽ có:

```
color: string
radius: number
```

Ví dụ:

```tsx
const circle: ColorfulCircle = {
  color: 'red',
  radius: 10,
};
```

---

## 10.1. Type cũng làm được bằng `&`

Với `type`, có thể viết:

```tsx
type ColorfulCircle = Colorful & Circle;
```

Cách này cũng tạo ra type có cả:

```
color
radius
```

Nhưng với object/class structure, `interface extends` thường dễ đọc hơn.

---

# 11. Interface dùng với class implements

## 11.1. `implements` là gì?

`implements` nghĩa là class cam kết sẽ làm theo cấu trúc của interface.

Ví dụ:

```tsx
interface Shape {
  area(): number;
}
```

Interface `Shape` yêu cầu bất kỳ class nào implement nó phải có method:

```tsx
area(): number;
```

Class `Circle` implement `Shape`:

```tsx
class Circle implements Shape {
  constructor(private radius: number) {}

  area() {
    return Math.PI * this.radius ** 2;
  }
}
```

Ở đây:

```tsx
class Circle implements Shape
```

nghĩa là:

```
Circle cam kết có đầy đủ những gì Shape yêu cầu
```

Vì `Shape` yêu cầu method `area()`, nên `Circle` phải có method `area()`.

Nếu thiếu method `area()`, TypeScript sẽ báo lỗi.

---

## 11.2. Vì sao interface hợp với class?

Vì interface mô tả “hợp đồng” mà class phải tuân theo.

Ví dụ:

```tsx
interface Shape {
  area(): number;
}
```

Có thể hiểu như:

```
Bất kỳ hình nào cũng phải tính được diện tích.
```

Sau đó nhiều class có thể implement:

```tsx
class Circle implements Shape {
  constructor(private radius: number) {}

  area() {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle implements Shape {
  constructor(private width: number, private height: number) {}

  area() {
    return this.width * this.height;
  }
}
```

Cả `Circle` và `Rectangle` đều có method `area()`.

---

# 12. Khi nào dùng Interface?

Dùng `interface` khi:

```
Cần định nghĩa object/class structure
Cần Declaration Merging
Làm việc với OOP
Class implements interface
Làm public API
Muốn code dễ mở rộng
```

## 12.1. Object/class structure là gì?

Object/class structure là cấu trúc của object hoặc class.

Ví dụ:

```tsx
interface User {
  name: string;
  age: number;
}
```

Interface này nói rằng object `User` phải có:

```
name
age
```

---

## 12.2. Public API là gì?

Public API là phần được dùng bởi bên ngoài.

Ví dụ trong thư viện hoặc framework, có một kiểu dữ liệu mà người khác sẽ import và sử dụng.

Với public API, `interface` thường phù hợp vì có thể mở rộng bằng Declaration Merging.

---

# 13. Khi nào dùng Type?

Dùng `type` khi:

```
Cần Union types
Cần Intersection types
Làm việc với primitives
Làm việc với tuples
Cần Mapped Types
Cần Conditional Types
Muốn type chính xác, không merge
```

---

## 13.1. Type dùng tốt với Union

Ví dụ:

```tsx
type Status = 'active' | 'inactive' | 'pending';
```

Đây là trường hợp nên dùng `type`.

---

## 13.2. Type dùng tốt với Tuple

Ví dụ:

```tsx
type Point = [number, number];
```

Đây cũng là trường hợp nên dùng `type`.

---

## 13.3. Type dùng tốt với Mapped Types

Ví dụ:

```tsx
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};
```

Đây là kiểu nâng cao, `type` xử lý tốt hơn.

---

## 13.4. Type dùng tốt với Conditional Types

Conditional Types là kiểu dữ liệu có điều kiện.

Ví dụ đơn giản:

```tsx
type IsString<T> = T extends string ? true : false;
```

Nghĩa là:

```
Nếu T là string thì trả về true
Nếu không thì trả về false
```

Ví dụ:

```tsx
type A = IsString<string>; // true
type B = IsString<number>; // false
```

---

# 14. Ví dụ ApiResponse dùng Generic, Union Type

Trong ảnh có ví dụ:

```tsx
type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };

type UserResponse = ApiResponse<User>;
```

Giải thích từng phần.

## 14.1. Generic `<T>` là gì?

`T` là một kiểu dữ liệu được truyền vào sau.

Có thể hiểu:

```
T là chỗ trống đại diện cho kiểu dữ liệu.
Khi dùng thật, mình truyền kiểu cụ thể vào.
```

Ví dụ:

```tsx
ApiResponse<User>
```

thì `T` chính là `User`.

---

## 14.2. Union trong ApiResponse

```tsx
type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };
```

Nghĩa là response API chỉ có thể rơi vào 1 trong 2 trường hợp.

Trường hợp thành công:

```tsx
{
  success: true;
  data: T;
}
```

Trường hợp thất bại:

```tsx
{
  success: false;
  error: string;
}
```

Ví dụ:

```tsx
type User = {
  name: string;
  age: number;
};

type UserResponse = ApiResponse<User>;
```

Khi thành công:

```tsx
const response1: UserResponse = {
  success: true,
  data: {
    name: 'Phong',
    age: 18,
  },
};
```

Khi thất bại:

```tsx
const response2: UserResponse = {
  success: false,
  error: 'User not found',
};
```

Cách viết này rất rõ ràng vì response thành công và response thất bại có cấu trúc khác nhau.

---

# 15. Best Practice

## 15.1. Quy tắc đơn giản

Một quy tắc dễ nhớ:

```
Interface cho objects, đặc biệt là public API
Type cho mọi thứ còn lại
```

Cụ thể:

```
Dùng interface:
- object structure
- class structure
- public API
- class implements interface

Dùng type:
- union
- intersection
- tuple
- primitive alias
- mapped type
- conditional type
- utility type
```

---

## 15.2. Nhất quán trong dự án

Quan trọng nhất là:

```
Chọn một convention và giữ nguyên trong toàn bộ codebase.
```

Nghĩa là trong một dự án, team nên thống nhất:

```
Khi nào dùng interface
Khi nào dùng type
```

Không nên mỗi file viết một kiểu tùy hứng.

Ví dụ convention có thể là:

```
Interface cho object/class
Type cho union/tuple/utility
```

Sau đó cả team cùng tuân thủ.

---

# 16. Tổng kết dễ nhớ

## 16.1. Giống nhau

```
type và interface đều dùng để định nghĩa kiểu dữ liệu.
```

Ví dụ:

```tsx
interface User {
  name: string;
  age: number;
}

type UserType = {
  name: string;
  age: number;
};
```

---

## 16.2. Khác nhau

```
Interface:
- Tốt cho object/class structure
- Có Declaration Merging
- Dùng tốt với OOP
- Class có thể implements interface
- Có thể extends nhiều interface

Type:
- Tốt cho union
- Tốt cho intersection
- Tốt cho primitive alias
- Tốt cho tuple
- Tốt cho mapped type
- Tốt cho conditional type
- Không bị merge lại
```

---

## 16.3. Ghi nhớ nhanh

```
Interface = mô tả hình dạng object/class, dễ mở rộng

Type = đặt tên cho mọi loại kiểu dữ liệu, linh hoạt hơn

Interface dùng tốt khi nói về object/class

Type dùng tốt khi cần union, tuple, mapped type, conditional type
```

Ví dụ dễ nhớ:

```tsx
interface User {
  name: string;
  age: number;
}
```

Dùng cho object.

```tsx
type Status = 'active' | 'inactive' | 'pending';
```

Dùng cho union.

```tsx
type Point = [number, number];
```

Dùng cho tuple.

```tsx
type ID = string | number;
```

Dùng cho union nhiều kiểu.

---

# 17. Kết luận

Không có câu trả lời tuyệt đối là luôn phải dùng `type` hay luôn phải dùng `interface`.

Cách dễ áp dụng nhất cho người mới:

```
Dùng interface khi định nghĩa object hoặc class.

Dùng type khi cần union, tuple, primitive alias, mapped type hoặc conditional type.
```

Và quan trọng nhất:

```
Trong một project, hãy thống nhất convention và dùng nhất quán.
```