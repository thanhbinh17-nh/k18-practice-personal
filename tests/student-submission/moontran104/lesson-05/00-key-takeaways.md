# 1. Function advance
```ts
// Function Declaration (Khai báo hàm)
function add(a, b) {
    return a + b;
};
```
### 1. Function expression
Định nghĩa function bằng cách gán nó cho 1 biến

```ts
// Function Expression (Biểu thức hàm)
const add = function(a, b) {
    return a + b;
};
```

### 2. Lambda function
Còn gọi là Arrow Function
```ts
// Arrow Function (Lambda)
const add = (a, b) => {
    return a + b;
};
```
Nếu chỉ có 1 dòng code, có thể rút gọn cặp ngoặc nhọn
```ts
// Arrow Function (Lambda)
const add = (a, b) => a + b;
```
![alt text](image.png)

### 3. Anonymous function
Hàm ẩn danh, function không có tên

Được dùng khi function chỉ dùng 1 lần hoặc làm callback

![alt text](image-1.png)

# 2. DOM - Document Object Model
Cây cấu trúc

Node

![alt text](image-2.png)

Một element có thẻ mở và thẻ đóng

![alt text](image-3.png)

hoặc thẻ tự đóng

![alt text](image-4.png)

### Một số thẻ HTML thường gặp
#### Thẻ cấu trúc cơ bản
- `<html>` thẻ gốc của trang
- `<head>` chứa metadata: tiêu đề website, hiển thị Google
- `<body>` nội dung của cả website hiển thị
- `<div>` khối/ container chung
- `<span>` inline container
- `<head>`, `<footer>`, `<nav>`, `<section>` thẻ ngữ nghĩa
#### Thẻ nội dung
- `<h1>` -> `<h6>` tiêu đề
- `<p>` đoạn văn
- `<a>` liên kết
- `<img>` hình ảnh
- `<ul>`, `<ol>`, `<li>` danh sách
#### Thẻ form (quan trọng cho testing)
- `<form>` biểu mẫu
- `<input>` ô nhập liệu (text, password, checkbox, readio, ...)
- `<button>` nút bấm
- `<select>` và `<option>` dropdown
- `<textarea>` vùng văn bản nhiều dòng

Demo các thẻ: https://material.playwrightvn.com/035-DOM-elements.html

# 3. Selector
3 loại selector thường dùng:
- XPath `//thẻ[@attribute='value']`
- CSS 
- Playwright selector

# 4. Playwright basic syntax
```ts
import { test } from '@playwright/test';

// test
test('Basic actions', async ({ page }) => {
    // Step: khai báo từng step của test case map 1-1 để dễ maintain
    // Navigate
    await test.step('Navigate to material website', async () => {
        await page.goto('https://material.playwrightvn.com/');
    })

    // Click: dblclick; click({button: 'right' })...
    await test.step('Click Bai hoc 1', async () => {
        await page.locator('//a[text()="Bài học 1: Register Page (có đủ các element)"]').click();
    })

    // Input
    await test.step('Input', async () => {
        // Paste content
        await page.locator("//input[@id='username']").fill("Moon Tran");
        // Gõ từng chữ
        await page.locator("//input[@id='email']").pressSequentially("moon.com", { delay: 1_000 });
    })

    // Radio button/ Checkbox
    await test.step('Radio button / Checkbox', async () => {
        // Lấy giá trị hiện tại đang check hay không
        let isCheckMale = await page.locator("//input[@id='male']").isChecked();
        console.log("isCheckMale: ", isCheckMale);

        // Action: check/ uncheck
        await page.locator("//input[@id='male']").check();
        isCheckMale = await page.locator("//input[@id='male']").isChecked();
        console.log("isCheckMale: ", isCheckMale);
    })

    // Select
    await test.step('Select option', async () => {
        await page.locator("//select[@id='country']").selectOption("Canada");
    })

    // Upload file
    await test.step('Upload file', async () => {
        await page.locator("//input[@id='profile']").setInputFiles("tests/data-test/data-test.txt");
    })
});
```