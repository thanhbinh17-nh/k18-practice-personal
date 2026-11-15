# 1. Git: remote, push, pull, stashing
### Remote
Hay remote repository là danh sách các repository được lưu trữ ở máy chủ từ xa (remote server), cho phép bạn cộng tác với người khác
Mỗi remote được định danh bằng một tên ngắn gọn và liên kết đến một URL

Ví dụ:

`git remote add origin git@github.com:bba/k18-practice.git`

Nghĩa là:
- Tên ngắn gọn: origin
- URL: git@github.com:bba/k18-practice.git

### Clone
Là hành động lấy code từ 1 repo đã có sẵn về máy tính cá nhân

`git clone <link repo>`

Có thể đặt lại tên cho thư mục clone:

`git clone <link repo> <tên mới>`

Nếu clone bằng HTTPS, mỗi lần push/ pull code lại phải nhập lại mật khẩu => bất tiện

### Push
Là hành động đưa code từ vùng repository ở local của một nhánh cụ thể lên trên remote

`git push <remote_name> <branch_name>`

VD: git push origin main

### Pull
Là hành động lấy code từ một nhánh cụ thể về nhánh local

`git pull <remote_name> <branch_name>`

VD: git pull origin main

Có thể pull từ một nhánh khác nhánh hiện tại về nhánh local. Lúc này hiện tượng merge xảy ra => học ở bài sau

### Stash
Là hành động lưu trữ các thay đổi hiện tại (ở vùng staging) vào một vùng nhớ tạm

`git stash save`

Stash giúp ta có thể chuyển đổi qua một nhánh khác dễ dàng hơn

Để lấy công việc lại, dùng lệnh:

`git stash pop`

### Merge request
Gộp code từ 1 nhánh sang nhánh còn lại
Reviewer = người review code

### Convention - bộ quy tắc
#### 1. Đặt tên branch

`<type>/<short-description>-<name>`

**type:**
- feat: tính năng mới
- fix: sửa lỗi
- conf: thay đổi cấu hình (config)
- chore: các thay đổi lặt vặt: xoá file không dùng, đổi tên file...

**short-description:** mục đích của branch được tạo ra

#### 2. Viết commit message

`<type>: <short-description>`

**type:**
- feat: tính năng mới
- fix: sửa lỗi
- conf: thay đổi cấu hình (config)
- chore: các thay đổi lặt vặt: xoá file không dùng, đổi tên file...

**short-description:** mục đích của commit

# 2. JavaScript: class
**Class** là một bản thiết kế (blueprint) để tạo ra các object có cùng đặc điểm và hành vi. Hãy tưởng tượng:
- Class giống như bản vẽ thiết kế một chiếc xe hơi
- Object (đối tượng) là chiếc xe thực tế được sản xuất từ bản vẽ đó

![alt text](image.png)
![alt text](image-1.png)

Lợi ích:
- Code ngắn gọn, không lặp lại
- Dễ bảo trì và mở rộng
- Tổ chức code rõ ràng hơn

Class giúp:
- Tạo nhiều object cùng kiểu dễ dàng
- Tổ chức code gọn gàng, rõ ràng
- Tái sử dụng code hiểu quả

Các thành phần chính:
- Constructor: Khởi tạo object
- Thuộc tính: Lưu trữ dữ liệu (this.property)
- Phương thức: Định nghĩa hành vi (functions)

Khai báo Class:
```ts
class TenClass {
    // Nội dung class
}

VD:
class TestCase {
    // Class để quản lý test case
}

class Product {
    // Class để quản lý sản phẩm
}
```

Hàm tạo (Constructor):
```ts
class Student {
    // Constructor - hàm khởi tạo
    constructor(name, grade) {
        this.name = name; // thuộc tính name
        this.grade = grade; // thuộc tính grade
    }
}

// Tạo object mới - constructor tự chạy
let student1 = new Student("Moon", 9);
console.log(student1.name); // Moon
console.log(student1.grade); // 9
```

Thuộc tính - Properties

Là các biến lưu trữ dữ liệu của object
```ts
class TestCase {
    constructor(id, title, priority) {
        // Thuộc tính instance (mỗi object có giá trị riêng)
        this.id = id;
        this.title = title;
        this.priority = priority;
        this.status = "Not Run"; // Giá trị mặc định
    }
}

let tc1 = new TestCase(1, "Login test", "High");
let tc2 = new TestCase(2, "Logout test", "Medium");

console.log(tc1.title); // Login test
console.log(tc2.title); // Logout test
console.log(tc1.status); // Not Run
```

Phương thức là các hàm định nghĩa hành vi của object
```ts
class TestCase {
  constructor(id, title) {
    this.id = id;
    this.title = title;
    this.status = "Not Run"; 
  }

  // Phương thức instance
  execute() {
    this.status = "Running";
    console.log(`Đang chạy test: ${this.title}`);
  }

  pass() {
    this.status = "Passed";
    console.log(`Test passed ${this.title} - PASSED`);
  }

  fail(reason) {
    this.status = "Failed";
    console.log(`Test failed ${this.title} - FAILED: ${reason}`);
  }

  getInfo() {
    return `Test #${this.id}: ${this.title} [${this.status}]`;
  }
}

// Sử dụng
let test1 = new TestCase(1, "Kiểm trả đăng nhập");
test1.execute(); // Đang chạy test: Kiểm trả đăng nhập
test1.pass(); // Test passed Kiểm trả đăng nhập - PASSED
console.log(test1.getInfo()); // Test #1: Kiểm trả đăng nhập [Passed]
```