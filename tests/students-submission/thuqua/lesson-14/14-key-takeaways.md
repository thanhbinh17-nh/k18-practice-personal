## 1. Visual Comparisons

Visual Comparisons dùng để **so sánh giao diện hiện tại với một ảnh mẫu (baseline)** nhằm phát hiện thay đổi về UI.

#### Mục đích

- Phát hiện UI bị thay đổi ngoài ý muốn
- Kiểm tra layout
- Kiểm tra màu sắc, font, spacing
- Regression testing cho giao diện

#### Ví dụ

```ts
await expect(page).toHaveScreenshot("homepage.png");
```

Playwright sẽ so sánh screenshot hiện tại với screenshot baseline.

#### Chụp hình full page

Mặc định, khi chụp screenshot, playwright sẽ chỉ chụp màn hình trong viewport.
Để chụp toàn bộ trang web, bạn thêm option: `fullPage: true` vào trong screenShot option:

```ts
await expect(page).toHaveScreenshot({
  fullPage: true,
});
```

### 2. Video Record

Video Record dùng để **ghi lại quá trình test chạy trên browser.**

#### Cấu hình

```ts
export default defineConfig({
  use: {
    video: "retain-on-failure",
  },
});
```

#### Các option thường dùng

|       Option        | Ý nghĩa                          |
| :-----------------: | -------------------------------- |
|        `off`        | Không ghi video                  |
|        `on`         | Luôn ghi video                   |
| `retain-on-failure` | Chỉ giữ video khi test fail      |
|  `on-first-retry`   | Ghi video khi test retry lần đầu |

#### Recommendation

**Local:**

```ts
video: "on";
```

**CI/CD:**

```ts
video: "retain-on-failure";
```

### 3. Test Emulation

**Test Emulation** cho phép mô phỏng các môi trường khác nhau khi chạy test.
Có thể mô phỏng:

- Devices
- Viewport
- Locale
- Timezone
- Color scheme
- Geolocation
- Permissions

#### 3.1 Devices

Playwright hỗ trợ mô phỏng nhiều thiết bị như mobile, tablet.

##### Ví dụ

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  projects: [
    {
      name: "Mobile Chrome",
      use: {
        ...devices["Pixel 5"],
      },
    },
  ],
});
```

👉 Test có thể chạy với cấu hình gần giống thiết bị thật.

#### 3.2 Viewport

**Viewport** xác định kích thước vùng hiển thị của browser.

##### Ví dụ

```ts
use: {
  viewport: {
    width: 1280,
    height: 720,
  },
}
```

Có thể dùng để test:

- Desktop
- Tablet
- Mobile
- Responsive layout

#### 3.3 Locale & Timezone

Dùng để mô phỏng **ngôn ngữ và múi giờ** của người dùng.
**Locale**

```ts
use: {
  locale: 'vi-VN',
}
```

##### Ví dụ

```
English → English
vi-VN   → Tiếng Việt
ja-JP   → 日本語
```

**Timezone**

```ts
use: {
  timezoneId: 'Asia/Ho_Chi_Minh',
}
```

Hữu ích khi test các chức năng phụ thuộc vào:

- Ngày
- Giờ
- Timezone
- Format ngày tháng
- Localization

#### 3.4 Color Scheme

Mô phỏng chế độ màu của hệ điều hành/browser.

**☀️ Light mode**

```ts
use: {
  colorScheme: 'light',
}
```

**🌙 Dark mode**

```ts
use: {
  colorScheme: 'dark',
}
```

#### Mục đích

Kiểm tra:

- Light mode
- Dark mode
- Theme của website
- UI theo system preference

#### 3.5 Geolocation

Mô phỏng vị trí địa lý của người dùng.

##### Ví dụ

```ts
use: {
  geolocation: {
    latitude: 16.0544,
    longitude: 108.2022,
  },
  permissions: ['geolocation'],
}
```

Có thể dùng để test:

- Location-based features
- Google Maps
- Nearby stores
- Delivery location
- Nội dung theo khu vực

#### 3.6 Permission

Dùng để cấp quyền cho website.

Ví dụ:

- Camera
- Microphone
- Geolocation
- Notifications

##### Ví dụ

```ts
use: {
  permissions: ['geolocation'],
}
```

Website có thể truy cập geolocation mà không cần user click Allow trong quá trình test.

#### Bổ sung

Emulation giúp giả lập các thông tin như: locale (địa phương), timezoneld (múi giờ), permission (các quyền)...
Để giả lập các thông tin này, bạn có thể dùng `test.use` để giả lập ngay trong file test như sau:

```ts
import { test, expect } from '@playwright/test';
test.use({
    locale: "es_ES",
    timezoneId: "Europe/Madrid"
    permissions: ["camera"]
}) ;

test('my test with geolocation', async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/017-detect-user-agent.html");
    await page.waitForTimeout(60_000);
}) ;
```

### 4. Drag & Drop

**Drag & Drop** dùng để mô phỏng thao tác **kéo một element và thả vào element khác.**

##### Ví dụ

```ts
await page.locator("#source").dragTo(page.locator("#target"));
```

Trong đó:

```
#source
   ↓
Drag
   ↓
#target
   ↓
Drop
```

**Ví dụ HTML**

```html
<div id="source">Drag me</div>

<div id="target">Drop here</div>
```

**Playwright**

```ts
await page.locator("#source").dragTo(page.locator("#target"));
```

#### Mục đích

Drag & Drop thường được sử dụng để test:

- Kanban board
- Upload file
- Sort items
- Shopping cart
- Dashboard
- Reorder list
- Drag-and-drop components

---

### Summary

|       Khái niệm        | Ý nghĩa                                   |
| :--------------------: | ----------------------------------------- |
| **Visual Comparisons** | So sánh UI hiện tại với ảnh baseline      |
|    **Video Record**    | Ghi lại quá trình test                    |
|   **Test Emulation**   | Mô phỏng môi trường/device của người dùng |
|      **Devices**       | Mô phỏng thiết bị                         |
|      **Viewport**      | Thiết lập kích thước màn hình             |
|       **Locale**       | Thiết lập ngôn ngữ/khu vực                |
|      **Timezone**      | Thiết lập múi giờ                         |
|    **Color Scheme**    | Mô phỏng Light/Dark mode                  |
|    **Geolocation**     | Mô phỏng vị trí địa lý                    |
|     **Permission**     | Cấp quyền cho website                     |
|    **Drag & Drop**     | Mô phỏng thao tác kéo và thả              |
