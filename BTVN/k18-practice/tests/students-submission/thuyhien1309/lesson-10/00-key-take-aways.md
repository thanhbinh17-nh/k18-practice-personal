# TỔNG HỢP KIẾN THỨC TYPESCRIPT & PLAYWRIGHT POM

---

## 1. Giới thiệu về TypeScript (TS) & JavaScript (JS)

### 1.1. TypeScript là gì?
* **TypeScript** là một **superset (tập mở rộng)** của **JavaScript**.
* Bổ sung cơ chế kiểm tra kiểu tĩnh (Static Type System) và các tính năng Hướng đối tượng (OOP) nâng cao, giúp phát triển ứng dụng quy mô lớn an toàn và ít lỗi hơn.

### 1.2. Biên dịch code TS sang JS
Do trình duyệt và môi trường Node.js không thể chạy trực tiếp file `.ts`, code TypeScript bắt buộc phải được biên dịch (transpile) sang JavaScript thuần trước khi thực thi.

* **Cài đặt TypeScript trong dự án (Dev Dependency):**
  ```bash
  npm install -D typescript
  ```
* **Biên dịch và thực thi:**
  ```bash
  # Biên dịch file TypeScript sang JavaScript (.js)
  npx tsc <file_path.ts>

  # Chạy file JavaScript đã biên dịch bằng Node.js
  node <file_path.js>
  ```

---

## 2. Phân biệt `Type` và `Interface` trong TypeScript

Cả `type` và `interface` đều dùng để khai báo định dạng/cấu trúc dữ liệu (shape) của một đối tượng, nhưng có những khác biệt quan trọng sau:

| Đặc tính | Interface | Type |
| :--- | :--- | :--- |
| **Mục đích** | Thường dùng để định nghĩa cấu trúc cho Object hoặc Contract cho Class. | Dùng để định nghĩa Object, Union Types, Primitive Types, Tuples,... |
| **Khai báo lại (Declaration Merging)** | **CÓ THỂ** khai báo lại nhiều lần trùng tên, TypeScript sẽ tự động **gộp (merge)** các thuộc tính lại với nhau. | **KHÔNG THỂ** khai báo lại trùng tên trong cùng một Scope (sẽ bị báo lỗi lặp tên). |
| **Cơ chế mở rộng** | Mở rộng bằng từ khóa `extends`. | Mở rộng bằng dấu giao `&` (Intersection Type). |

### Ví dụ minh họa:
```typescript
// --- INTERFACE (Cho phép gộp thuộc tính) ---
interface User {
  name: string;
}
interface User {
  age: number; // Tự động hợp nhất thành { name: string; age: number; }
}

// --- TYPE (Không cho phép khai báo lại) ---
type Role = 'admin' | 'user';
// type Role = string; // LỖI: Duplicate identifier 'Role'.
```

---

## 3. Lập trình Hướng đối tượng (OOP): Class, Extends & Constructor

### 3.1. Class (Lớp)
* **Class** dùng để mô hình hóa một đối tượng thực tế trong lập trình, bao gồm:
  * **Properties (Thuộc tính):** Lưu trữ dữ liệu/trạng thái của đối tượng.
  * **Methods (Phương thức/Hành vi):** Các hàm định nghĩa hành động của đối tượng.

### 3.2. Constructor (Hàm tạo)
* Là phương thức đặc biệt tự động thực thi ngay khi một đối tượng được khởi tạo từ Class bằng từ khóa `new`.



// Khi khởi tạo đối tượng, đoạn code trong constructor sẽ tự động chạy
const instance = new SimpleClass(); // In ra: "Hello Playwright"
```

### 3.3. Cơ chế Kế thừa (`extends`) & Từ khóa `super()`
* **`extends`:** Cho phép Class con kế thừa toàn bộ thuộc tính và phương thức từ Class cha, giúp tối ưu và tái sử dụng code.
* **`super()`:** Dùng để gọi **constructor của Class cha**. Trong Class con có kế thừa, bắt buộc phải gọi `super()` bên trong constructor.

---

## 4. Quy tắc Export / Import & Quản lý Thư mục Module

### 4.1. Từ khóa `export`
* Giúp xuất một `class`, `function`, `variable`, hoặc `interface` từ file hiện tại để file khác có thể nhập vào (`import`) và sử dụng.

```typescript
// Tại file: page/login-page.ts
export class LoginPage {
  // Code của LoginPage...
}
```

### 4.2. Từ khóa `import` & Quy tắc đường dẫn
```typescript

* **Lưu ý về cú pháp đường dẫn:**
  * `'./page/login-page'`: Dấu `./` dùng để truy cập vào folder/file nằm **cùng cấp** với file hiện tại.
  * **Đuôi file (`.ts`):** Ta có thể viết đầy đủ `'./page/login-page.ts'` hoặc **bỏ đuôi `.ts`** vì Node.js / JavaScript engine sẽ tự động tìm kiếm file tương ứng.
  * **Ra thư mục cha (`..`):** Dùng `..` để đi ra khỏi thư mục hiện tại lên thư mục cha bên ngoài.
    * *Ví dụ:* `import { LoginPage } from '../../page/login-page';`

---

## 5. Design Pattern: Page Object Model (POM) trong Automation Testing (Playwright)

### 5.1. Định nghĩa POM
* **Page Object Model (POM)** là một mô hình thiết kế (Design Pattern) phổ biến trong Automation Testing.
* Giúp tổ chức cấu trúc code gọn gàng, rõ ràng, giảm lặp code và vô cùng dễ bảo trì khi giao diện (UI) thay đổi.

### 5.2. Cấu trúc một Class POM (`POM = Class`)
Mỗi trang web (hoặc một thành phần giao diện) sẽ được đại diện bởi 1 Class gồm 2 phần chính:
1. **Properties (Thuộc tính):** Đại diện cho các phần tử trên trang web (Element Locators như ô input, button, checkbox,...).
2. **Methods (Phương thức):** Đại diện cho các thao tác/hành động của người dùng trên trang đó (như `login()`, `clickSubmit()`, `fillForm()`,...).

### 5.3. Tương tác với đối tượng `page` trong Playwright
* Hàm tạo (`constructor`) của POM Class thường truyền vào đối tượng `page` (kiểu `Page` trong Playwright) để làm phương tiện tương tác trực tiếp với trình duyệt.
* **Lưu ý về kế thừa:** Nếu thuộc tính `page` đã được định nghĩa ở **POM cha (BasePage)** thì ở các **POM con** không cần khai báo lại thuộc tính `page` nữa, chỉ cần truyền qua `super(page)`.




```