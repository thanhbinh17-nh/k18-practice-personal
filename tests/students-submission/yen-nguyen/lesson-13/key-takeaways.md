## 1. Nội dung buổi học

Bài học này tập trung vào 2 nội dung chính:

```
1. Object destructuring
2. Fixture trong Playwright
```

Trong đó:

```
Object destructuring = cách lấy nhanh giá trị từ object.

Fixture = cơ chế chuẩn bị sẵn dữ liệu, môi trường, object hoặc page trước khi test chạy.
```

---

# 2. Object destructuring

## 2.1. Object destructuring là gì?

Object destructuring là cú pháp trong JavaScript/TypeScript dùng để lấy giá trị từ object ra biến một cách ngắn gọn.

Từ `destructuring` có nghĩa là “phá cấu trúc”, “tách ra”.

Trong context JavaScript:

```
Object destructuring = lấy các giá trị của thuộc tính trong object ra biến.
```

Ví dụ object:

```tsx
const myClass = {
    school: 'BBA',
    course: 'Full-stack QA',
};
```

Object trên có 2 thuộc tính:

```
school
course
```

---

## 2.2. Không dùng destructuring

Nếu không dùng destructuring, muốn lấy từng thuộc tính ra biến thì viết như sau:

```tsx
const myClass = {
    school: 'BBA',
    course: 'Full-stack QA',
};

const school = myClass.school;
const course = myClass.course;

console.log(school); // => 'BBA'
console.log(course); // => 'Full-stack QA'
```

Nhược điểm:

```
Mỗi thuộc tính phải viết một dòng code.
Nếu object có nhiều thuộc tính thì code sẽ dài.
```

---

## 2.3. Dùng object destructuring

Có thể viết gọn hơn bằng destructuring:

```tsx
const myClass = {
    school: 'BBA',
    course: 'Full-stack QA',
};

const { school, course } = myClass;

console.log(school); // => 'BBA'
console.log(course); // => 'Full-stack QA'
```

Dòng quan trọng là:

```tsx
const { school, course } = myClass;
```

Ý nghĩa:

```
Lấy giá trị của thuộc tính school trong object myClass và gán vào biến school.
Lấy giá trị của thuộc tính course trong object myClass và gán vào biến course.
```

Nói cách khác:

```tsx
const { school, course } = myClass;
```

tương đương với:

```tsx
const school = myClass.school;
const course = myClass.course;
```

---

## 2.4. Lợi ích của object destructuring

Object destructuring giúp:

```
- Code ngắn gọn hơn
- Dễ đọc hơn
- Giảm lặp lại tên object
- Hữu ích khi object có nhiều thuộc tính
- Rất hay dùng trong Playwright fixture
```

Ví dụ trong Playwright:

```tsx
test('example', async ({ page, request }) => {
    // code test
});
```

Đoạn này cũng là destructuring.

Nó lấy `page` và `request` từ object fixture mà Playwright truyền vào test.

---

# 3. Fixture trong Playwright

## 3.1. Fixture là gì?

Fixture trong Playwright là cơ chế chuẩn bị sẵn những thứ test cần trước khi test chạy.

Theo Playwright, fixture dùng để thiết lập môi trường cho từng test, cung cấp cho test đúng những gì test cần và giúp các test được tách biệt với nhau. :contentReference[oaicite:0]{index=0}

Ví dụ:

```tsx
test('basic test', async ({ page }) => {
    await page.goto('<https://playwright.dev/>');
});
```

Trong đoạn trên:

```tsx
({ page })
```

là đang dùng fixture `page`.

Playwright sẽ tự tạo `page` cho test, sau đó truyền vào test để mình dùng.

---

## 3.2. Hiểu đơn giản fixture là gì?

Hiểu đơn giản:

```
Fixture = đồ dùng được chuẩn bị sẵn cho test.
```

Ví dụ đời thường:

```
Muốn làm bài kiểm tra:
- Cần bàn
- Cần ghế
- Cần giấy
- Cần bút

Trước khi học sinh làm bài, giáo viên chuẩn bị sẵn các thứ đó.
```

Trong Playwright:

```
Muốn test UI:
- Cần browser
- Cần context
- Cần page

Muốn test API:
- Cần request

Playwright chuẩn bị sẵn các thứ đó cho mình.
```

---

## 3.3. Fixture giải quyết bài toán gì?

Fixture giúp giải quyết các bài toán sau:

```
1. Tái sử dụng setup/teardown code
2. Chia sẻ object giữa các test
3. Tạo môi trường test độc lập
4. Mở rộng built-in fixtures như page, context, browser
5. Nhóm test theo ý nghĩa thay vì nhóm theo common setup
```

Ví dụ không dùng fixture, nhiều test có thể phải lặp lại setup:

```tsx
test('test 1', async ({ page }) => {
    const materialPage = new MaterialPage(page);
    await materialPage.goto();

    // test code
});

test('test 2', async ({ page }) => {
    const materialPage = new MaterialPage(page);
    await materialPage.goto();

    // test code
});
```

Bị lặp lại:

```tsx
const materialPage = new MaterialPage(page);
await materialPage.goto();
```

Dùng fixture, mình có thể chuẩn bị sẵn `materialPage` một lần, rồi test nào cần thì gọi ra dùng.

