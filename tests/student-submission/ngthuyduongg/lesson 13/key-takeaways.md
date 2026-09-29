# Object Destructuring, Fixture, Test Generator, Video Recording


# 1. Object destructuring

## 1.1. Định nghĩa

- **Destruct** = phá huỷ, dỡ bỏ
  - Trong context JavaScript, destruct = lấy các **giá trị** của các **thuộc tính**, trong **object**.
  - Giúp code **ngắn gọn** hơn.


## 1.2. Ví dụ không dùng destructuring

```
const myClass = {                      // object có 2 thuộc tính
  school: 'BBA',
  course: 'Full-stack QA',
};

const school = myClass.school;         // truy cập từng thuộc tính bằng dấu chấm
const course = myClass.course;         // mỗi thuộc tính mất một dòng code

console.log(school);                   // => 'BBA',
console.log(course);                   // => 'Full-stack QA'
```

Số dòng code tỉ lệ thuận với số thuộc tính cần lấy, trong khi các dòng đó lặp lại cùng một khuôn mẫu `const X = object.X;`.

## 1.3. Ví dụ dùng destructuring

```
const myClass = {
  school: 'BBA',
  course: 'Full-stack QA',
};

// const school = myClass.school;      // không cần nữa
// const course = myClass.course;      // không cần nữa

const { school, course } = myClass;    // tất cả các thuộc tính chỉ tốn 1 dòng code

console.log(school);                   // => 'BBA',
console.log(course);                   // => 'Full-stack QA'
```

Quy tắc của cú pháp này:

```
const { school, course } = myClass;
//     └──── tên thuộc tính cần lấy, khớp chính xác
//                              └──── object nguồn

const { School } = myClass;            // => undefined, sai tên thuộc tính
const { course, school } = myClass;    // kết quả không đổi, thứ tự không ảnh hưởng
```

Dấu `{ }` nằm bên trái dấu `=` là cú pháp destructuring, không phải khai báo object mới.

## 1.4. So sánh hai cách

| Tiêu chí | Không destructuring | Có destructuring |
|---|---|---|
| Cú pháp | `const school = myClass.school;` | `const { school, course } = myClass;` |
| Số dòng | Mỗi thuộc tính một dòng | Mọi thuộc tính trong một dòng |
| Kết quả `console.log` | `'BBA'`, `'Full-stack QA'` | `'BBA'`, `'Full-stack QA'` |

Hai cách cho kết quả giống nhau, khác nhau ở độ dài code.

## 1.5. Nâng cao về Object destructuring

### 1.5.1. Multiple property

Dùng trong trường hợp bạn muốn destructuring nhiều thuộc tính của object:

```
const { prop1, prop2, ..., propN } = object
```

```
const myClass = {
  school: 'BBA',
  course: 'Full-stack QA',
  teacher: 'Mr. A',
};

const { school, course, teacher } = myClass;   // lấy 3 thuộc tính
const { course } = myClass;                    // lấy một phần thuộc tính, không bắt buộc lấy hết
```

### 1.5.2. Default value

Dùng trong trường hợp bạn muốn đặt giá trị mặc định cho một thuộc tính.

```
const { prop = 'Default' } = object;
```

```
const myClass = {
  school: 'BBA',                               // không có thuộc tính teacher
  count: 0,
};

const { teacher } = myClass;                   // => undefined
const { teacher = 'Chưa có GV' } = myClass;    // => 'Chưa có GV', thuộc tính không tồn tại
const { school = 'Trường khác' } = myClass;    // => 'BBA', thuộc tính tồn tại nên bỏ qua default
const { count = 10 } = myClass;                // => 0, giá trị 0 vẫn là giá trị hợp lệ
```

Default value chỉ áp dụng khi thuộc tính không tồn tại hoặc có giá trị `undefined`.

### 1.5.3. Alias

Dùng trong trường hợp bạn muốn đặt một cái tên khác cho property

```
const { prop: myProp } = object;
```

```
const myClass = {
  school: 'BBA',
  course: 'Full-stack QA',
};

const { school: schoolName } = myClass;        // lấy giá trị của school, gán vào biến schoolName

console.log(schoolName);                       // => 'BBA'
console.log(school);                           // => ReferenceError, biến school không tồn tại

const { school: s, course: c = 'N/A' } = myClass;   // kết hợp alias và default value
```

### 1.5.4. Bảng tra cứu

| Nhu cầu | Cú pháp | Dấu hiệu |
|---|---|---|
| Lấy nhiều thuộc tính | `const { prop1, prop2 } = object` | Các tên cách nhau bởi dấu phẩy |
| Đặt giá trị mặc định | `const { prop = 'Default' } = object;` | Dấu `=` bên trong `{ }` |
| Đổi tên biến | `const { prop: myProp } = object;` | Dấu `:` bên trong `{ }` |

Dấu `:` xử lý tên biến, dấu `=` xử lý giá trị.

---

# 2. Fixture

## 2.1. Fixture là gì?

