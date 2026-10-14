## 1. Visual comparison (so sánh ảnh chụp màn hình)

Playwright so sánh ảnh chụp hiện tại với ảnh gốc (baseline) bằng `toHaveScreenshot()`.

```ts
await expect(page).toHaveScreenshot('home.png');
await expect(page.locator('.card')).toHaveScreenshot();   // chụp 1 element
```

- **Lần chạy đầu tiên** chưa có baseline nên test fail và Playwright tự tạo ảnh baseline. Chạy lại là pass.
- **Cập nhật baseline** khi UI thay đổi có chủ đích: `npx playwright test --update-snapshots`.
- **Vị trí lưu:** thư mục `<tên-spec>-snapshots/`. Tên file có hậu tố theo trình duyệt và OS (ví dụ `-chromium-linux.png`), nên baseline tạo trên Mac sẽ khác trên CI Linux. Nên chạy trong Docker hoặc cùng môi trường để ổn định.
- Khi fail, report hiển thị 3 ảnh: **expected**, **actual** và **diff**.
- `toMatchSnapshot()` dùng cho dữ liệu khác như text hoặc buffer.

**Các option hay dùng:**

| Option | Ý nghĩa |
|---|---|
| `maxDiffPixels` / `maxDiffPixelRatio` | Số pixel / tỉ lệ pixel khác biệt tối đa được chấp nhận |
| `threshold` | Ngưỡng khác biệt màu của từng pixel (0–1) |
| `fullPage: true` | Chụp toàn trang |
| `mask: [locator]` | Che các vùng động (ngày giờ, quảng cáo) |
| `animations: 'disabled'` | Tắt animation để ảnh ổn định |
| `clip` | Chỉ chụp một vùng |

Đặt mặc định trong `playwright.config.ts`:

```ts
expect: { toHaveScreenshot: { maxDiffPixels: 100 } }
```

### 1.1 Video recording

Cấu hình trong `use`:

```ts
use: {
  video: 'retain-on-failure',   // 'on' | 'off' | 'on-first-retry' | 'retain-on-failure'
  videoSize: { width: 1280, height: 720 },
}
```

- Video lưu trong `test-results/` và được đính kèm vào HTML report.
- `retain-on-failure` chỉ giữ video của test fail, giúp tiết kiệm dung lượng.

**Ghi thủ công theo context:**

```ts
const context = await browser.newContext({
  recordVideo: { dir: 'videos/', size: { width: 800, height: 600 } },
});
const page = await context.newPage();
// ...
await context.close();                 // video chỉ được ghi xong sau khi đóng context
const path = await page.video()?.path();
```

---

## 2. Test report

Playwright có sẵn nhiều reporter:

- `list` (mặc định khi chạy local), `line`, `dot`
- `html` (trực quan, có bộ lọc, đính kèm ảnh/video/trace)
- `json`, `junit` (tích hợp CI)
- `blob` (gộp report khi chạy shard), `github` (annotation trên GitHub Actions)

```ts
// playwright.config.ts
reporter: [
  ['list'],
  ['html', { open: 'never', outputFolder: 'my-report' }],
  ['junit', { outputFile: 'results.xml' }],
],
```

- Chọn nhanh bằng CLI: `npx playwright test --reporter=html`
- Mở report: `npx playwright show-report`
- Có thể tự viết custom reporter (implement `onBegin`, `onTestEnd`, `onEnd`...) hoặc dùng bên thứ ba như Allure.

### 2.1 Trace

Trace là bản "ghi lại" quá trình chạy test để debug sau.

```ts
use: { trace: 'on-first-retry' }  // 'on' | 'off' | 'retain-on-failure' | 'on-first-retry' | 'on-all-retries'
```

- **Trace Viewer** gồm: timeline các action, **DOM snapshot trước/sau mỗi action** (có thể inspect), network, console, source code và screenshot.
- Mở trace: `npx playwright show-trace trace.zip` hoặc upload lên `trace.playwright.dev`. Bấm vào test trong HTML report cũng mở được.
- Bật nhanh bằng CLI: `npx playwright test --trace on`
- Thực tế nên dùng `on-first-retry` hoặc `retain-on-failure` trên CI để cân bằng dung lượng.

**Ghi thủ công:**

```ts
await context.tracing.start({ screenshots: true, snapshots: true, sources: true });
// ...
await context.tracing.stop({ path: 'trace.zip' });
```

---

## 3. Test emulation (giả lập thiết bị/môi trường)

Giả lập được cấu hình ở mức context, qua `use`, `test.use()` hoặc `browser.newContext()`.

