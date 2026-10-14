## 1. Global setup & teardown

### 1.1 Khái niệm và concept

**Global setup** là đoạn code chạy **một lần duy nhất trước toàn bộ test run**, còn **global teardown** chạy **một lần duy nhất sau khi mọi test kết thúc**. Chúng dùng để chuẩn bị và dọn dẹp những thứ dùng chung cho cả bộ test, thay vì lặp lại ở từng test.

Hai cách triển khai:

| Cách | Mô tả |
|---|---|
| **Project dependencies** (khuyên dùng) | Setup/teardown là một project riêng, khai báo qua `dependencies` và `teardown`. Là test bình thường nên dùng được fixtures, có trace, hiện trong report |
| **`globalSetup` / `globalTeardown`** | Hàm async khai báo trong config. Không có fixtures, không có trace, không hiện trong report. Truyền dữ liệu qua `process.env` |

```ts
// playwright.config.ts: project dependencies
projects: [
  { name: 'setup db', testMatch: /global\.setup\.ts/, teardown: 'cleanup db' },
  { name: 'cleanup db', testMatch: /global\.teardown\.ts/ },
  { name: 'chromium', use: { ...devices['Desktop Chrome'] }, dependencies: ['setup db'] },
]
```

### 1.2 So sánh với Fixture

Cả hai đều phục vụ việc "chuẩn bị trước, dọn sau", nhưng khác nhau về **phạm vi (scope)** và **vòng đời**.

| Tiêu chí | Global setup / teardown | Fixture |
|---|---|---|
| **Phạm vi** | Toàn bộ test run | Mỗi test (mặc định), hoặc mỗi worker nếu `scope: 'worker'` |
| **Số lần chạy** | 1 lần duy nhất | Mỗi test / mỗi worker process |
| **Thời điểm** | Trước test đầu tiên, sau test cuối cùng | Ngay trước/sau test (lazy, chỉ chạy khi test dùng đến) |
| **Cách khai báo** | Trong config (hoặc setup project) | `test.extend({...})`, test nhận qua tham số |
| **Cô lập giữa các test** | Không, trạng thái dùng chung | Có, mỗi test nhận môi trường riêng, sạch |
| **Truy cập `page`, `context`** | Project dependencies: có. `globalSetup`: phải tự tạo browser | Có sẵn và có thể phụ thuộc fixture khác |
| **Teardown** | `teardown` project hoặc `globalTeardown` | Code sau `await use(...)` |
| **Trace / report** | Project dependencies: có. `globalSetup`: không | Có, nằm trong test |
| **Chia sẻ dữ liệu** | `storageState`, file, `process.env` | Truyền trực tiếp qua giá trị fixture |
| **Chi phí** | Trả một lần | Lặp lại theo scope |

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

- Fixture **worker-scoped** chạy 1 lần cho **mỗi worker process**, không phải 1 lần cho cả run. Có 4 worker thì chạy 4 lần. Global setup mới thực sự chạy đúng 1 lần.
- Fixture có thể đánh dấu `{ auto: true }` để tự chạy ở mọi test mà không cần khai báo.
- Fixture **kế thừa và kết hợp** được (fixture này dùng fixture khác), global setup thì không.

### 1.3 Dùng khi nào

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

> **Quy tắc ngắn gọn:**
> Việc nặng, làm một lần, dùng chung → **Global setup**.
> Việc nhẹ hơn, cần cô lập theo từng test → **Fixture**.

---

## 2. Build test framework

### 2.1 Quy trình xây dựng framework

**Bước 1: Chọn framework automation test**

Chọn dựa trên các tiêu chí:

- Server / hệ thống có hỗ trợ.
- Framework đủ nhanh, learning curve vừa phải để cả team có thể theo kịp.
- Cộng đồng hỗ trợ framework còn hoạt động tích cực.
- Có chuyên gia (dev hoặc QA) giỏi ngôn ngữ được chọn.

**Bước 2: Xây dựng framework**

- Cử 1-2 người xây dựng base project, viết các base page và utils functions để code nhanh hơn, tránh làm đi làm lại cùng một việc.
- Xây dựng hệ thống **conventions** (quy ước đặt tên, cấu trúc code, cách viết test) và document lại các workflows.

**Bước 3: Chạy thử trên quy mô nhỏ**