Playwright sử dụng concept fixture:
- `page`
- `request`

Fixture là object được Playwright khởi tạo sẵn và truyền vào test. Test nhận fixture qua cú pháp destructuring ở tham số thứ hai của `test()`:

```
import { test } from '@playwright/test';

test('demo', async ({ page }) => {         // { page } là destructuring, lấy fixture page
  await page.goto('https://example.com');  // page đã được khởi tạo sẵn, test không tự tạo browser
});
```

## 2.2. Fixture giải quyết bài toán gì?


| Cơ chế | Kết quả |
|---|---|
| Tái sử dụng setup/teardown code | Code chuẩn bị và dọn dẹp viết một lần, dùng cho nhiều test |
| Chia sẻ objects giữa các test | Nhiều test dùng chung object đã khởi tạo, không lặp lại `new` |
| Tạo môi trường test độc lập | Mỗi test nhận instance riêng, dữ liệu test này không ảnh hưởng test khác |
| Mở rộng built-in fixtures | Bổ sung hành vi cho `page`, `context`, `browser` có sẵn |
| Nhóm test theo ngữ nghĩa | Test gom theo nghiệp vụ, không gom theo việc trùng đoạn setup |

### 2.2.1. VD không có fixture

```
import { test } from '@playwright/test';

test('test 1', async ({ page }) => {
  await page.goto('/login');                          // setup lặp lại
  await page.fill('#username', 'admin');              // setup lặp lại
  await page.fill('#password', '123456');             // setup lặp lại
  await page.click('#login-btn');                     // setup lặp lại
  // nội dung test 1
});

test('test 2', async ({ page }) => {
  await page.goto('/login');                          // 4 dòng setup copy lần 2
  await page.fill('#username', 'admin');
  await page.fill('#password', '123456');
  await page.click('#login-btn');
  // nội dung test 2
});
```

Selector thay đổi thì phải sửa ở mọi test có đoạn setup này.

### 2.2.2. VD có fixture

```
// fixtures.ts
import { test as base } from '@playwright/test';

const test = base.extend<{ loggedInPage: Page }>({
  loggedInPage: async ({ page }, use) => {
    await page.goto('/login');                        // setup viết một lần
    await page.fill('#username', 'admin');
    await page.fill('#password', '123456');
    await page.click('#login-btn');
    await use(page);                                  // giao page đã đăng nhập cho test
  },
});

export { test };
```

```
// spec.ts
import { test } from './fixtures';

test('test 1', async ({ loggedInPage }) => {
  // nội dung test 1, trang đã ở trạng thái đăng nhập
});

test('test 2', async ({ loggedInPage }) => {
  // nội dung test 2
});
```

## 2.3. Các built-in fixture

| Fixture | Type | Mô tả |
|---|---|---|
| **page** | Page | Tạo một page riêng biệt cho test. |
| context | BrowserContext | Tạo một context riêng biệt cho test. Fixture page phía trên cũng cùng context với context này. |
| browser | Browser | Browser được dùng chung giữa các test để tối ưu tài nguyên. |
| browserName | string | Tên browser đang chạy. Có thể là `chromium`, `firefox` hay `webkit`. |
| request | APIRequestContext | Một `APIRequestContext` instance độc lập. |

Quan hệ phân cấp:

```
browser        // dùng chung giữa các test
  └── context  // cookie, storage, session riêng; mới cho từng test
        └── page   // tab thao tác; mới cho từng test
```

`request` không phụ thuộc phân cấp này, dùng cho test API không cần giao diện.

```
test('ui', async ({ page, browserName }) => {
  console.log(browserName);                  // => 'chromium' | 'firefox' | 'webkit'
  await page.goto('https://example.com');
});

test('api', async ({ request }) => {
  const res = await request.get('/api/users');   // gọi API, không mở trang
});
```

## 2.4. Custom 1 fixture

- Sử dụng `test.extend()` để mở rộng test object.
- Khai báo và implement!

```
import { test as base } from '@playwright/test'    // import test gốc, đổi tên thành base
import { Page2 } from './page2'                    // import class dùng trong fixture

const test = base.extend<{ page2: Page2 }>({       // khai báo: fixture tên page2, type Page2
  page2: async ({ }, use) => {                     // implement: { } là nơi destructuring fixture khác nếu cần
    const page2 = new Page2();                     // setup: chạy trước mỗi test
    page2.sayMyName();                             // setup
    await use(page2);                              // giao page2 cho test, dừng cho tới khi test kết thúc
    console.log("after page2");                    // teardown: chạy sau khi test kết thúc
  }
})

export { test };                                   // export bản test đã mở rộng
```

Về `test.extend()` và `base.extend()`:

```
import { test } from '@playwright/test'
const test = test.extend({ ... })                  // lỗi: trùng tên biến test trong cùng scope

import { test as base } from '@playwright/test'    // `as` đặt biệt danh cho biến import
const test = base.extend({ ... })                  // base chính là test gốc, giải phóng tên test
```