```ts
import { devices } from '@playwright/test';

projects: [
  { name: 'iPhone', use: { ...devices['iPhone 13'] } },
  { name: 'Pixel',  use: { ...devices['Pixel 5'] } },
]
```

| Thuộc tính | Tác dụng |
|---|---|
| `viewport`, `deviceScaleFactor`, `isMobile`, `hasTouch` | Kích thước, DPI, chế độ mobile/touch |
| `userAgent` | Giả lập User-Agent |
| `locale`, `timezoneId` | Ngôn ngữ, múi giờ |
| `geolocation` + `permissions: ['geolocation']` | Vị trí GPS |
| `colorScheme: 'dark'`, `reducedMotion` | Dark mode, giảm chuyển động |
| `offline`, `javaScriptEnabled` | Mất mạng, tắt JS |

**Thay đổi trong lúc chạy:**

```ts
await page.setViewportSize({ width: 375, height: 667 });
await context.setGeolocation({ latitude: 21.03, longitude: 105.85 });
await context.setOffline(true);
await page.emulateMedia({ colorScheme: 'dark' });
```

---

## 4. Drag & drop

### 4.1 `dragTo`

Cách đơn giản nhất, một dòng lệnh:

```ts
await page.locator('#source').dragTo(page.locator('#target'));

// Tùy chọn: sourcePosition, targetPosition, force, trial, timeout
await source.dragTo(target, { targetPosition: { x: 10, y: 10 } });
```

### 4.2 Drag manually (kéo thủ công bằng mouse)

Dùng khi `dragTo` không hoạt động, thường với thư viện kéo thả tùy biến hoặc HTML5 drag event.

```ts
await source.hover();
await page.mouse.down();
await target.hover();          // có khi cần hover 2 lần để kích hoạt dragover
await page.mouse.up();
```

Hoặc điều khiển theo tọa độ:

```ts
const box = await target.boundingBox();
await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2, { steps: 10 });
```

> **Lưu ý:** `steps` giúp mouse di chuyển mượt, vì nhiều thư viện cần các sự kiện `mousemove` trung gian. Nếu vẫn lỗi, có thể dùng `dispatchEvent('dragstart' / 'drop')` với `DataTransfer`.

---

## 5. Global setup & teardown

### 5.1 Khái niệm và concept

**Global setup** là đoạn code chạy **một lần duy nhất trước toàn bộ test run**, còn **global teardown** chạy **một lần duy nhất sau khi mọi test kết thúc**. Chúng dùng để chuẩn bị và dọn dẹp những thứ dùng chung cho cả bộ test, thay vì lặp lại ở từng test.

Các việc điển hình:

- Đăng nhập một lần, lưu `storageState`
- Seed / reset database, tạo dữ liệu mẫu
- Khởi động service, mock server
- Dọn dữ liệu, tắt service sau khi chạy xong

Playwright có **2 cách** thực hiện:

**Cách 1: Project dependencies (khuyên dùng)**

```ts
// playwright.config.ts
projects: [
  { name: 'setup db', testMatch: /global\.setup\.ts/, teardown: 'cleanup db' },
  { name: 'cleanup db', testMatch: /global\.teardown\.ts/ },
  { name: 'chromium', use: { ...devices['Desktop Chrome'] }, dependencies: ['setup db'] },
]
```

```ts
// global.setup.ts
import { test as setup } from '@playwright/test';

setup('login', async ({ page }) => {
  await page.goto('/login');
  await page.fill('#user', 'admin');
  await page.fill('#pass', '123456');
  await page.click('button[type=submit]');
  await page.context().storageState({ path: '.auth/user.json' });
});
```

- Setup project chạy trước, teardown project chạy sau khi tất cả project phụ thuộc hoàn tất.
- Là **test bình thường** nên dùng được fixtures (`page`, `request`...), xuất hiện trong HTML report và có trace.

**Cách 2: `globalSetup` / `globalTeardown` trong config**

```ts
// playwright.config.ts
export default defineConfig({
  globalSetup: require.resolve('./global-setup'),
  globalTeardown: require.resolve('./global-teardown'),
});
```

```ts
// global-setup.ts
import { chromium, FullConfig } from '@playwright/test';

export default async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  // ... đăng nhập, seed dữ liệu
  await page.context().storageState({ path: '.auth/user.json' });
  await browser.close();
  process.env.TOKEN = 'abc';   // truyền dữ liệu sang test
}
```

- Là hàm async thường, **không có fixtures**, **không có trace**, **không hiện trong report**.
- Truyền dữ liệu sang test qua `process.env`.
- Nếu setup throw lỗi thì cả test run dừng.

**Dùng storageState sau khi setup:**

