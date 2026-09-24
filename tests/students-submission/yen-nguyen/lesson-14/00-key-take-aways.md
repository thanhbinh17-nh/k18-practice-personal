## Tổng quan

Lesson 14 gồm các nhóm kiến thức chính:

```
Global Setup & Teardown
Drag and Drop
Test Emulation
Trace
Test Report
Video Recording
Visual Comparison
```

Nếu ghép các concept lại, có thể hình dung một automation test run như sau:

```
Global Setup
     ↓
Chuẩn bị Browser Environment
     ↓
Emulation
     ↓
Run Test
     ↓
User Actions
     ↓
Assertions
     ↓
Visual Comparison
     ↓
Screenshot / Video / Trace
     ↓
Test Report
     ↓
Global Teardown
```

---

# 1. Global Setup & Teardown

## 1.1 Khái niệm

Theo slide:

```
Fixture
→ dùng khi logic cần chạy riêng từng test

Global Setup & Teardown
→ dùng khi logic chỉ cần chạy một lần duy nhất
```

Cách hiểu đơn giản:

```
Fixture
= chuẩn bị cho từng test

Global Setup
= chuẩn bị cho toàn bộ test run

Global Teardown
= cleanup sau toàn bộ test run
```

---

# 2. Global Setup

Theo slide:

> `GlobalSetup`: chạy trước khi tất cả các test chạy, chỉ chạy MỘT LẦN DUY NHẤT.
> 

Flow:

```
Global Setup
     ↓
Test 1
Test 2
Test 3
...
Test N
```

Ví dụ những việc có thể đặt trong Global Setup:

```
Seed database
Tạo dữ liệu dùng chung
Chuẩn bị authentication state
Kiểm tra environment
Tạo global resource
Khởi tạo test environment
```

Ví dụ concept:

```
Global Setup
→ Login
→ Save authentication state
→ Prepare common data

Tests
→ sử dụng dữ liệu đã chuẩn bị
```

---

# 3. Global Teardown

Theo slide:

> `GlobalTeardown`: chạy sau khi tất cả các test chạy, chỉ chạy MỘT LẦN DUY NHẤT.
> 

Flow:

```
Global Setup
     ↓
Tests
     ↓
Global Teardown
```

Ví dụ:

```
Global Setup
→ Create Test DB

Tests
→ sử dụng DB

Global Teardown
→ Delete Test DB
```

Một số việc có thể đặt trong Global Teardown:

```
Xóa test data
Xóa temporary files
Xóa database test
Cleanup global resources
Revoke token
Cleanup environment
```

---

# 4. Fixture và Global Setup khác nhau như thế nào?

Đây là phần cần liên kết với Lesson 13.

Ví dụ fixture Lesson 13:

```tsx
materialPage: async ({ page }, use) => {
    const materialPage = new MaterialBasePage(page);

    await materialPage.openMaterialPage();

    await use(materialPage);

    console.log('End of test');
}
```

Nếu:

```tsx
test('Test 1', async ({ materialPage }) => {
});

test('Test 2', async ({ materialPage }) => {
});
```

thì test-scoped fixture được chuẩn bị riêng cho từng test sử dụng nó.

Flow:

```
Fixture Setup
    ↓
Test 1
    ↓
Fixture Teardown

Fixture Setup
    ↓
Test 2
    ↓
Fixture Teardown
```

Trong khi Global Setup:

```
Global Setup
     ↓
Test 1
Test 2
Test 3
...
     ↓
Global Teardown
```

Cách nhớ:

```
Fixture
→ Test cần chuẩn bị gì?

Global Setup
→ Cả test run cần chuẩn bị gì?

Global Teardown
→ Sau cả test run cần cleanup gì?
```

---

# 5. Lưu ý về Fixture Scope

> Phần này là kiến thức bổ sung ngoài mức slide cơ bản.
> 

Không nên hiểu tuyệt đối:

```
"Mọi Fixture đều chạy lại cho mỗi test"
```

Playwright có nhiều fixture scope.

## Test-scoped Fixture

Lifecycle gắn với từng test:

```
Setup
→ Test
→ Teardown
```

## Worker-scoped Fixture

Lifecycle gắn với worker:

```
Worker Setup
→ nhiều test trong worker
→ Worker Teardown
```

Vì vậy cách hiểu chính xác hơn:

```
Test-scoped Fixture
→ theo test

Worker-scoped Fixture
→ theo worker

Global Setup
→ theo toàn test run
```

---

# 6. Khi nào dùng Fixture? Khi nào dùng Global Setup?

## Fixture phù hợp khi

Logic hoặc data gắn với từng test.

Ví dụ:

```
Tạo Page Object
Login riêng
Tạo test user riêng
Tạo API client
Chuẩn bị data độc lập
Cleanup data của từng test
```

## Global Setup phù hợp khi

Logic chỉ cần chuẩn bị một lần cho toàn test run.

Ví dụ:

```
Seed database
Generate authentication state
Prepare global resource
Environment validation
```

Cách chọn:

```
Có cần isolation riêng cho từng test?
          ↓
        YES
          ↓
       Fixture

Chỉ cần chuẩn bị chung một lần?
          ↓
        YES
          ↓
    Global Setup
```

---

# 7. Project Dependencies

> Phần này là kiến thức bổ sung để hiểu cách tổ chức Global Setup hiện đại trong Playwright.
> 

Có thể tạo một setup project:

```tsx
import { defineConfig } from '@playwright/test';

export default defineConfig({
    projects: [
        {
            name: 'setup',
            testMatch: /global\.setup\.ts/,
        },

        {
            name: 'chromium',
            dependencies: ['setup'],
        },
    ],
});
```

Flow:

```
setup project
     ↓
setup PASS
     ↓
chromium project
     ↓
tests
```

Setup file:

```tsx
import { test as setup } from '@playwright/test';

setup('Prepare environment', async () => {
    console.log('Preparing environment...');
});
```

Lợi ích:

```
Setup có thể xuất hiện trong Report
Có assertion
Có fixture
Có trace
Có screenshot
Có retry
```

---

# 8. Drag and Drop

Theo slide có hai cách:

```
dragTo
Drag manually
```

Drag & Drop có nghĩa:

```
Chọn element
→ giữ
→ kéo
→ thả sang vị trí khác
```

Ví dụ:

```
TODO Task
    ↓
drag
    ↓
DONE Column
```

---

# 9. `dragTo()`

Đây là cách mức cao và nên thử trước.

Ví dụ theo slide:

```tsx
await page
    .locator('#item-to-be-dragged')
    .dragTo(
        page.locator('#item-to-drop-at')
    );
```

Có thể viết:

```tsx
const source = page.locator('#item-to-be-dragged');
const target = page.locator('#item-to-drop-at');

await source.dragTo(target);
```

Flow:

```
Source
  ↓
dragTo()
  ↓
Target
```

---

# 10. Drag manually

Theo slide:

```tsx
await page
    .locator('#item-to-be-dragged')
    .hover();

await page.mouse.down();

await page
    .locator('#item-to-drop-at')
    .hover();

await page.mouse.up();
```

Flow:

```
hover source
     ↓
mouse.down()
     ↓
giữ chuột
     ↓
hover / move tới target
     ↓
mouse.up()
```

---

# 11. Khi nào cần Manual Drag?

> Kiến thức bổ sung.
> 

Một số UI phức tạp:

```
Kanban Board
Slider
Timeline
Map
Canvas
Sortable List
Resizable Component
Custom JavaScript Drag & Drop
```

Tư duy:

```
Thử dragTo()
      ↓
Không hoạt động đúng?
      ↓
Manual Drag
      ↓
hover()
mouse.down()
move / hover()
mouse.up()
```

---

# 12. Test Emulation

Theo slide, Test Emulation gồm:

```
Devices
Viewport
Locale & timezone
Color scheme
Geolocation
Permission
```

Emulation có thể hiểu là:

> Giả lập môi trường của người dùng mà không cần sử dụng chính thiết bị hoặc môi trường vật lý đó.
> 

Ví dụ:

```
Đang chạy test trên laptop
→ mô phỏng mobile device

Đang ở Việt Nam
→ browser chạy timezone Japan

Máy đang Light Mode
→ test Dark Mode

Không ở Madrid
→ browser dùng Europe/Madrid timezone
```

---

# 13. Device Emulation

Playwright có thể mô phỏng device profile.

Ví dụ:

```tsx
import {
    defineConfig,
    devices
} from '@playwright/test';

export default defineConfig({
    projects: [
        {
            name: 'Mobile Chrome',

            use: {
                ...devices['Pixel 7'],
            },
        },
    ],
});
```

Device profile có thể bao gồm:

```
Viewport
Screen Size
User Agent
Touch
Mobile behavior
Device scale factor
```

Do đó:

```tsx
...devices['Pixel 7']
```

không chỉ có nghĩa là resize browser.

---

# 14. Viewport

Viewport là vùng website đang hiển thị bên trong browser.

Ví dụ:

```tsx
use: {
    viewport: {
        width: 1280,
        height: 720
    }
}
```

Hoặc:

```tsx
await page.setViewportSize({
    width: 390,
    height: 844
});
```

Viewport quan trọng khi test:

```
Responsive UI
Desktop
Tablet
Mobile
Breakpoint
Menu responsive
Element visibility
Layout
```

Ví dụ:

```
Desktop
→ Navigation Menu

Mobile
→ Hamburger Menu
```

---

# 15. Locale

Locale dùng để giả lập ngôn ngữ/khu vực của browser.

Ví dụ:

```tsx
test.use({
    locale: 'ja-JP',
});
```

Locale có thể ảnh hưởng:

```
Language
Date Format
Number Format
Currency Format
Intl API
Formatting
```

Ví dụ:

```
en-US
→ 9/22/2026

ja-JP
→ 2026/9/22
```

---

# 16. Timezone

Ví dụ:

```tsx
test.use({
    timezoneId: 'Asia/Tokyo',
});
```

Timezone rất quan trọng với:

```
Booking
Calendar
Expiration
Promotion
Batch
Scheduling
Payment
Deadline
Date Boundary
```

Ví dụ cùng một thời điểm:

```
UTC
→ 23:30

Japan
→ 08:30 ngày hôm sau

Vietnam
→ 06:30 ngày hôm sau
```

---

# 17. Color Scheme

Có thể giả lập:

```
Light Mode
Dark Mode
```

Ví dụ:

```tsx
test.use({
    colorScheme: 'dark',
});
```

Hoặc:

```tsx
await page.emulateMedia({
    colorScheme: 'dark'
});
```

Ứng dụng:

```
Dark Theme
Background
Text
Button
Icon
Contrast
CSS prefers-color-scheme
```

---

# 18. Geolocation

Geolocation dùng để giả lập GPS.

Ví dụ:

```tsx
test.use({
    geolocation: {
        longitude: 139.6917,
        latitude: 35.6895,
    },

    permissions: [
        'geolocation'
    ],
});
```

Trong đó:

```
latitude
→ vĩ độ

longitude
→ kinh độ
```

Ứng dụng:

```
Store Near Me
Map
Delivery
Weather
Taxi
Location-based Service
```

---

# 19. Geolocation và Permission khác nhau

```tsx
geolocation: {
    latitude: 35.6895,
    longitude: 139.6917
}
```

trả lời:

```
Browser đang ở đâu?
```

Trong khi:

```tsx
permissions: ['geolocation']
```

trả lời:

```
Website có quyền đọc location không?
```

Có thể hiểu:

```
Geolocation
→ dữ liệu location

Permission
→ quyền truy cập location
```

---

# 20. Permission

Theo slide có phần Permission.

Browser có thể yêu cầu quyền với:

```
Geolocation
Camera
Microphone
Notifications
```

Ví dụ:

```tsx
test.use({
    permissions: ['geolocation'],
});
```

Hoặc:

```tsx
await context.grantPermissions([
    'geolocation'
]);
```

---

# 21. Permission Camera

Trong slide bổ sung có:

```tsx
test.use({
    permissions: ['camera']
});
```

Ý nghĩa:

```
Website được cấp quyền sử dụng Camera
```

Cần phân biệt:

```
Camera Permission
≠
Camera vật lý thật
```

Nó chỉ biểu thị browser cấp quyền truy cập camera cho website.

