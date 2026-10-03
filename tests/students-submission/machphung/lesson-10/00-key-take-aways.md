**TypeScript**
-
- TypeScript là mở rộng của JavaScript
- Code TypeScript cần được biên dịch qua JavaScript trước khi chạy
- **npm install -d typescript**
- *npx tsc <file_path>*
- Dùng lệnh **npx tsc <file_path>** để biên dịch file ts thành file js. Sau đó chạy bằng lệnh **node<file_path>** 


**Define type trong TypeScript**
-
- Trong TypeScript có thể định nghĩa *kiểu dữ liệu* thông qua type hoặc interface
- VD về **type**
  + type <type_name> = {
    prop1: dataType1;
    prop2: dataType2;
  }

  type User = {
    name: string;
    age: number;
  }

  const user1: User = {
    name: "Phong",
    age: 18,
  }

- VD về interface: ko có dấu = 

interface User {
  name: string;
  age: number;
}

const user1: User = {
  name: "Phong",
  age: 18,
}

**Class**
-
- Dùng để mô hình hóa 1 đối tượng có các property và method
  + Property: các đặc tính - danh từ
  + Methods: các hành động mà đối tượng có thể có - động từ
- Extends = kế thừa
  + Là cơ chế kế thừa cho phép 1 class thừa hưởng các thuộc tính và phương thức từ class cha
  + Hàm **super()** gọi tới hàm tạo của class cha

**POM - Page Object Modal**
-
- POM là design pattern - một cấu trúc code "sạch đẹp, dễ bảo trì"
- Hiểu đơn giản POM = class với:
  + **Properties**: các thành phần của trang web
  + **Methods**: các hành động trên trang web