```ts
use: { storageState: '.auth/user.json' }
```

### 5.2 So sánh với Fixture

Cả hai đều phục vụ việc "chuẩn bị trước, dọn sau", nhưng khác nhau về **phạm vi (scope)** và **vòng đời**.

| Tiêu chí | Global setup / teardown | Fixture |
|---|---|---|
| **Phạm vi** | Toàn bộ test run | Mỗi test (mặc định), hoặc mỗi worker nếu `scope: 'worker'` |
| **Số lần chạy** | 1 lần duy nhất | Mỗi test / mỗi worker process |
| **Thời điểm** | Trước test đầu tiên, sau test cuối cùng | Ngay trước/sau test (lazy, chỉ chạy khi test dùng đến) |
| **Cách khai báo** | Trong config (hoặc setup project) | `test.extend({...})`, test nhận qua tham số |
| **Cô lập giữa các test** | Không, trạng thái dùng chung | Có, mỗi test nhận môi trường riêng, sạch |
| **Truy cập `page`, `context`** | Cách 1: có. Cách 2: phải tự tạo browser | Có sẵn và có thể phụ thuộc fixture khác |
| **Teardown** | `teardown` project hoặc `globalTeardown` | Code sau `await use(...)` |
| **Trace / report** | Cách 1: có. Cách 2: không | Có, nằm trong test |
| **Chia sẻ dữ liệu** | `storageState`, file, `process.env` | Truyền trực tiếp qua giá trị fixture |
| **Chi phí** | Trả một lần | Lặp lại theo scope (test-scoped chạy nhiều lần) |

**Ví dụ fixture để đối chiếu:**

```ts
export const test = base.extend<{ todoPage: TodoPage }>({
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);   // setup: chạy trước mỗi test dùng nó
    await todoPage.goto();
    await use(todoPage);                   // test chạy ở đây
    await todoPage.clearAll();             // teardown: chạy sau mỗi test
  },
});
```

**Điểm cần nhớ:**

- Fixture **worker-scoped** chạy 1 lần cho **mỗi worker process**, không phải 1 lần cho cả run. Nếu có 4 worker thì chạy 4 lần. Global setup mới thực sự chạy đúng 1 lần.
- Fixture có thể được đánh dấu `{ auto: true }` để tự chạy ở mọi test mà không cần khai báo.
- Fixture **kế thừa và kết hợp** được (fixture này dùng fixture khác), global setup thì không.

### 5.3 Dùng khi nào

**Dùng Global setup khi:**

- Việc chuẩn bị **tốn kém** và chỉ cần làm một lần: đăng nhập, seed DB lớn, build dữ liệu mẫu, khởi động service.
- Dữ liệu sinh ra được **dùng chung, chỉ đọc** cho nhiều test (ví dụ file `storageState`).
- Cần **dọn dẹp tài nguyên bên ngoài** sau cả run: xóa dữ liệu test trên môi trường staging, tắt server.
- Cần đảm bảo trạng thái hệ thống trước khi bắt đầu (kiểm tra môi trường sẵn sàng, health check).

**Dùng Fixture khi:**

- Mỗi test cần **môi trường riêng, độc lập** (page object, dữ liệu riêng, tài khoản riêng).
- Test **chạy song song** và không được dẫm lên dữ liệu của nhau.
- Setup nhẹ, gắn chặt với logic của từng test hoặc nhóm test.
- Muốn **tái sử dụng, kết hợp** nhiều bước chuẩn bị theo kiểu module.

**Chọn cách nào trong Global setup:**

| Tình huống | Nên dùng |
|---|---|
| Muốn thấy setup trong report, có trace để debug khi lỗi | Project dependencies |
| Cần dùng fixtures như `page`, `request` | Project dependencies |
| Setup rất đơn giản, không cần report | `globalSetup` trong config |
| Cần chạy trước cả webServer hoặc logic ngoài Playwright | `globalSetup` trong config |

**Quy tắc ngắn gọn:**

> Việc nặng, làm một lần, dùng chung → **Global setup**.
> Việc nhẹ hơn, cần cô lập theo từng test → **Fixture**.

**Lưu ý thực tế:**

- Tránh nhồi quá nhiều thứ vào global setup, vì lỗi ở đây làm hỏng toàn bộ run.
- Dữ liệu dùng chung nên **chỉ đọc**. Nếu test sửa dữ liệu dùng chung, kết quả sẽ phụ thuộc thứ tự chạy và gây flaky khi chạy song song.
- Với đăng nhập nhiều vai trò (admin, user), tạo nhiều file `storageState` riêng trong setup, rồi mỗi project hoặc `test.use()` chọn file phù hợp.