---

# 22. Emulation bằng `test.use()`

Trong slide bổ sung có ví dụ:

```tsx
test.use({
    locale: "es_ES",
    timezoneId: "Europe/Madrid",
    permissions: ["camera"]
});
```

Ý tưởng của slide:

```
locale
→ mô phỏng locale

timezoneId
→ mô phỏng timezone

permissions
→ mô phỏng/cấp browser permission
```

> Lưu ý bổ sung kỹ thuật: trong thực tế locale thường được viết theo dạng BCP 47 như `es-ES`.
> 

Ví dụ:

```tsx
import {
    test,
    expect
} from '@playwright/test';

test.use({
    locale: 'es-ES',
    timezoneId: 'Europe/Madrid',
    permissions: ['camera']
});
```

Test:

```tsx
test(
    'my test with emulation',
    async ({ page }) => {

        await page.goto(
            '<https://material.playwrightvn.com/017-detect-user-agent.html>'
        );
    }
);
```

Có thể nhớ:

```
test.use()
=
"Các test này hãy chạy trong environment tôi cấu hình"
```

---

# 23. Kết hợp nhiều Emulation Option

Ví dụ:

```tsx
test.use({
    locale: 'ja-JP',

    timezoneId: 'Asia/Tokyo',

    colorScheme: 'dark',

    geolocation: {
        latitude: 35.6762,
        longitude: 139.6503
    },

    permissions: [
        'geolocation'
    ],

    viewport: {
        width: 390,
        height: 844
    }
});
```

Có thể đọc:

```
Locale
→ Japanese

Timezone
→ Tokyo

Theme
→ Dark

Location
→ tọa độ đã cấu hình

Permission
→ Website được đọc geolocation

Viewport
→ 390 x 844
```

---

# 24. Có thể cấu hình Emulation ở đâu?

Có ba cấp thường gặp:

```
playwright.config.ts
test.use()
browser.newContext()
```

## Config chung

```tsx
export default defineConfig({
    use: {
        locale: 'ja-JP',
        timezoneId: 'Asia/Tokyo'
    }
});
```

## Test/File scope

```tsx
test.use({
    locale: 'es-ES',
    timezoneId: 'Europe/Madrid'
});
```

## Browser Context

```tsx
const context = await browser.newContext({
    locale: 'ja-JP',
    timezoneId: 'Asia/Tokyo'
});
```

Cách nhớ:

```
playwright.config.ts
→ default chung

test.use()
→ override cho test/group

browser.newContext()
→ tự quản lý context
```

---

# 25. `waitForTimeout(60_000)`

Trong slide bổ sung có:

```tsx
await page.waitForTimeout(60_000);
```

Trong đó:

```
60_000 ms
=
60 giây
```

Nó có nghĩa:

> Dừng test cố định trong 60 giây.
> 

Ví dụ:

```tsx
await page.waitForTimeout(5000);
```

nghĩa là:

```
Chờ 5 giây
```

---

# 26. Khi nào `waitForTimeout()` phù hợp?

Phù hợp hơn khi:

```
Demo
Debug
Học automation
Muốn giữ browser mở để quan sát
```

Không nên lạm dụng trong automation thực tế.

Không nên:

```tsx
await page.waitForTimeout(5000);

await page
    .getByRole('button', {
        name: 'Submit'
    })
    .click();
```

Vì:

```
Button xuất hiện sau 1 giây
→ vẫn đợi 5 giây

Button xuất hiện sau 6 giây
→ vẫn có thể fail
```

Tốt hơn:

```tsx
await page
    .getByRole('button', {
        name: 'Submit'
    })
    .click();
```

Playwright tự auto-wait.

Có thể nhớ:

```
waitForTimeout()
→ chờ thời gian cố định

Auto-wait
→ chờ condition thực tế
```

---

# 27. Further Reading - Emulation

Các đường dẫn được slide đề cập:

```
Playwright Emulation:
<https://playwright.dev/docs/emulation>

Browser Context Permissions:
<https://playwright.dev/docs/api/class-browsercontext#browser-context-grant-permissions>
```

---

# 28. Trace

Slide có phần `Trace`.

Trace có thể hiểu:

> Ghi lại thông tin kỹ thuật của quá trình test để hỗ trợ debug.
> 

Trace có thể chứa:

```
Actions
Locator
DOM Snapshot
Screenshot
Source Code
Network
Console
Errors
Logs
Timing
Metadata
Attachments
```

---

# 29. Video và Trace khác nhau

Video:

```
Người dùng nhìn thấy gì?
```

Trace:

```
Automation thực sự đang làm gì?
```

Ví dụ test fail:

```tsx
await page
    .getByRole('button', {
        name: 'Register'
    })
    .click();
```

Video có thể cho thấy:

```
Page vẫn đang loading
```

Trace có thể giúp xem thêm:

```
Locator match element nào?
Element có visible?
Action chờ bao lâu?
DOM lúc đó?
Network request?
Console error?
```

---

# 30. Bật Trace

Ví dụ:

```tsx
import { defineConfig } from '@playwright/test';

export default defineConfig({
    use: {
        trace: 'on-first-retry',
    },
});
```

Các mode thường gặp:

```
off
on
retain-on-failure
on-first-retry
on-all-retries
```

---

## `off`

```tsx
trace: 'off'
```

Không record trace.

## `on`

```tsx
trace: 'on'
```

Record mọi test.

## `retain-on-failure`

```tsx
trace: 'retain-on-failure'
```

Giữ trace khi test fail.

## `on-first-retry`

```tsx
trace: 'on-first-retry'
```

Flow:

```
Run 1
→ Fail

Retry 1
→ Trace ON
```

---

# 31. Trace Viewer

Có thể mở trace:

```bash
npx playwright show-trace path/to/trace.zip
```

Hoặc chạy test với:

```bash
npx playwright test --trace on
```

Trace Viewer có thể hỗ trợ xem:

```
Actions
Screenshots
DOM
Source
Network
Console
Errors
Timing
```

Ví dụ:

```
Click Login
    ↓
POST /login
    ↓
500 Internal Server Error
    ↓
UI không chuyển trang
    ↓
Assertion FAIL
```

---

# 32. Reference xuất hiện trên slide Trace