- Chạy thử với một vài module, thu thập phản hồi của team, sửa đổi framework cho đến khi hài lòng rồi mới áp dụng rộng.

### 2.2 Cấu trúc thư mục gợi ý

```
├── README.md
├── .gitignore
├── constants
├── fixtures
├── node_modules
├── package-lock.json
├── package.json
├── playwright.config.ts
├── pom
├── tests
├── tests-examples
└── utils
```

| Thành phần | Vai trò |
|---|---|
| `README.md` | Tài liệu: cách cài đặt, conventions, lưu ý và các lỗi thường gặp |
| `constants` | Các hằng số dùng chung cho toàn dự án |
| `playwright.config.ts` | File config, tách theo môi trường |
| `pom` | Các Page Object Model |
| `utils` | Các hàm tiện ích dùng cho dự án |
| `fixtures` | Các fixture viết sẵn cho dự án |
| `tests` | Các file test chính |
| `.gitignore` | Danh sách file/thư mục không đưa lên git (`node_modules/`, `test-results/`, `playwright-report/`, `.auth/`) |

---

## 3. CI/CD

### 3.1 CI (Continuous Integration)

**CI là gì:** CI là quy trình tự động hoá việc tích hợp code từ nhiều người vào 1 repo chính 1 cách thường xuyên, ít nhất vài lần mỗi ngày. Mỗi lần tích hợp hệ thống sẽ tự động build ứng dụng chạy các tests để xác nhận rằng code mới không làm hỏng code cũ.

**Lợi ích:**

- Giảm rủi ro.
- Tăng tốc độ phát triển.
- Chất lượng ổn định, quy trình kiểm tra lặp lại nhất quán, không phụ thuộc thao tác tay.

### 3.2 CD (Continuous Delivery / Deployment)

**CD là gì:** Mở rộng từ CI bằng cách tự động hoá thêm bước deploy code lên các env statging hoặc production sau khi tests pass. 

**Lợi ích:**

- **Release nhanh chóng:** rút ngắn thời gian từ lúc code xong đến lúc người dùng dùng được.
- **Giảm downtime:** deploy tự động, theo quy trình chuẩn, dễ rollback khi có sự cố.
- **Tăng độ tin cậy:** mỗi bản release đi qua cùng một pipeline đã được kiểm chứng, ít sai sót do thao tác tay.
- **Phù hợp với automation test:** test tự động là "cổng chặn chất lượng" trong pipeline, test fail thì không được đi tiếp.

### 3.3 Triển khai CI/CD với GitHub Actions
**File:** `.github/workflows/playwright.yml`

```yaml
name: K13 class tests
on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]
jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
      with:
        node-version: lts/*
    - name: Install dependencies
      run: npm ci
    - name: Install Playwright Browsers
      run: npx playwright install --with-deps
    - name: Run Playwright tests
      run: npx playwright test
    - uses: actions/upload-artifact@v4
      if: ${{ !cancelled() }}
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```

### Giải thích từng phần

| Thành phần | Ý nghĩa |
|---|---|
| `name` | Tên workflow, hiển thị ở tab **Actions** trên GitHub |
| `on.push` / `on.pull_request` | Workflow chạy khi push hoặc tạo pull request vào nhánh `main`, `master` |
| `jobs.test` | Một job tên `test` |
| `timeout-minutes: 60` | Quá 60 phút thì job bị hủy, tránh treo vô hạn |
| `runs-on: ubuntu-latest` | Chạy trên máy ảo Ubuntu do GitHub cấp |

### Các step

| Step | Lệnh / Action | Vai trò |
|---|---|---|
| 1 | `actions/checkout@v4` | Lấy source code của repo về máy runner |
| 2 | `actions/setup-node@v4` với `node-version: lts/*` | Cài Node.js bản LTS mới nhất |
| 3 | `npm ci` | Cài dependencies đúng theo `package-lock.json` (ổn định, nhanh hơn `npm install` trên CI) |
| 4 | `npx playwright install --with-deps` | Tải trình duyệt Playwright và các thư viện hệ thống đi kèm |
| 5 | `npx playwright test` | Chạy toàn bộ test |
| 6 | `actions/upload-artifact@v4` | Lưu thư mục `playwright-report/` để tải về xem |

### Chi tiết về upload artifact