---

# 4. Built-in fixtures trong Playwright

Playwright có sẵn nhiều fixture. Các fixture hay dùng gồm `page`, `context`, `browser`, `browserName`, `request`. Theo tài liệu Playwright, `page` là page riêng cho từng test, `context` là browser context riêng cho từng test, `browser` được dùng chung để tối ưu tài nguyên, `browserName` là tên browser đang chạy, còn `request` là APIRequestContext độc lập cho test. :contentReference[oaicite:1]{index=1}

| Fixture | Type | Mô tả |
| --- | --- | --- |
| `page` | `Page` | Tạo một page riêng biệt cho test |
| `context` | `BrowserContext` | Tạo context riêng biệt cho test |
| `browser` | `Browser` | Browser được dùng chung giữa các test để tối ưu tài nguyên |
| `browserName` | `string` | Tên browser đang chạy: `chromium`, `firefox`, `webkit` |
| `request` | `APIRequestContext` | Dùng để gọi API trực tiếp trong test |

---

## 4.1. Fixture `page`

`page` dùng trong UI automation.

Ví dụ:

```tsx
test('Open material page', async ({ page }) => {
    await page.goto('<https://material.playwrightvn.com/>');
});
```

Ý nghĩa:

```
Playwright tự tạo page.
Mình dùng page đó để mở website, click, fill, verify UI.
```

---

## 4.2. Fixture `request`

`request` dùng trong API testing.

Ví dụ:

```tsx
test('Get users API', async ({ request }) => {
    const response = await request.get('<https://material.playwrightvn.com/api/user-management/v1/users.php>');

    expect(response.status()).toBe(401);
});
```

Ý nghĩa:

```
Playwright tự tạo request context.
Mình dùng request để gọi API trực tiếp, không cần mở browser.
```

---

# 5. Object destructuring trong fixture

## 5.1. Vì sao viết `async ({ page }) => {}`?

Ví dụ:

```tsx
test('basic test', async ({ page }) => {
    await page.goto('<https://material.playwrightvn.com/>');
});
```

Dòng này:

```tsx
async ({ page }) => {
```

đang dùng object destructuring.

Playwright truyền vào test một object chứa nhiều fixture, ví dụ hiểu đơn giản là:

```tsx
{
    page: pageObject,
    context: contextObject,
    browser: browserObject,
    request: requestObject,
    browserName: 'chromium'
}
```

Khi mình viết:

```tsx
({ page })
```

nghĩa là:

```
Tôi chỉ cần lấy fixture page từ object đó.
```

Khi mình viết:

```tsx
({ page, request })
```

nghĩa là:

```
Tôi cần lấy cả fixture page và request.
```

---

## 5.2. Ví dụ destructuring fixture

```tsx
test('UI and API test', async ({ page, request }) => {
    await page.goto('<https://material.playwrightvn.com/>');

    const response = await request.get('<https://material.playwrightvn.com/api/todo-app/v1/todos.php>');

    expect(response.status()).toBe(200);
});
```

Trong ví dụ này:

```
page    = fixture dùng cho UI
request = fixture dùng cho API
```

---

# 6. Custom fixture

## 6.1. Custom fixture là gì?

Custom fixture là fixture do mình tự định nghĩa thêm.

Playwright có sẵn `page`, `request`, `context`, nhưng trong project thực tế, mình có thể cần những fixture riêng.

Ví dụ:

```
materialPage
loginPage
todoApiPage
userApiPage
adminToken
```

Custom fixture giúp test dùng trực tiếp object đã được chuẩn bị sẵn.

Theo Playwright, để tạo fixture riêng, dùng `test.extend()` để tạo một object `test` mới có thêm fixture của mình. :contentReference[oaicite:2]{index=2}

---

## 6.2. Cú pháp custom fixture

Ví dụ từ bài học:

```tsx
import { test as base } from '@playwright/test';

const test = base.extend<{ page2: Page2 }>({
    page2: async ({}, use) => {
        const page2 = new Page2();

        page2.sayMyName();

        await use(page2);

        console.log('after page2');
    },
});

export { test };
```

Cấu trúc chính:

```tsx
const test = base.extend<{ fixtureName: FixtureType }>({
    fixtureName: async ({}, use) => {
        // Setup fixture

        await use(fixtureValue);

        // Teardown fixture
    },
});
```

---

# 7. Giải thích `test.extend()`

## 7.1. `test.extend()` là gì?

`test.extend()` dùng để mở rộng object `test` gốc của Playwright.

Thông thường mình import:

```tsx
import { test, expect } from '@playwright/test';
```

Khi muốn tạo fixture riêng, mình đổi thành:

```tsx
import { test as base } from '@playwright/test';
```

Ý nghĩa:

```
Lấy test gốc của Playwright và đặt tên tạm là base.
```

Sau đó tạo test mới:

```tsx
const test = base.extend<{ materialPage: MaterialPage }>({
    materialPage: async ({ page }, use) => {
        const materialPage = new MaterialPage(page);

        await use(materialPage);
    },
});
```

Từ đây, test mới có thêm fixture `materialPage`.

---

## 7.2. Vì sao cần export test?

Sau khi tạo custom fixture, mình cần export `test` mới:

```tsx
export { test };
```

Sau đó trong file test, thay vì import từ Playwright gốc:

```tsx
import { test, expect } from '@playwright/test';
```

mình import từ file fixture:

```tsx
import { test } from './fixtures';
import { expect } from '@playwright/test';
```

Vì fixture custom chỉ tồn tại trong `test` mới đã được extend.

---

# 8. Giải thích `use` trong fixture

## 8.1. `use` là gì?

`use` là hàm dùng để đưa giá trị fixture vào test.

Ví dụ:

```tsx
materialPage: async ({ page }, use) => {
    const materialPage = new MaterialPage(page);

    await use(materialPage);
}
```

Ý nghĩa:

```
Tạo object materialPage.
Đưa materialPage vào test bằng await use(materialPage).
Test bắt đầu chạy và có thể dùng materialPage.
```

Nếu không gọi:

```tsx
await use(materialPage);
```

thì test sẽ không nhận được fixture `materialPage`.

---

## 8.2. Code trước và sau `await use()`

Trong fixture:

```tsx
fixtureName: async ({}, use) => {
    // Code trước await use()
    // chạy trước test

    await use(value);

    // Code sau await use()
    // chạy sau test
}
```

Ý nghĩa:

```
Code trước await use()
= setup

await use(value)
= đưa fixture vào test và cho test chạy

Code sau await use()
= teardown / cleanup
```

Ví dụ:

```tsx
page2: async ({}, use) => {
    const page2 = new Page2();

    page2.sayMyName();

    await use(page2);

    console.log('after page2');
}
```

Luồng chạy:

```
1. Tạo object Page2
2. Gọi page2.sayMyName()
3. Đưa page2 vào test bằng await use(page2)
4. Test chạy
5. Test chạy xong thì console.log('after page2')
```

Theo Playwright, mỗi fixture có phase setup và teardown: phần trước `await use()` chạy trước test/hook cần fixture, phần sau `await use()` chạy khi fixture không còn được sử dụng nữa. :contentReference[oaicite:3]{index=3}

---

# 9. Bài thực hành fixture

## 9.1. Yêu cầu bài học

Bài thực hành trong slide:

```
Viết 1 fixture tự động tạo 1 POM và truy cập Material Page.
```

Nghĩa là:

```
1. Tạo class MaterialPage
2. Tạo custom fixture materialPage
3. Trong fixture, tự tạo object MaterialPage
4. Trong fixture, tự mở trang Material Page
5. Trong test, dùng trực tiếp materialPage
```

---

## 9.2. Ví dụ class MaterialPage

```tsx
import { Page } from '@playwright/test';

export class MaterialPage {
    page: Page;
    url: string;

    constructor(page: Page) {
        this.page = page;
        this.url = '<https://material.playwrightvn.com/>';
    }

    async goto() {
        await this.page.goto(this.url);
    }
}
```

---

## 9.3. Ví dụ custom fixture tạo MaterialPage

```tsx
import { test as base } from '@playwright/test';
import { MaterialPage } from './material-page';

type MyFixtures = {
    materialPage: MaterialPage;
};

export const test = base.extend<MyFixtures>({
    materialPage: async ({ page }, use) => {
        const materialPage = new MaterialPage(page);

        await materialPage.goto();

        await use(materialPage);
    },
});
```

Giải thích:

```tsx
materialPage: async ({ page }, use) => {
```

Fixture `materialPage` phụ thuộc vào built-in fixture `page`.

```tsx
const materialPage = new MaterialPage(page);
```

Tạo object POM.

```tsx
await materialPage.goto();
```

Tự động truy cập Material Page trước khi test chạy.

```tsx
await use(materialPage);
```

Đưa object `materialPage` vào test.

---

## 9.4. Ví dụ test dùng custom fixture

```tsx
import { expect } from '@playwright/test';
import { test } from './fixtures';

test('Open Material Page by fixture', async ({ materialPage }) => {
    await expect(materialPage.page).toHaveURL('<https://material.playwrightvn.com/>');
});
```

Trong test này, mình không cần viết:

```tsx
const materialPage = new MaterialPage(page);
await materialPage.goto();
```

Vì fixture đã làm sẵn.

Test chỉ cần gọi:

```tsx
async ({ materialPage }) => {
```

---

# 10. Fixture nâng cao

## 10.1. Các nội dung nâng cao về fixture

Slide có nhắc đến các phần nâng cao:

```
- Overriding fixtures
- Worker-scoped fixtures
- Automatic fixtures
- Fixture timeout
- Fixtures-options
- Execution order
```

---

## 10.2. Overriding fixtures

Overriding fixtures là ghi đè fixture có sẵn của Playwright.

Ví dụ ghi đè `page` để mỗi test tự động mở `baseURL`:

```tsx
import { test as base } from '@playwright/test';

export const test = base.extend({
    page: async ({ page, baseURL }, use) => {
        await page.goto(baseURL!);

        await use(page);
    },
});
```

Ý nghĩa:

```
Mỗi test dùng page sẽ tự động được mở sẵn baseURL.
```

---

## 10.3. Worker-scoped fixtures

Worker-scoped fixture là fixture dùng chung trong phạm vi một worker.