Slide Trace có hiển thị đường dẫn:

```
<https://playwright.dev/docs/test-reporters#third-party-reporter-showcase>
```

Đường dẫn này được slide cung cấp để tham khảo thêm.

---

# 33. Test Report

Slide có phần `Test report`.

Test Report có thể hiểu:

> Tổng hợp kết quả của một test run.
> 

Ví dụ:

```
100 Tests

92 Passed
5 Failed
2 Skipped
1 Flaky
```

Cách nhớ:

```
Report
→ Bộ test chạy thế nào?

Trace
→ Tại sao test cụ thể lại fail?
```

---

# 34. HTML Report

Có thể chạy:

```bash
npx playwright test --reporter=html
```

Sau đó:

```bash
npx playwright show-report
```

HTML Report có thể giúp xem:

```
Passed
Failed
Skipped
Flaky
Duration
Project
Browser
Errors
Steps
Attachments
Screenshot
Video
Trace
```

---

# 35. Reporter

Playwright có nhiều loại reporter.

Ví dụ:

```
list
line
dot
html
json
junit
github
```

Cấu hình:

```tsx
export default defineConfig({
    reporter: 'html',
});
```

Có thể cấu hình nhiều reporter:

```tsx
export default defineConfig({
    reporter: [
        ['list'],

        ['html'],

        [
            'json',
            {
                outputFile: 'test-results.json'
            }
        ],
    ],
});
```

Ứng dụng:

```
list
→ đọc ở terminal

html
→ xem report trực quan

json
→ tích hợp system khác

junit
→ tích hợp CI/CD
```

---

# 36. Third-party Reporter

> Phần này bổ sung từ reference xuất hiện trong slide.
> 

Ngoài reporter có sẵn, có thể dùng reporter bên thứ ba.

Mục đích có thể là:

```
Dashboard đẹp hơn
Custom Report
CI Integration
Test Management Integration
Visualization
```

Cách hiểu:

```
Built-in Reporter
→ Playwright cung cấp

Third-party Reporter
→ thư viện ngoài cung cấp
```

Reference:

```
<https://playwright.dev/docs/test-reporters#third-party-reporter-showcase>
```

---

# 37. Video Recording

Theo slide:

```
Record video when running test
- Mode
- Size
```

Ví dụ:

```tsx
import { defineConfig } from '@playwright/test';

export default defineConfig({
    use: {
        video: {
            mode: 'on',

            size: {
                width: 640,
                height: 480
            }
        }
    },
});
```

---

# 38. Video Mode

Các mode phổ biến:

```
off
on
retain-on-failure
on-first-retry
```

## `off`

```tsx
video: 'off'
```

Không record.

## `on`

```tsx
video: 'on'
```

Record mọi test.

Phù hợp khi:

```
Học
Demo
Debug
```

## `retain-on-failure`

```tsx
video: 'retain-on-failure'
```

Flow:

```
PASS
→ không giữ video

FAIL
→ giữ video
```

## `on-first-retry`

```tsx
video: 'on-first-retry'
```

Flow:

```
Run 1
→ Fail

Retry
→ Record Video
```

---

# 39. Video Size

Theo slide:

```tsx
video: {
    mode: 'on',

    size: {
        width: 640,
        height: 480
    }
}
```

Trong đó:

```
width
→ chiều rộng video

height
→ chiều cao video
```

Cần nhớ:

```
Video Size
≠
bắt buộc giống Viewport
```

---

# 40. Screenshot

Screenshot dùng để ghi lại UI tại một thời điểm.

Ví dụ:

```tsx
await page.screenshot({
    path: 'homepage.png'
});
```

Phù hợp với:

```
Evidence
Debug
UI State
```

Nhưng:

```
Screenshot
≠
Visual Comparison
```

Screenshot đơn thuần chỉ capture.

---

# 41. Full Page Screenshot

Trong slide bổ sung:

> Mặc định screenshot chỉ chụp màn hình trong viewport. Để chụp toàn bộ trang web, thêm `fullPage: true`.
> 

Ví dụ:

```tsx
await page.screenshot({
    path: 'homepage-full.png',
    fullPage: true
});
```

Có thể hiểu:

```
Screenshot thường
→ viewport

fullPage: true
→ toàn bộ chiều dài trang
```

---

# 42. `fullPage` với `toHaveScreenshot()`

Theo slide bổ sung:

```tsx
await expect(page).toHaveScreenshot({
    fullPage: true,
});
```

Hoặc:

```tsx
await expect(page).toHaveScreenshot(
    'homepage.png',
    {
        fullPage: true
    }
);
```

Flow:

```
Open Page
   ↓
Capture Full Page
   ↓
Actual Screenshot
   ↓
Compare Baseline
   ↓
PASS / FAIL
```

---

# 43. Khi nào dùng Full Page Screenshot?

Phù hợp với:

```
Landing Page
Long Article
Dashboard dài
Long Form
Trang nhiều section
Header + Body + Footer
Overall Layout Regression
```

Nếu chỉ muốn verify:

```
Popup
Modal
Một component
Một section nhỏ
```

thì không nhất thiết dùng `fullPage: true`.

---

# 44. Visual Comparison

Theo slide có:

```
Generate screenshot
Update screenshot
Mask locator
Mask
maskColor
```

Visual Comparison còn có thể gọi là:

```
Visual Testing
Visual Regression Testing
Screenshot Comparison
```

Mục tiêu:

> So sánh UI hiện tại với screenshot baseline đã được chấp nhận.
> 

Ví dụ:

```tsx
await expect(page)
    .toHaveScreenshot('home.png');
```

Flow:

```
Actual Screenshot
        ↓
Compare
        ↓
Baseline Screenshot
        ↓
MATCH / NOT MATCH
```

---

# 45. Screenshot và Visual Comparison khác nhau

## Screenshot

```tsx
await page.screenshot({
    path: 'home.png'
});
```

Có nghĩa:

```
Capture
```

## Visual Comparison

```tsx
await expect(page)
    .toHaveScreenshot('home.png');
```

Có nghĩa:

```
Capture
+
Compare
+
Assert
```

Cách nhớ:

```
Screenshot
= Chụp

Visual Comparison
= Chụp + So sánh + Assert
```