- `if: ${{ !cancelled() }}`: step này **vẫn chạy kể cả khi test fail** (chỉ bỏ qua khi workflow bị hủy). Nếu thiếu dòng này, test fail thì report không được upload, đúng lúc ta cần xem report nhất.
- `name: playwright-report`: tên artifact hiển thị để tải về.
- `path: playwright-report/`: thư mục chứa HTML report.
- `retention-days: 30`: giữ artifact 30 ngày rồi tự xóa.

### Cách xem kết quả

1. Vào tab **Actions** của repo, chọn lần chạy workflow.
2. Kéo xuống mục **Artifacts**, tải `playwright-report`.
3. Giải nén và chạy `npx playwright show-report playwright-report` để xem.

Tài liệu: https://docs.github.com/en/actions

### 3.4 Triển khai CI/CD với GitLab


**File:** `.gitlab-ci.yml`

```yaml
stages:          # List of stages for jobs, and their order of execution
  - test

test-playwright:   # This job runs in the test stage.
  image: mcr.microsoft.com/playwright
  stage: test    # It only starts when the job in the build stage completes successfully.
  script:
    - npm ci
    - npx playwright install --with-deps
    - npx playwright test
  artifacts:
    when: always
    paths:
      - playwright-report/**
```

### Giải thích từng phần

| Thành phần | Ý nghĩa |
|---|---|
| `stages` | Danh sách các giai đoạn và thứ tự chạy. Ở đây chỉ có một stage là `test` |
| `test-playwright` | Tên job |
| `image` | Docker image dùng để chạy job. Đây là image chính thức của Microsoft cho Playwright |
| `stage: test` | Job thuộc stage `test`. Job chỉ bắt đầu khi các job ở stage trước hoàn thành thành công (nếu có) |
| `script` | Các lệnh chạy lần lượt trong job |
| `artifacts.when: always` | Lưu artifact **cả khi job fail** |
| `artifacts.paths` | Đường dẫn cần lưu, ở đây là toàn bộ `playwright-report/` |

### Các lệnh trong `script`

1. `npm ci`: cài dependencies theo `package-lock.json`.
2. `npx playwright install --with-deps`: cài trình duyệt và thư viện hệ thống.
3. `npx playwright test`: chạy test.

### Cách xem kết quả

1. Vào **Build → Pipelines**, mở pipeline vừa chạy.
2. Mở job `test-playwright`.
3. Ở cột bên phải, bấm **Download** hoặc **Browse** trong mục **Job artifacts** để lấy `playwright-report`.

### Lưu ý

- Image `mcr.microsoft.com/playwright` không ghi tag sẽ lấy bản `latest`. Nên ghim version khớp với Playwright trong `package.json` để tránh lệch trình duyệt, ví dụ `mcr.microsoft.com/playwright:v1.49.0-jammy`.
- Image Playwright đã có sẵn trình duyệt, nên bước `npx playwright install --with-deps` trong ví dụ có thể thừa. Giữ lại cũng không gây lỗi.
- Cần có GitLab Runner hỗ trợ Docker để chạy job.

Tài liệu: https://docs.gitlab.com/ee/topics/build_your_application.html

---

## . So sánh nhanh

| Tiêu chí | GitHub Actions | GitLab CI |
|---|---|---|
| File cấu hình | `.github/workflows/playwright.yml` | `.gitlab-ci.yml` (ở thư mục gốc) |
| Điều kiện kích hoạt | Khai báo bằng `on:` (push, pull_request...) | Mặc định chạy theo pipeline, có thể giới hạn bằng `rules` / `only` |
| Cấu trúc | `jobs` gồm nhiều `steps` | `stages` gồm nhiều `jobs`, mỗi job có `script` |
| Môi trường chạy | `runs-on: ubuntu-latest` rồi tự cài Node, trình duyệt | `image` Docker, có thể dùng sẵn image Playwright |
| Cài Node.js | Cần `actions/setup-node` | Có sẵn trong image Playwright |
| Lưu report | `actions/upload-artifact@v4` | Khối `artifacts` |
| Lưu cả khi fail | `if: ${{ !cancelled() }}` | `when: always` |
| Thời gian lưu | `retention-days: 30` | `expire_in` (không khai báo trong ví dụ nên dùng mặc định) |