Khác với test-scoped fixture:

```
Test-scoped fixture:
- Tạo mới cho từng test
- Teardown sau từng test

Worker-scoped fixture:
- Tạo một lần cho worker
- Dùng chung cho nhiều test trong worker đó
- Teardown khi worker kết thúc
```

Theo Playwright, test-scoped fixtures được teardown sau mỗi test, còn worker-scoped fixtures chỉ teardown khi worker process chạy test kết thúc. :contentReference[oaicite:4]{index=4}

---

## 10.4. Automatic fixtures

Automatic fixture là fixture tự động chạy, kể cả test không gọi trực tiếp fixture đó.

Ví dụ:

```tsx
export const test = base.extend<{ forEachTest: void }>({
    forEachTest: [
        async ({ page }, use) => {
            await page.goto('<https://material.playwrightvn.com/>');

            await use();

            console.log('Test finished');
        },
        { auto: true },
    ],
});
```

Ý nghĩa:

```
Fixture này tự chạy trước mỗi test.
Test không cần viết ({ forEachTest }).
```

Theo Playwright, automatic fixtures được setup cho mỗi test hoặc mỗi worker dù test không khai báo trực tiếp fixture đó. :contentReference[oaicite:5]{index=5}

---

## 10.5. Execution order

Execution order là thứ tự chạy fixture.

Quy tắc dễ nhớ:

```
1. Fixture nào được test dùng thì fixture đó mới chạy.
2. Fixture phụ thuộc vào fixture khác thì fixture bị phụ thuộc chạy trước.
3. Code trước await use() chạy trước test.
4. Code sau await use() chạy sau test.
5. Test-scoped fixture dọn dẹp sau mỗi test.
6. Worker-scoped fixture dọn dẹp sau khi worker kết thúc.
```

Ví dụ:

```tsx
materialPage: async ({ page }, use) => {
    console.log('before materialPage');

    const materialPage = new MaterialPage(page);

    await use(materialPage);

    console.log('after materialPage');
}
```

Test:

```tsx
test('example', async ({ materialPage }) => {
    console.log('inside test');
});
```

Thứ tự log:

```
before materialPage
inside test
after materialPage
```

---

# 11. Ghi nhớ nhanh

```
Object destructuring = lấy nhanh thuộc tính từ object ra biến.

Ví dụ:
const { school, course } = myClass;

Tương đương:
const school = myClass.school;
const course = myClass.course;

Fixture = cơ chế chuẩn bị sẵn môi trường/object/data cho test.

Built-in fixtures hay dùng:
- page
- context
- browser
- browserName
- request

Custom fixture = fixture tự tạo bằng test.extend().

Trong fixture:
- Code trước await use() = setup
- await use(value) = đưa fixture vào test
- Code sau await use() = teardown

Fixture giúp:
- Giảm lặp code setup
- Tái sử dụng object
- Tạo môi trường test độc lập
- Code test gọn và rõ nghĩa hơn
```

# 12. Test Generator trong Playwright

## 12.1. Test Generator là gì?

Test Generator là chức năng của Playwright giúp sinh code automation dựa trên các thao tác thực tế của mình trên browser.

Hiểu đơn giản:

```
Mình thao tác bằng tay trên website → Playwright theo dõi thao tác → Playwright tự sinh code tương ứng.
```

Ví dụ: mình click nút Login → Playwright sinh code click; mình nhập username → Playwright sinh code fill; mình chọn checkbox → Playwright sinh code check.

Có thể nhớ:

```
Test Generator = thao tác tới đâu → sinh code tới đó.
```

---

## 12.2. Test Generator dùng để làm gì?

Test Generator giúp tạo code nhanh, hỗ trợ tìm locator, hỗ trợ người mới học Playwright, record một flow manual thành code, tạo skeleton ban đầu cho test case và generate một số assertion.

Ví dụ một flow:

```
Login → Search Product → Add to Cart → Checkout
```

Thay vì tự code toàn bộ từ đầu, mình có thể thao tác flow trên browser để Playwright sinh code trước, sau đó review và chỉnh sửa.

---

# 13. Cách bật Test Generator trong VS Code

## 13.1. Điều kiện cần

Để sử dụng Test Generator trong VS Code, cần cài extension:

```
Playwright Test for VSCode
```

Nếu trong VS Code đã nhìn thấy các chức năng như `Show browser`, `Pick locator`, `Record new`, `Record at cursor` trong khu vực Playwright thì extension đã hoạt động.

---

## 13.2. Mở khu vực Playwright trong VS Code

Thực hiện: mở project Playwright → chọn biểu tượng `Testing` ở thanh bên trái → tìm phần `PLAYWRIGHT`.

Trong khu vực này thường có các chức năng hỗ trợ như:

```
Show browser
Pick locator
Record new
Record at cursor
```

---

# 14. Record New

## 14.1. Record New là gì?

`Record new` dùng để tạo một test mới, mở browser, record thao tác của mình và tự sinh code Playwright.

Flow:

```
Record new → Browser mở → Thao tác manual → Playwright sinh code → Lưu vào file test.
```

---

## 14.2. Cách sử dụng Record New