---

# 46. Baseline Screenshot

Baseline còn có thể gọi:

```
Expected Screenshot
Golden Image
Reference Screenshot
Ảnh chuẩn
```

Ví dụ:

```
home.png
```

đã được xác nhận là UI đúng.

Run sau:

```
Current UI
   ↓
Screenshot
   ↓
Compare home.png
   ↓
PASS / FAIL
```

## 46.1 Baseline được tạo như thế nào?

Khi sử dụng:

```tsx
await expect(page)
    .toHaveScreenshot('home.png');
```

Playwright cần một screenshot chuẩn để làm cơ sở so sánh. Screenshot chuẩn này được gọi là:

```
Baseline Screenshot
Expected Screenshot
Golden Image
Reference Screenshot
```

### Trường hợp chưa có Baseline

Nếu chưa tồn tại baseline tương ứng, khi chạy tạo/update snapshot, Playwright sẽ chụp giao diện hiện tại và sử dụng screenshot đó để tạo baseline.

Flow:

```
Chưa có Baseline
        ↓
Run Test
        ↓
Playwright chụp giao diện hiện tại
        ↓
Actual Screenshot
        ↓
Lưu Actual thành Baseline
        ↓
Baseline được dùng cho các lần chạy sau
```

Ví dụ:

```
Lần chạy đầu tiên

Actual A
   ↓
Chưa có Baseline
   ↓
Lưu Actual A
   ↓
Baseline = A
```

Ở lần chạy tiếp theo:

```
Actual B
   ↓
Compare
   ↓
Baseline A
   ↓
PASS / FAIL
```

Nếu:

```
Actual B ≈ Baseline A
→ PASS
```

Nếu:

```
Actual B khác Baseline A
→ FAIL
```

---

### Ví dụ thực tế

Test:

```tsx
await expect(page).toHaveScreenshot(
    'tags-page.png'
);
```

Lần đầu chưa có baseline:

```
tags-page.png
```

Playwright có thể tạo file baseline dạng:

```
01-visual-comparison.spec.ts-snapshots/
└── tags-page-chromium-darwin.png
```

Các lần chạy sau, Playwright sẽ:

```
Chụp Tags Page hiện tại
        ↓
Actual Screenshot
        ↓
Compare với
tags-page-chromium-darwin.png
        ↓
PASS / FAIL
```

---

### Baseline đầu tiên không có nghĩa là UI chắc chắn đúng

Đây là điểm rất quan trọng.

Playwright không biết giao diện hiện tại có đúng requirement hay không.

Nó chỉ biết:

```
"Screenshot này được chọn làm Baseline"
```

Do đó:

```
Ảnh đầu tiên
≠
Tự động là ảnh đúng
```

Mà chính xác hơn:

```
Ảnh đầu tiên
=
Ảnh được chấp nhận làm chuẩn
```

Tester vẫn cần review baseline để xác nhận:

```
Layout đúng?
Text đúng?
Button đúng?
Color đúng?
Không có bug?
Đúng requirement?
```

Sau khi xác nhận thì baseline mới thực sự có ý nghĩa làm Expected Result cho Visual Test.

---

### Cách nhớ nhanh

```
BASELINE
= ảnh chuẩn đã được chấp nhận

ACTUAL
= ảnh vừa chụp khi test chạy

DIFF
= phần khác nhau giữa Actual và Baseline
```

Flow:

```
Lần đầu:

Actual
  ↓
Tạo Baseline

Các lần sau:

Actual
  ↓
Compare
  ↓
Baseline
  ↓
PASS / FAIL
```

> Baseline không phải là "ảnh đầu tiên luôn đúng". Baseline là "ảnh được tester chấp nhận làm chuẩn".
> 

---

# 47. Update Screenshot / Snapshot

Theo slide có hai hướng:

```
Update Screenshot
├── Remove old file
└── Using terminal command
```

---

# 48. Cách 1 - Remove old file

Có thể xóa baseline screenshot cũ.

Sau đó chạy lại test để tạo baseline mới.

Concept:

```
Baseline cũ
    ↓
Delete
    ↓
Run Test
    ↓
Create Baseline mới
```

Ví dụ:

```bash
npx playwright test
```

---

# 49. Cách 2 - `-update-snapshots`

Theo slide:

```bash
npx playwright test --update-snapshots
```

Có thể dùng:

```bash
npx playwright test -u
```

Slide cũng có ví dụ chạy test theo grep/tag:

```bash
npx playwright test -g "@IMAGE" --update-snapshots
```

Có thể hiểu:

```
-g "@IMAGE"
→ chỉ chọn test match "@IMAGE"

--update-snapshots
→ update snapshot của các test đó
```

---

# 50. Không update snapshot ngay khi Test Fail

Điểm rất quan trọng:

```
Visual Test FAIL
       ↓
Không update ngay
       ↓
Review difference
       ↓
UI thay đổi đúng requirement?
       ↓
YES → Update Baseline
NO  → Investigate Bug
```

Nếu UI có bug nhưng lại update snapshot:

```
Bug
→ trở thành Baseline mới
```

Visual Test sẽ mất ý nghĩa.

---

# 51. Mask trong Visual Comparison

Theo slide có:

```
Mask Locator
Mask
maskColor
```

Mask có nghĩa:

> Che một hoặc nhiều vùng trên screenshot trước khi thực hiện visual comparison.
> 

Ví dụ trang:

```
Username: Nguyen Thi Hai Yen
Current Time: 11:30:25
Order ID: ORD-83729183
Advertisement: Random Banner
```

Những dữ liệu này có thể thay đổi mỗi lần chạy.

Nếu compare toàn page:

```
Baseline
vs
Actual
```

test có thể fail mặc dù UI không có regression.

---

# 52. Ví dụ Mask

```tsx
await expect(page).toHaveScreenshot({
    mask: [
        page.locator('#current-time')
    ]
});
```

Trước Mask:

```
┌────────────────────────────┐
│ Welcome Yen                │
│ Current Time: 11:30:25     │
│ Dashboard                  │
└────────────────────────────┘
```

Sau Mask:

```
┌────────────────────────────┐
│ Welcome Yen                │
│ █████████████████████      │
│ Dashboard                  │
└────────────────────────────┘
```

