# Lesson 10: Class extend & Page Object Model

## Class extend - TypeScript

### 1. TypeScript & JavaScript

> TypeScript là **supperset** của JavaScript (mở rộng của JavaScript)

#### 1.1 Biên dịch TypeScript

> Code TypeScript cần được **biên dịch** qua JavaScript trước khi chạy thông qua các lênh như sau:

| Command | Description |
| --- | --- |
| `npm install -D typescript` | Cài đặt TypeScript vào `devDependencies`. |
| `npx tsc <file_path>` | Biên dịch file TypeScript (`.ts`) thành JavaScript (`.js`). |
| `node <file_path>` | Chạy file JavaScript sau khi biên dịch. |

**Workflow:** `.ts` → `npx tsc` → `.js` → `node`

#### 1.2 Advantages of TypeScript

- **Type System:** Có hệ thống kiểu dữ liệu.
- **Early Error Detection:** Phát hiện lỗi sớm.
- **Interface & Type Alias:** Hỗ trợ interface và type alias.
- **OOP Features:** Hỗ trợ lập trình hướng đối tượng.
- **Generic:** Hỗ trợ Generic.

#### 1.3 JavaScript vs TypeScript

| JavaScript | TypeScript |
| --- | --- |
| Không khai báo kiểu dữ liệu tường minh trong ví dụ trên. | Có thể khai báo kiểu dữ liệu, ví dụ `string`. |
| Có thể khó phát hiện một số lỗi kiểu dữ liệu trước khi chạy. | Có thể phát hiện lỗi kiểu dữ liệu sớm hơn. |

#### 1.4 Define Type

- Trong TypeScript, có thể định nghĩa kiểu dữ liệu thông qua `type` hoặc `interface`.
- Định nghĩa kiểu dữ liệu giúp code rõ ràng và dễ đọc hơn.
- Có thể định nghĩa kiểu dữ liệu cho:
  - Properties (thuộc tính).
  - Method name (tên phương thức).
  - Parameter types (kiểu dữ liệu tham số).
  - Return type (kiểu dữ liệu trả về).

### 2. Type vs Interface

#### 2.1 Điểm giống nhau

- Đều dùng để định nghĩa kiểu dữ liệu trong TypeScript.
- Đều có thể mô tả cấu trúc object và các thuộc tính.
- Đều hỗ trợ mở rộng cấu trúc dữ liệu.

#### 2.2 Điểm khác nhau

| Tiêu chí | `type` | `interface` |
| --- | --- | --- |
| Cú pháp | `type User = { ... }` | `interface User { ... }` |
| Khai báo lại cùng tên | Không thể khai báo lại trong cùng phạm vi | Hỗ trợ Declaration Merging |
| Union Type (`\|`) | Hỗ trợ định nghĩa trực tiếp | Không thể định nghĩa trực tiếp |
| Intersection Type (`&`) | Hỗ trợ kết hợp nhiều kiểu | Có thể mở rộng nhiều interface bằng `extends` |
| Primitive Alias | Hỗ trợ, ví dụ `type ID = string` | Không hỗ trợ trực tiếp |
| Tuple | Hỗ trợ | Không thể định nghĩa trực tiếp dưới dạng tuple |
| Mapped Types | Hỗ trợ | Không thể định nghĩa trực tiếp |
| Mở rộng kiểu | Dùng `&` để kết hợp kiểu | Dùng `extends` để kế thừa interface |

#### 2.3 Ví dụ

```typescript
// Type
type Status = "active" | "inactive";
type ID = string | number;

type Person = { name: string };
type Employee = { salary: number };
type Worker = Person & Employee;

// Interface
interface User {
  name: string;
}

interface Admin extends User {
  role: string;
}
```

#### 2.4 Note

- `interface`: Phù hợp để định nghĩa cấu trúc object và hỗ trợ Declaration Merging.
- `type`: Linh hoạt hơn khi định nghĩa Union, Intersection, Primitive Alias và Tuple.
- Cả hai đều có thể định nghĩa cấu trúc object.
- Lựa chọn tùy thuộc vào mục đích sử dụng và quy ước của project.

### 3. Class & extends

#### 3.1 Class

- `class`: Dùng để mô hình hóa một đối tượng. gồm các **thuộc tính(properties)** và **hành vi(method)**:
- **Properties:** Các thuộc tính, đặc điểm của đối tượng.
- **Methods:** Các hành vi, hành động mà đối tượng có thể thực hiện.
- `constructor()`: Hàm khởi tạo đối tượng.
- `this`: Tham chiếu đến đối tượng hiện tại.

**Example:**

```typescript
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

#### 3.2 Extends

- extends: là cơ chế **kế thừa (inheritance)**, cho phép một class kế thừa thuộc tính và phương thức từ class cha.
- **Parent class**: Class cha.
- **Child class**: Class con kế thừa từ class cha.
- **super()**: Gọi constructor của class cha khi khởi tạo class con.

```ts
class LoginPage {
  heading: string;

  constructor() {
    this.heading = "";
  }

  fillUsername(username: string) {
    console.log(`Filling username: ${username}`);
  }
}

class DashboardPage extends LoginPage {
  titleLoc: string;

  constructor() {
    super();
    this.titleLoc = "";
  }
}

const dashboard = new DashboardPage();
dashboard.fillUsername("Phong");
```

---

## POM (Page Object Module)

### 1. Definition

- **POM (Page Object Model)** là một design pattern giúp tổ chức code theo cấu trúc rõ ràng, dễ đọc và dễ bảo trì.
- POM thường sử dụng `class` để đại diện cho một trang web.

### 2. Structure of POM

| Component | Description | Example |
| --- | --- | --- |
| Class | Đại diện cho một trang web | `LoginPage` |
| Properties | Các thành phần của trang web | Username field, Password field, Login button |
| Methods | Các hành động trên trang web </br> Luôn bắt đầu bằng động từ | Fill username, Fill password, Click login |
| Constructor | Khởi tạo object và nhận `Page` từ Playwright | `constructor(private page: Page) {}` |

**Example:**

```typescript
import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}
}
```