Thực hiện theo thứ tự: mở `Testing` panel → tìm phần `PLAYWRIGHT` → chọn `Record new` → browser mở → truy cập website cần test → thao tác bằng tay → Playwright tự sinh code → dừng record khi hoàn thành.

Ví dụ mình thực hiện:

```
Vào Register Page → Fill Username → Fill Email → Click Register
```

Playwright có thể sinh code:

```tsx
await page.goto('<https://material.playwrightvn.com/>');

await page.getByRole('link', {
    name: 'Bài học 1: Register Page',
}).click();

await page.getByLabel('User Name:').fill('Yen');

await page.getByLabel('Email:').fill('yen@example.com');

await page.getByRole('button', {
    name: 'Register',
}).click();
```

---

## 14.3. Khi nào dùng Record New?

Nên dùng khi tạo test case mới từ đầu, chưa biết selector, muốn tạo skeleton test nhanh hoặc muốn xem Playwright đề xuất locator nào.

---

# 15. Record at Cursor

## 15.1. Record at Cursor là gì?

`Record at cursor` dùng để record thao tác và chèn code được sinh ra ngay tại vị trí con trỏ hiện tại trong file test.

Ví dụ file đang có:

```tsx
test('Register', async ({ page }) => {
    await page.goto('<https://material.playwrightvn.com/>');

    // con trỏ đang ở đây
});
```

Nếu đặt con trỏ ở vị trí trên rồi chọn `Record at cursor`, sau đó thao tác trên browser thì Playwright sẽ chèn code ngay tại đó.

---

## 15.2. Cách sử dụng Record at Cursor

Thực hiện: mở file `.spec.ts` → đặt con trỏ tại vị trí muốn thêm code → mở `Testing` panel → bật `Show browser` nếu cần → chọn `Record at cursor` → thao tác trên browser → code được sinh vào vị trí con trỏ → dừng record khi hoàn thành.

Ví dụ trước record:

```tsx
test('Register', async ({ page }) => {
    await page.goto('<https://material.playwrightvn.com/>');

});
```

Sau record:

```tsx
test('Register', async ({ page }) => {
    await page.goto('<https://material.playwrightvn.com/>');

    await page.getByLabel('User Name:').fill('Yen');
    await page.getByLabel('Email:').fill('yen@example.com');
});
```

---

# 16. Pick Locator

## 16.1. Pick Locator là gì?

`Pick Locator` giúp chọn một element trên browser và để Playwright đề xuất locator phù hợp, nhờ đó mình không phải tự inspect HTML và viết selector từ đầu.

Ví dụ muốn tìm locator của nút `Register`, mình có thể dùng Pick Locator thay vì tự mở DevTools.

---

## 16.2. Cách sử dụng Pick Locator

Thực hiện: mở `Testing` panel → bật `Show browser` → chọn `Pick locator` → di chuột qua element trên browser → Playwright highlight element → click element cần chọn → locator được hiển thị → copy locator vào code.

Ví dụ Playwright có thể đề xuất:

```tsx
page.getByRole('button', { name: 'Register' });
```

hoặc:

```tsx
page.getByLabel('Email:');
```

---

## 16.3. Khi nào dùng Pick Locator?

Dùng khi chưa biết locator của element, selector hiện tại không ổn định, muốn tìm nhanh locator hoặc muốn xem Playwright đề xuất selector nào.

---

# 17. Generate Assertion

## 17.1. Assertion trong Test Generator là gì?

Ngoài việc sinh code action, Test Generator còn có thể hỗ trợ tạo assertion để kiểm tra kết quả.

Ví dụ các loại kiểm tra thường gặp:

```
Verify element visible
Verify text
Verify value
```

---

## 17.2. Cách sử dụng Assertion

Trong lúc record, chọn loại assertion cần tạo → click element muốn verify → Playwright sinh code `expect(...)`.

Ví dụ verify text xuất hiện:

```tsx
await expect(
    page.getByText('Registration successful')
).toBeVisible();
```

Ví dụ verify giá trị input:

```tsx
await expect(
    page.getByLabel('User Name:')
).toHaveValue('Yen');
```

---

## 17.3. Action và Assertion khác nhau thế nào?

```
Action = thực hiện thao tác.
Assertion = kiểm tra kết quả.
```

Ví dụ:

```tsx
await page.getByRole('button', { name: 'Login' }).click();

await expect(page.getByText('Welcome')).toBeVisible();
```

Dòng đầu là action, dòng sau là assertion.

---

# 18. Có nên dùng nguyên code Test Generator sinh ra không?

Không nên coi code từ Test Generator là code hoàn chỉnh cuối cùng. Sau khi record nên review locator, xóa code thừa, sửa test data, thêm assertion, refactor code và đưa action dùng nhiều lần vào POM nếu cần.

Flow nên dùng:

```
Record → Sinh code → Review locator → Xóa code thừa → Thêm assertion → Refactor → Đưa vào POM nếu cần.
```

Ví dụ Generator sinh:

```tsx
await page.getByRole('button', { name: 'Register' }).click();
```

Nếu thao tác này dùng nhiều lần, có thể đưa vào POM:

```tsx
async register() {
    await this.page.getByRole('button', {
        name: 'Register',
    }).click();
}
```

Test chỉ cần:

```tsx
await registerPage.register();
```

Ghi nhớ:

```
Test Generator = hỗ trợ sinh code ban đầu.
POM = tổ chức và tái sử dụng code sau đó.
```

---

# 19. Video Recording trong Playwright

## 19.1. Video Recording là gì?

Video Recording là chức năng quay lại quá trình browser chạy automation test.

Flow:

```
Test bắt đầu → Browser chạy → Test click/fill/navigation → Playwright quay video → Test kết thúc → Sinh file video.
```

Video giúp mình xem lại test đã mở trang nào, click ở đâu, màn hình hiển thị gì và test fail tại thời điểm nào.

---

## 19.2. Video Recording dùng để làm gì?

Video Recording chủ yếu dùng để debug test fail và tạo evidence nhanh chóng.

Ví dụ automation báo:

```
Timeout khi click Submit
```

Nhìn log có thể chưa rõ nguyên nhân, nhưng xem video có thể phát hiện popup đang che button, trang chưa load, test vào nhầm màn hình hoặc login thất bại.

---

# 20. Cách bật Video Recording

Video Recording được cấu hình trong file:

```
playwright.config.ts
```

Trong thuộc tính:

```tsx
use: {
    video: ...
}
```

Ví dụ bật quay video cho tất cả test:

```tsx
import { defineConfig } from '@playwright/test';

export default defineConfig({
    use: {
        video: 'on',
    },
});
```

Sau đó chạy test bình thường:

```bash
npx playwright test
```

Không cần thêm `--headed` để video hoạt động.

---

# 21. Các mode của Video Recording

Các mode thường dùng:

```
'off' = không quay video.
'on' = quay và giữ video của tất cả test.
'retain-on-failure' = record test nhưng chỉ giữ video khi test fail.
'on-first-retry' = quay video ở lần retry đầu tiên.
```

---

# 22. Mode `off`

## 22.1. Cách cấu hình

```tsx
use: {
    video: 'off',
}
```

Ý nghĩa: không quay video.

---

## 22.2. Khi nào dùng?

Dùng khi chạy local thường xuyên, không cần evidence, không cần debug bằng video hoặc muốn hạn chế file artifact sinh ra.

---

# 23. Mode `on`

## 23.1. Cách bật

```tsx
use: {
    video: 'on',
}
```

Ý nghĩa: record và giữ video của tất cả test.

Ví dụ:

```
Test 1 PASS → có video.
Test 2 PASS → có video.
Test 3 FAIL → có video.
```

---

## 23.2. Khi nào dùng?

Dùng khi đang học Playwright, cần demo automation, cần evidence cho mọi test hoặc muốn quan sát đầy đủ quá trình test chạy.

Nhược điểm là sẽ tạo nhiều video và tốn dung lượng.

---

# 24. Mode `retain-on-failure`

## 24.1. Cách bật

```tsx
export default defineConfig({
    use: {
        video: 'retain-on-failure',
    },
});
```

Ý nghĩa: Playwright record test nhưng chỉ giữ lại video nếu test fail.

Ví dụ:

```
Test A PASS → video không được giữ.
Test B FAIL → video được giữ lại.
```

---

## 24.2. Khi nào dùng?

Đây là mode rất phù hợp trong project thực tế vì mình chủ yếu cần video khi test fail. Nó phù hợp với regression test, CI/CD và test suite có nhiều test case.

---

# 25. Mode `on-first-retry`

## 25.1. Cách bật

Mode này thường dùng cùng cấu hình retry:

```tsx
export default defineConfig({
    retries: 1,

    use: {
        video: 'on-first-retry',
    },
});
```

Flow:

```
Lần chạy đầu → Test FAIL → Playwright retry → Video được record ở lần retry đầu tiên.
```

Nếu test pass ngay lần đầu thì không có retry nên không cần video retry.

---

## 25.2. Khi nào dùng?

Phù hợp với project có retry và cần điều tra flaky test nhưng không muốn record video của toàn bộ lần chạy.

---

# 26. Một số mode video khác

Ngoài các mode cơ bản, Playwright còn có các lựa chọn khác như:

```
on-all-retries
retain-on-first-failure
retain-on-failure-and-retries
```

Ví dụ:

```tsx
use: {
    video: 'on-all-retries',
}
```

Ý nghĩa:

```
Record tất cả các lần retry.
```

---

# 27. Cấu hình kích thước video

Ngoài việc truyền chuỗi, có thể cấu hình video bằng object:

```tsx
use: {
    video: {
        mode: 'on',
        size: {
            width: 1280,
            height: 720,
        },
    },
}
```

Trong đó `mode` quy định khi nào record và `size` quy định kích thước video.

---

# 28. Chạy test sau khi bật video

Sau khi sửa `playwright.config.ts`, chạy toàn bộ test:

```bash
npx playwright test
```

Chạy một file cụ thể:

```bash
npx playwright test tests/example.spec.ts
```

Chạy một test cụ thể:

```bash
npx playwright test tests/example.spec.ts -g "Login successfully"
```

Video recording vẫn có thể hoạt động khi browser chạy headless.

---

# 29. Video được lưu ở đâu?

Artifact của test thường nằm trong thư mục:

```
test-results/
```

Có thể kiểm tra bằng:

```bash
find test-results -type f
```