Có thể hiểu:

```
Mask
=
"Vùng này tôi không muốn đem nội dung thực tế ra so pixel"
```

---

# 53. Tại sao cần Mask?

Visual Comparison dựa trên pixel.

Baseline:

```
Current Time: 11:30:15
```

Actual:

```
Current Time: 11:31:29
```

Business:

```
UI đúng
```

Nhưng pixel:

```
11:30:15
≠
11:31:29
```

Test có thể fail.

Mask giúp loại bỏ loại:

```
Dynamic Noise
```

này khỏi phép so sánh.

---

# 54. Những vùng thường cần Mask

Ví dụ:

```
Current Date
Current Time
Random ID
Session ID
Order ID
Username
Avatar
Advertisement
Dynamic Banner
Random Image
Live Counter
Stock Price
Weather
Notification Counter
Dynamic Content
```

---

# 55. Mask nhiều element

Có thể:

```tsx
await expect(page).toHaveScreenshot({
    mask: [
        page.locator('#current-time'),
        page.locator('#username'),
        page.locator('#avatar'),
        page.locator('.advertisement')
    ]
});
```

Flow:

```
Screenshot
   ↓
Mask Time
   ↓
Mask Username
   ↓
Mask Avatar
   ↓
Mask Advertisement
   ↓
Compare Baseline
```

---

# 56. `maskColor`

Theo slide:

```tsx
await expect(page).toHaveScreenshot({
    mask: [
        page.locator('img')
    ],

    maskColor: '#00FF00'
});
```

Khác nhau:

```
mask
→ vùng nào cần che

maskColor
→ dùng màu nào để che
```

Có thể đọc:

```
Che tất cả img
bằng màu #00FF00
```

---

# 57. Mask không xóa element

Cần nhớ:

```
Mask
≠
Xóa element khỏi DOM
```

Ví dụ:

```html
<div id="time">
    11:30:25
</div>
```

Element vẫn tồn tại.

Mask chỉ:

```
Che phần hình ảnh của element
```

trong screenshot comparison.

---

# 58. Mask không thay Functional Assertion

Ví dụ Order ID thay đổi mỗi lần:

```tsx
await expect(page).toHaveScreenshot({
    mask: [
        page.locator('#order-id')
    ]
});
```

Nhưng vẫn có thể verify Order ID:

```tsx
await expect(
    page.locator('#order-id')
).toBeVisible();
```

Hoặc:

```tsx
await expect(
    page.locator('#order-id')
).toContainText('ORD-');
```

Sau đó Visual Comparison mới mask:

```tsx
await expect(page).toHaveScreenshot({
    mask: [
        page.locator('#order-id')
    ]
});
```

Có thể hiểu:

```
Functional Assertion
→ kiểm tra dữ liệu

Visual Mask
→ bỏ Dynamic Noise khỏi việc compare pixel
```

---

# 59. Không nên Mask quá nhiều

Ví dụ không nên:

```tsx
mask: [
    header,
    button,
    table,
    chart,
    banner
]
```

Vì:

```
Mask càng nhiều
      ↓
Visual Test nhìn thấy càng ít
      ↓
Khả năng phát hiện Regression giảm
```

Chỉ nên mask:

```
Dynamic
+
Hợp lệ
+
Không phải mục tiêu test
```

---

# 60. Ví dụ Mask sai

Không nên:

```tsx
await expect(page).toHaveScreenshot({
    mask: [
        page.locator('body')
    ]
});
```

Vì gần như toàn bộ page bị che.

---

# 61. Ví dụ Mask hợp lý

```tsx
await expect(page).toHaveScreenshot({
    mask: [
        page.locator('#current-time'),
        page.locator('#random-ad')
    ]
});
```

Chỉ che:

```
Current Time
Random Advertisement
```

---

# 62. Cẩn thận khi Mask toàn bộ `img`

Slide sử dụng:

```tsx
page.locator('img')
```

để minh họa.

Điều đó có nghĩa:

```
Tất cả <img>
→ bị Mask
```

Nếu mục tiêu visual test cần verify:

```
Logo
Product Image
Banner
Icon
```

thì không nên mask toàn bộ `img`.

Nên locator cụ thể hơn:

```tsx
page.locator('.dynamic-avatar')
```

hoặc:

```tsx
page.locator('#random-banner')
```

---

# 63. Full Page + Mask

Có thể kết hợp:

```tsx
await expect(page).toHaveScreenshot(
    'homepage.png',
    {
        fullPage: true,

        mask: [
            page.locator('#current-time'),
            page.locator('.advertisement')
        ]
    }
);
```

Flow:

```
Capture Full Page
      ↓
Mask Dynamic Elements
      ↓
Compare Baseline
      ↓
PASS / FAIL
```

---

# 64. `maxDiffPixels`

> Đây là kiến thức bổ sung cho Visual Comparison.
> 

Không phải lúc nào screenshot cũng cần giống tuyệt đối từng pixel.

Ví dụ:

```tsx
await expect(page).toHaveScreenshot({
    maxDiffPixels: 100
});
```

Có nghĩa:

```
Cho phép tối đa 100 pixel khác biệt
```

---

# 65. Full Page + Mask + maskColor + maxDiffPixels

Ví dụ tổng hợp:

```tsx
await expect(page).toHaveScreenshot(
    'dashboard.png',
    {
        fullPage: true,

        mask: [
            page.locator('#current-time'),
            page.locator('#username')
        ],

        maskColor: '#00FF00',

        maxDiffPixels: 100
    }
);
```

Flow:

```
Capture Full Page
      ↓
Mask Dynamic Elements
      ↓
Apply maskColor
      ↓
Compare Baseline
      ↓
Check Difference
      ↓
PASS / FAIL
```

---

# 66. Khi nào nên dùng Mask?

Nên Mask khi:

```
Element luôn thay đổi
+
Thay đổi đó hợp lệ
+
Element không phải mục tiêu của Visual Test
```

Ví dụ:

```
Clock
Random ID
Dynamic Avatar
Advertisement
Live Data
```

---

# 67. Khi nào không nên Mask?

Nếu element chính là Expected Result thì không nên mask.

Ví dụ:

```
Verify Logo
→ không Mask Logo

Verify Product Image
→ không Mask Product Image

Verify Chart Layout
→ không Mask toàn Chart
```

Nguyên tắc:

```
Expected UI
→ KHÔNG Mask

Dynamic Noise
→ Có thể Mask
```

Câu nhớ:

```
Mask
=
"Che cái không cần so"

Mask
≠
"Che cái làm test fail"
```

---

# 68. Tại sao Visual Test dễ flaky?

> Kiến thức bổ sung.
> 

Rendering có thể khác do:

```
Operating System
Browser Version
Font
Hardware
GPU
Headless / Headed
Animation
Dynamic Content
Rendering Engine
Viewport
Device Scale
```

Ví dụ:

```
Baseline tạo trên Mac
        ↓
CI chạy Linux
        ↓
Font / rendering có thể khác
```

Vì vậy Visual Test nên chạy trong environment ổn định.

---

# 69. Khi nào nên dùng Visual Comparison?

Phù hợp với:

```
Layout
CSS
Responsive
Dashboard
Header
Footer
Button
Icon
Theme
Chart
Component
Page Structure
```

Ví dụ:

```
Button lệch vị trí
CSS mất
Header vỡ
Dark Mode sai
Mobile Layout overflow
```

---

# 70. Visual Comparison không thay Functional Test

Ví dụ:

```
UI hiện "Registration successful"
```

không chứng minh chắc chắn:

```
Record đã save DB đúng
```

Do đó thường cần:

```
Functional Assertion
+
Visual Assertion
```

Ví dụ:

```tsx
await expect(
    page.locator('table')
).toContainText(username);
```

và:

```tsx
await expect(page)
    .toHaveScreenshot();
```

---

# 71. Screenshot vs Video vs Trace vs Report vs Visual Comparison

| Công cụ | Mục đích |
| --- | --- |
| Screenshot | Xem UI tại một thời điểm |
| Video | Xem diễn biến UI |
| Trace | Debug kỹ thuật sâu |
| Report | Tổng hợp kết quả test |
| Visual Comparison | So UI hiện tại với baseline |

Ví dụ test fail:

```
Screenshot
→ UI lúc fail ra sao?

Video
→ trước khi fail đã xảy ra gì?

Trace
→ locator, DOM, network, log thế nào?

Report
→ test nào fail? Bao nhiêu test pass?

Visual Comparison
→ UI có khác baseline không?
```

---

# 72. Ví dụ Config kết hợp Lesson 14

```tsx
import {
    defineConfig,
    devices
} from '@playwright/test';

export default defineConfig({
    retries: 1,

    reporter: 'html',

    use: {
        ...devices['Desktop Chrome'],

        locale: 'ja-JP',

        timezoneId: 'Asia/Tokyo',

        colorScheme: 'light',

        trace: 'on-first-retry',

        video: 'retain-on-failure',
    },
});
```

Có thể đọc:

```
Browser
→ Desktop Chrome

Locale
→ Japanese

Timezone
→ Tokyo

Theme
→ Light

Retry đầu tiên
→ Trace

Test fail
→ giữ Video

Test run
→ HTML Report
```

---

# 73. Ví dụ Test kết hợp Drag & Drop + Visual Comparison

```tsx
import {
    test,
    expect
} from '@playwright/test';

test(
    'Drag and visual test',
    async ({ page }) => {

        await page.goto(
            '<https://example.com>'
        );

        const source =
            page.locator('#source');

        const target =
            page.locator('#target');

        await source.dragTo(target);

        await expect(page)
            .toHaveScreenshot(
                'drag-result.png'
            );
    }
);
```

Flow:

```
Open Page
   ↓
Find Source
   ↓
Find Target
   ↓
Drag & Drop
   ↓
Visual Comparison
   ↓
PASS / FAIL
```

---

# 74. Tổng hợp toàn bộ flow Lesson 14

```
GLOBAL SETUP
Chuẩn bị environment
        ↓
EMULATION
Device
Viewport
Locale
Timezone
Color Scheme
Geolocation
Permission
        ↓
TEST EXECUTION
        ↓
USER ACTIONS
Click
Fill
Drag & Drop
        ↓
ASSERTIONS
        ↓
VISUAL COMPARISON
        ↓
Full Page
Mask
maskColor
Difference Threshold
        ↓
EVIDENCE / DEBUG
Screenshot
Video
Trace
        ↓
TEST REPORT
        ↓
GLOBAL TEARDOWN
Cleanup Environment
```

---

# 75. Mối quan hệ Lesson 13 và Lesson 14

Lesson 13:

```
Object Destructuring
Fixture
POM
Reusable Setup
Setup / Teardown
```

Lesson 14:

```
Global Environment
Browser Environment
Special UI Actions
Debug
Evidence
Reporting
Visual Regression
```

Có thể ghép:

```
POM
 ↓
Fixture
 ↓
Global Setup
 ↓
Emulation
 ↓
Test
 ↓
Assertion
 ↓
Visual Comparison
 ↓
Screenshot / Video / Trace
 ↓
Report
 ↓
Global Teardown
```

---

# 76. Những cặp rất dễ nhầm

## Fixture vs Global Setup

```
Fixture
→ chuẩn bị dependency cho test / worker

Global Setup
→ chuẩn bị cho toàn test run
```

## Screenshot vs Visual Comparison

```
Screenshot
→ Capture

Visual Comparison
→ Capture + Compare + Assert
```

## Video vs Trace

```
Video
→ xem diễn biến UI

Trace
→ debug kỹ thuật
```

## Trace vs Report

```
Trace
→ tại sao test fail?

Report
→ suite chạy kết quả thế nào?
```

## Device vs Viewport

```
Viewport
→ kích thước vùng hiển thị

Device Emulation
→ nhiều thuộc tính thiết bị
```

## Geolocation vs Permission

```
Geolocation
→ Browser đang ở đâu?

Permission
→ Website có được đọc location không?
```

## Mask vs Ignore Bug

```
Mask
→ che Dynamic Noise hợp lệ

Mask
≠
che Bug để Test PASS
```

---

# 77. Những lỗi thường gặp

## Dùng Global Data cho test cần isolation