`base` không phải API riêng, chỉ là tên đặt lại cho `test` khi import. `.extend()` trả về một object `test` mới có thêm fixture, không sửa `test` gốc, và có thể gọi nối tiếp nhiều lần.

Vị trí `await use()` quyết định thời điểm chạy:

| Vị trí code | Thời điểm chạy |
|---|---|
| Trên `await use()` | Trước mỗi test (setup) |
| Tại `await use()` | Test chạy |
| Dưới `await use()` | Sau khi test kết thúc (teardown) |

## 2.5. Nâng cao hơn về fixture

| Chủ đề | Nội dung |
|---|---|
| Overriding fixtures | Ghi đè fixture có sẵn, kể cả built-in |
| Worker-scoped fixtures | Setup chạy một lần cho mỗi worker thay vì mỗi test |
| Automatic fixtures | Fixture tự chạy, test không cần khai báo trong `{ }` |
| Fixture timeout | Đặt timeout riêng cho fixture |
| Fixtures-options | Truyền tham số cấu hình vào fixture từ config |
| Execution order | Thứ tự setup/teardown khi nhiều fixture phụ thuộc nhau |

---

# 3. Test generator

## 3.1. Test generator là gì?

Là việc thao tác mà sinh ra code (click sinh ra code)

Thao tác thủ công trên trình duyệt được Playwright ghi lại và chuyển thành code test tương ứng với từng hành động.

## 3.2. Test generator giải quyết bài toán gì?

- Cần code nhanh
- Muốn "lười", manual 1 đoạn rùi thao tác tay nốt

Cách dùng phổ biến: record một đoạn để lấy locator của các element khó viết tay, sau đó sửa lại thủ công phần còn lại — đặt tên biến, đưa vào POM, bổ sung assertion. Code sinh ra là bản nháp.

## 3.3. Sử dụng test generator trong Playwright

- **Record new**: tạo file mới và bắt đầu record
- **Record at cursor**: record và sinh ra code tại vị trí con trỏ chuột
- **Assertion:** Generate ra so sánh

| Chức năng | Dùng khi |
|---|---|
| Record new | Chưa có file test, bắt đầu từ đầu |
| Record at cursor | Đã có file test, chèn thao tác vào vị trí con trỏ |
| Assertion | Sinh câu lệnh kiểm tra text, giá trị, trạng thái element |

Ba chức năng nằm trong tab Testing của Playwright extension trên VS Code. Cách chạy bằng dòng lệnh:

```
npx playwright codegen https://example.com   # mở trình duyệt và record từ URL chỉ định
```

Code sinh ra có dạng:

```
await page.getByRole('textbox', { name: 'Username' }).fill('admin');   // sinh từ thao tác gõ
await page.getByRole('button', { name: 'Login' }).click();             // sinh từ thao tác click
await expect(page.getByText('Welcome')).toBeVisible();                 // sinh từ chức năng Assertion
```

Test chỉ gồm thao tác mà không có assertion thì không kiểm chứng được kết quả.

---

# 4. Video recording

## 4.1. Video recording là gì?

Là việc "quay video" lại toàn bộ quá trình test chạy

Playwright ghi lại màn hình trong lúc test tự chạy và xuất ra file video trong thư mục kết quả. Khác với test generator: test generator ghi thao tác để sinh code, video recording ghi màn hình để xem lại.

## 4.2. Video recording giải quyết bài toán gì?

- Giúp debug các test một cách dễ dàng hơn.
- Giúp generate ra evidence nhanh chóng

Test chạy headless không hiển thị giao diện, log lỗi chỉ báo trạng thái cuối cùng. Video cho thấy trạng thái trang tại thời điểm fail: popup che element, trang load chậm, điều hướng sai.

## 4.3. Sử dụng video recording trong Playwright

- Sửa trong file `playwright.config.ts`, mục `use`
- Các "mode":
  - **off**: tắt, không record
  - **on**: bật, record tất cả các test
  - **retain-on-failure**: record hết, nhưng chỉ giữ lại test fail
  - **on-first-retry**: record những test nào fail và retry

```
import { defineConfig } from '@playwright/test';

export default defineConfig({
  retries: 1,                            // on-first-retry cần retries > 0 mới có hiệu lực
  use: {
    video: 'retain-on-failure',          // thay bằng 'off' | 'on' | 'retain-on-failure' | 'on-first-retry'
  },
});
```

| Mode | Hành vi | Dung lượng |
|---|---|---|
| `off` | Không quay | Không |
| `on` | Quay và giữ toàn bộ test | Lớn nhất |
| `retain-on-failure` | Quay toàn bộ, xóa video của test pass | Trung bình |
| `on-first-retry` | Chỉ quay ở lần chạy lại của test fail | Nhỏ nhất |

`retain-on-failure` vẫn quay mọi test rồi mới xóa, nên không làm test chạy nhanh hơn, chỉ giảm dung lượng lưu trữ.