Trên Mac có thể mở folder bằng:

```bash
open test-results
```

Video thường có định dạng:

```
.webm
```

---

# 30. Cách xem video

Có thể mở folder:

```bash
open test-results
```

sau đó mở file `.webm`, hoặc mở trực tiếp:

```bash
open path/to/video.webm
```

Nếu dùng HTML Report, video artifact cũng có thể được hiển thị kèm kết quả test.

---

# 31. Cấu hình thực tế nên dùng

Một cấu hình hữu ích khi debug automation:

```tsx
import { defineConfig } from '@playwright/test';

export default defineConfig({
    retries: 1,

    use: {
        video: 'retain-on-failure',
        screenshot: 'only-on-failure',
        trace: 'on-first-retry',
    },
});
```

Ý nghĩa: `video: 'retain-on-failure'` giữ video nếu test fail; `screenshot: 'only-on-failure'` chụp ảnh khi fail; `trace: 'on-first-retry'` tạo trace ở lần retry đầu tiên.

Cấu hình này giúp có đủ evidence để debug nhưng không tạo artifact cho tất cả các test pass.

---

# 32. Video Recording trong thực tế

Video đặc biệt hữu ích khi test chạy ở CI/CD, remote server, nightly regression hoặc headless mode vì tester không trực tiếp nhìn browser lúc test chạy.

Khi test fail có thể kết hợp:

```
Video + Screenshot + Trace + Log + HTML Report
```

để điều tra nguyên nhân.

---

## 32.1. Video không thay thế Assertion

Video chỉ ghi lại quá trình test, không quyết định test pass hay fail.

Ví dụ:

```tsx
await page.getByRole('button', { name: 'Login' }).click();

await expect(page.getByText('Welcome')).toBeVisible();
```

Trong đó `expect(...)` mới là assertion quyết định kết quả kiểm tra; video chỉ giúp xem lại quá trình.

Ghi nhớ:

```
Assertion = kiểm tra đúng/sai.
Video = evidence + hỗ trợ debug.
```

---

# 33. So sánh Test Generator và Video Recording

| Nội dung | Test Generator | Video Recording |
| --- | --- | --- |
| Mục đích | Sinh code | Quay quá trình test |
| Thời điểm dùng | Khi viết test | Khi chạy test |
| Cách bật | Testing panel / VS Code | `playwright.config.ts` |
| Output | Code Playwright | File video |
| Record thao tác manual | Có | Không |
| Hỗ trợ locator | Có | Không |
| Hỗ trợ debug | Một phần | Có |
| Tạo evidence | Không phải mục đích chính | Có |

Cách nhớ:

```
Test Generator = record thao tác để tạo CODE.
Video Recording = record quá trình test chạy để tạo VIDEO.
```

---

# 34. Quy trình áp dụng thực tế

```
Dùng Test Generator record flow → Playwright sinh code → Review locator → Xóa code thừa → Thêm assertion → Refactor → Đưa action vào POM nếu cần → Chạy automation → Nếu test fail thì xem Video + Screenshot + Trace + Log để debug.
```

---

# 35. Ghi nhớ nhanh

## Test Generator

`Record new` = tạo test mới và bắt đầu record; `Record at cursor` = sinh code tại vị trí con trỏ; `Pick locator` = tìm locator; `Assertion` = sinh code kiểm tra.

Dùng Test Generator khi đang **viết test**, cần code nhanh, cần hỗ trợ locator hoặc cần tạo skeleton cho một flow.

## Video Recording

Bật trong `playwright.config.ts`. `video: 'off'` = không quay; `video: 'on'` = quay tất cả; `video: 'retain-on-failure'` = chỉ giữ video khi test fail; `video: 'on-first-retry'` = quay ở lần retry đầu tiên.

Dùng Video Recording khi đang **chạy test, debug hoặc cần evidence**.

---

# 36. Tổng kết

Test Generator và Video Recording đều là công cụ hỗ trợ automation nhưng phục vụ hai giai đoạn khác nhau.

```
Test Generator → hỗ trợ VIẾT TEST.
Video Recording → hỗ trợ CHẠY TEST, DEBUG và TẠO EVIDENCE.
```

Cách nhớ đơn giản:

```
Test Generator: "Tôi thao tác → Playwright viết code."

Video Recording: "Playwright chạy test → Playwright quay video."
```

# 37. Object Destructuring nâng cao

Object destructuring nâng cao gồm các dạng thường gặp: lấy nhiều property cùng lúc, đặt giá trị mặc định, đổi tên biến và destructuring object lồng nhau.

## 37.1. Multiple Property

Dùng khi muốn lấy nhiều thuộc tính từ cùng một object.

```tsx
const { prop1, prop2, prop3 } = object;
```

Ví dụ:

```tsx
const student = { name: 'Yen', age: 30, address: 'Ha Noi' };
const { name, age, address } = student;
```

Tương đương với `const name = student.name; const age = student.age; const address = student.address;`.

---

# 38. Default Value

Dùng khi muốn đặt giá trị mặc định cho property nếu property đó không tồn tại hoặc có giá trị `undefined`.

```tsx
const { prop = 'Default' } = object;
```

Ví dụ:

```tsx
const user = { name: 'Yen' };
const { role = 'user' } = user;
console.log(role); // user
```

Nếu property đã có giá trị thì dùng giá trị thật: `const user = { role: 'admin' }; const { role = 'user' } = user; // admin`.

Lưu ý: default value chỉ áp dụng với `undefined`, không tự thay thế `null`.

---

# 39. Alias - Đổi tên biến

Alias dùng khi muốn lấy một property nhưng lưu vào biến có tên khác.

```tsx
const { prop: newName } = object;
```

Ví dụ:

```tsx
const user = { name: 'Yen' };
const { name: userName } = user;
console.log(userName); // Yen
```

Trong `const { name: userName } = user;`, `name` là property gốc còn `userName` là tên biến mới.

Alias hữu ích khi nhiều object có property cùng tên:

```tsx
const { name: adminName } = admin;
const { name: customerName } = customer;
```

---

# 40. Alias kết hợp Default Value

Có thể vừa đổi tên biến vừa đặt giá trị mặc định.

```tsx
const { prop: newName = 'Default' } = object;
```

Ví dụ:

```tsx
const user = { name: 'Yen' };
const { role: userRole = 'user' } = user;
console.log(userRole); // user
```

Ý nghĩa: lấy property `role`, đổi tên biến thành `userRole`, nếu `role` không tồn tại thì dùng giá trị `'user'`.

---

# 41. Deep Property - Object lồng nhau

Deep Property dùng khi muốn destructuring property nằm sâu bên trong một object khác.

```tsx
const { prop: { deepProp } } = object;
```

Ví dụ:

```tsx
const user = { name: 'Yen', address: { city: 'Ha Noi', country: 'Vietnam' } };
const { address: { city, country } } = user;
console.log(city);    // Ha Noi
console.log(country); // Vietnam
```

`const { address: { city } } = user;` tương đương với `const city = user.address.city;`.

---

# 42. Deep Property nhiều tầng

Object có thể lồng nhiều tầng và destructuring trực tiếp đến property cần lấy.

```tsx
const response = { success: true, data: { user: { id: 1, name: 'Yen', role: 'admin' } } };
const { data: { user: { name, role } } } = response;
```

Luồng lấy dữ liệu: `response → data → user → name/role`.

---

# 43. Deep Property trong API Testing

Response API thường có nhiều tầng nên destructuring giúp lấy dữ liệu ngắn gọn hơn.

Ví dụ response:

```json
{
  "success": true,
  "data": {
    "token": "abc123",
    "user": {
      "name": "Admin",
      "role": "admin"
    }
  }
}
```

Thay vì:

```tsx
const token = responseBody.data.token;
const name = responseBody.data.user.name;
const role = responseBody.data.user.role;
```

Có thể viết:

```tsx
const { data: { token, user: { name, role } } } = responseBody;
```

---

# 44. Object Destructuring trong Playwright Fixture

Playwright sử dụng object destructuring rất nhiều.

```tsx
test('UI test', async ({ page }) => {});
test('API test', async ({ request }) => {});
test('UI + API', async ({ page, request }) => {});
```

Trong đó `{ page }`, `{ request }`, `{ page, request }` đều là object destructuring để lấy fixture cần dùng.

Custom fixture cũng tương tự:

```tsx
materialPage: async ({ page }, use) => {}
```

`{ page }` là destructuring để lấy built-in fixture `page`.

---

# 45. Tổng hợp các dạng Object Destructuring

| Loại | Cú pháp | Ý nghĩa |
| --- | --- | --- |
| Basic | `const { name } = obj` | Lấy một property |
| Multiple | `const { name, age } = obj` | Lấy nhiều property |
| Default | `const { role = 'user' } = obj` | Đặt giá trị mặc định |
| Alias | `const { name: userName } = obj` | Đổi tên biến |
| Alias + Default | `const { role: userRole = 'user' } = obj` | Đổi tên + default |
| Deep Property | `const { address: { city } } = obj` | Lấy property trong object con |

---

# 46. Ví dụ tổng hợp

```tsx
const user = {
    name: 'Yen',
    email: 'yen@example.com',
    address: {
        city: 'Ha Noi',
        country: 'Vietnam',
    },
};

const {
    name: userName,
    role = 'user',
    address: { city, country },
} = user;
```

Kết quả: `userName = 'Yen'`, `role = 'user'`, `city = 'Ha Noi'`, `country = 'Vietnam'`.

---

# 47. Ghi nhớ nhanh

`const { a, b } = object;` = lấy nhiều property; `const { a = 'default' } = object;` = đặt giá trị mặc định; `const { a: newName } = object;` = đổi tên biến; `const { a: { b } } = object;` = lấy property nằm sâu bên trong object; `const { a: newName = 'default' } = object;` = vừa đổi tên vừa đặt default.

---

# 48. Liên hệ với Playwright

Trong Playwright, `async ({ page }) => {}`, `async ({ request }) => {}` và `async ({ page, request }) => {}` đều đang sử dụng Object Destructuring để lấy fixture từ object mà Playwright truyền vào test.

Cách nhớ ngắn nhất: `{ a, b }` = lấy nhiều; `{ a = value }` = default; `{ a: newName }` = đổi tên; `{ a: { b } }` = lấy sâu.