```
100 test
→ cùng sửa một user
```

có thể gây:

```
Race Condition
Data Conflict
Flaky Test
```

---

## Record Video mọi test

```tsx
video: 'on'
```

có thể:

```
Tốn Storage
CI chậm
```

Có thể cân nhắc:

```tsx
video: 'retain-on-failure'
```

---

## Record Trace mọi test

```tsx
trace: 'on'
```

có thể tạo overhead.

Có thể cân nhắc:

```tsx
trace: 'on-first-retry'
```

---

## Lạm dụng `waitForTimeout()`

Không nên dùng:

```tsx
await page.waitForTimeout(10000);
```

để chữa mọi vấn đề timing.

Nên ưu tiên:

```
Playwright Auto-wait
Assertions
waitForURL
waitForResponse
waitForLoadState
```

tùy đúng điều kiện cần chờ.

---

## Update Snapshot ngay khi FAIL

Không nên:

```
Fail
→ Update
```

Nên:

```
Fail
→ Review Difference
→ Expected Change?

YES
→ Update Baseline

NO
→ Investigate Bug
```

---

## Mask quá nhiều

Không nên:

```
Cái nào fail
→ Mask cái đó
```

Chỉ mask:

```
Dynamic
+
Expected
+
Không phải Visual Target
```

---

# 78. Cheat Sheet Lesson 14

```
GLOBAL SETUP
→ Chuẩn bị trước toàn test run

GLOBAL TEARDOWN
→ Cleanup sau toàn test run

FIXTURE
→ Chuẩn bị dependency cho test

PROJECT DEPENDENCY
→ Tổ chức setup project

dragTo()
→ Drag & Drop mức cao

hover()
→ Di chuột vào element

mouse.down()
→ Nhấn giữ chuột

mouse.up()
→ Nhả chuột

DEVICE EMULATION
→ Mô phỏng thiết bị

VIEWPORT
→ Kích thước vùng hiển thị

LOCALE
→ Ngôn ngữ / khu vực

TIMEZONE
→ Múi giờ browser

COLOR SCHEME
→ Light / Dark Mode

GEOLOCATION
→ Giả lập GPS

PERMISSION
→ Quyền browser

test.use()
→ Cấu hình environment cho test/group

waitForTimeout()
→ Chờ cố định
→ phù hợp hơn với demo/debug

TRACE
→ Debug sâu test

TRACE VIEWER
→ Xem timeline và thông tin kỹ thuật

VIDEO
→ Record diễn biến browser

VIDEO MODE
→ off / on / retain-on-failure / on-first-retry

VIDEO SIZE
→ Kích thước video

SCREENSHOT
→ Capture UI

fullPage: true
→ Chụp toàn bộ trang

REPORT
→ Tổng hợp test result

HTML REPORT
→ Report trực quan

REPORTER
→ list / html / json / junit / ...

VISUAL COMPARISON
→ Compare UI với Baseline

BASELINE
→ Screenshot chuẩn

REMOVE OLD FILE
→ Một cách tạo lại baseline

--update-snapshots
→ Update baseline

-g "@IMAGE"
→ lọc test match pattern/tag

MASK
→ Che Dynamic Noise

mask
→ Locator cần che

maskColor
→ Màu phủ vùng Mask

maxDiffPixels
→ Pixel difference được phép
```

---

# 79. Cách nhớ nhanh

```
Global Setup
= chuẩn bị sân thi

Fixture
= chuẩn bị dụng cụ cho thí sinh

Emulation
= tạo điều kiện thi

Test
= thực hiện bài thi

Drag & Drop
= mô phỏng thao tác đặc biệt

Screenshot
= chụp một khoảnh khắc

Video
= quay lại diễn biến

Trace
= camera kỹ thuật + log + timeline

Visual Comparison
= so bài hiện tại với bài mẫu

Mask
= che phần không cần đem ra so

Report
= bảng tổng kết kết quả

Global Teardown
= dọn sân sau cuộc thi
```

---

# 80. Tổng kết Lesson 14

Lesson 14 có thể hiểu thành 8 giai đoạn:

```
1. Chuẩn bị môi trường
        ↓
Global Setup

2. Chuẩn bị browser
        ↓
Device
Viewport
Locale
Timezone
Color Scheme
Geolocation
Permission

3. Chạy Test
        ↓
Actions
Drag & Drop

4. Verify nghiệp vụ
        ↓
Functional Assertions

5. Verify giao diện
        ↓
Visual Comparison
Baseline
Full Page
Mask
maskColor

6. Thu thập Evidence và Debug
        ↓
Screenshot
Video
Trace

7. Tổng hợp kết quả
        ↓
Test Report

8. Cleanup
        ↓
Global Teardown
```

Điểm quan trọng nhất cần nhớ:

```
Fixture
→ Test cần chuẩn bị gì?

Global Setup
→ Cả test run cần chuẩn bị gì?

Emulation
→ Test chạy trong môi trường nào?

test.use()
→ File/group test cần environment nào?

Drag & Drop
→ Mô phỏng kéo thả như thế nào?

Screenshot
→ UI tại một thời điểm ra sao?

Full Page
→ Muốn chụp toàn bộ page?

Visual Comparison
→ UI có regression không?

Mask
→ Phần dynamic nào không cần compare?

Video
→ User flow đã diễn ra thế nào?

Trace
→ Kỹ thuật bên trong xảy ra gì?

Report
→ Toàn test suite kết quả ra sao?

Global Teardown
→ Cuối cùng cần cleanup gì?
```

Khi kết hợp Lesson 13 và Lesson 14:

```
POM
→ Page có thể làm gì?

Fixture
→ Test cần object / setup nào?

Global Setup
→ Cả test run cần chuẩn bị gì?

Emulation
→ Browser chạy trong condition nào?

Test
→ Scenario nào được thực hiện?

Assertion
→ Expected Result là gì?

Visual Comparison
→ UI có thay đổi ngoài mong đợi?

Screenshot / Video / Trace
→ Nếu fail thì evidence và debug ở đâu?

Report
→ Kết quả toàn suite thế nào?

Global Teardown
→ Sau cùng cleanup gì?
```

Đây là flow khá sát với cách một Automation Test Framework thực tế được tổ chức.