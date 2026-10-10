# Git , CSS Selector, Playwright Selector

## A. Git

### 1. Git - Merge

#### 1.1 Khái niệm

* **Merge code** = **gộp code** tù nhánh A vào nhánh B.
* ***Note: Khi merge feature vào main, các thay đổi trên feature sẽ được đưa vào main.***
* **Cú pháp:** `git merge <tên_nhanh_cần_merge`>

#### 1.2 Merge strategy

| Strategy | Content |
| --------------- | ------- |
| **Fast-forward merge** | - Khi merge **không tạo ra commit merge**. </br> - Xảy ra khi **không có thay đổi nào trên nhánh chính** kể từ lúc tạo nhánh feature. |
| **Three way merge** | -Khi merge **có tạo ra commit merge**. </br> - Xảy ra khi bạn muốn merge feature brand vào branch chính, mà lịch sử của 2 branch này đã có sự khác biệt. |

### 2. Git - Conflict

#### 2.1 Khái niệm

* Là xung đột xảy ra khi 2 người cùng sửa 1 file, sau đó merge vào với nhau.

* Khi xảy ra conflict, Git sẽ đánh dấu phần code bị conflict theo định dạng như sau:

```text
<<<<<<< HEAD
Nội dung trên branch hiện tại
=======
Nội dung trên branch muốn merge vào
>>>>>>> feature/2
```

* Khi Git phát hiện conflict:  Chọn nội dung cần giữ → xóa phần không cần → xóa conflict markers → `git add` → `git commit`.

#### 2.2 Quy trình xử lý conflict chuyên nghiệp

* Đọc code, xác định conflict
* Giải quyết các conflict "dễ", không cần trao đổi trước.
* Với các conflict "khó", cần trao đổi với author trước khi merge, tránh làm "mất code" của người khác.

### 3. Git - rebase

#### 3.1 Khái niệm

* **Git-rebase** là lệnh để **thay đổi base (gốc)** của branch, giúp tạo ra **lịch sử** commit **tuyến tính** và sạch sẽ hơn.
* **Cú pháp:** `**git rebase <tên_nhánh>**`

### 4. Git - Squash

#### 4.1 Khái niệm

* **Git squash** là kỹ thuật **gộp** nhiều commit thành **một commit duy nhất**, giúp lịch sử commit **gọn gàng** và **dễ đọc** hơn.
* **Cú pháp:** `git rebase -i HEAD~(số lượng commit)`
* Ví dụ: `git rebase -i HEAD~3`

#### 4.2 Cách làm việc với giao diện squash (VIM)

* Sau khi thực hiện lệnh squash, Git sẽ open chế độ editor dưới dạng VIM.
* Để vào chế độ INSERT, tiến hành **gõ i** (màn hình hiện INSERT ở góc bên trái)
* Commit đầu tiên luôn phải giữ nguyên **pick**. Các commit muốn gộp vào đổi thành **"s" hoặc "squash"**.
* Gõ **"phím ESC"**(để thoát khỏi chế độ insert), sau đó **":wq"** để hoành thành việc khai báo các commit rebase.
* Sang màn hình tiếp theo: chỉnh sửa commit message.
* Dùng "#" để comment lại các message không cần thiết cần bỏ qua. Thường chỉ giữ lại message đầu tiên (và chỉnh sửa nếu cần)
* Gõ **":wq" và nhấn Enter** để hoàn thành việc squash

> Note: Để thoát khỏi VIM mà không lưu thay đổi, **gõ "q! (q! = force quit)**

### 5. Git - Force push

* Đối với các nhánh đã có commit và được push lên server, sau khi rebase, squash, nhánh này đã bị thay đổi lịch sử. Khi push sẽ gặp lỗi như sau:

```text
error: failed to push some refs to...
Updates were rejected because the tip of your current branch is behind
```

* Để giải quyết tình huống này, cần force push (push bất chấp).
* **Cú pháp**: ```git push -f <remote name> <branch name>```

>Note: force push rất nguy hiểm, bì nó đè toàn bộ lịch sử commit. Cần kiểm tra lại kĩ càng trước khi force push.

---

## B. Playwright

### 1. CSS selector

#### 1.1 Định nghĩa

* CSS selector là **cú pháp** dùng để chọn (select) các phần tử **HTML trong DOM**, được sử dụng rộng rãi trong **CSS styling**.
* CSS cú pháp **ngắn gọn, hiệu năng cao** hơn Xpath, nhưng có những phần tử khó **không thể dùng** CSS selector được, bắt buộc phải dùng Xpath.

#### 1.2 CSS selector thường dùng

| Meaning | Selector | Ý nghĩa | Ví dụ HTML | CSS Selector |
| --- | --- | --- | --- | --- |
| **Tag Selector** | Tag | Chọn element theo HTML tag | `<button>Login</button>` | `button` |
| **ID Selector** | ID | Chọn element theo ID | `<button id="login">Login</button>` | `#login` |
| **Class Selector** | Class | Chọn element theo class | `<button class="login-btn">Login</button>` | `.login-btn` |
| **Attribute Selector** | Attribute | Chọn element có attribute | `<input disabled>` | `[disabled]` |
| **Attribute Value** | Attribute = Value | Chọn element có attribute với giá trị cụ thể | `<input type="email">` | `[type="email"]` |
| **Child Selector** | Child | Chọn B là child trực tiếp của A | `<div id="form"><input></div>` | `#form > input` |
| **Descendant Selector** | Descendant | Chọn B nằm bên trong A, không cần trực tiếp | `<div id="form"><span><input></span></div>` | `#form input` |
| **Combine / Multiple Selector** | Multiple | Chọn A hoặc B | `<button>Login</button>`<br>`<input>` | `button, input` |
| **Adjacent Sibling** | Next Sibling | Chọn B nằm ngay sau A, cùng parent | `<label>Email</label><input>` | `label + input` |
| **General Sibling** | General Sibling | Chọn B nằm sau A, cùng parent | `<label>Email</label><span>:</span><input>` | `label ~ input` |
| **Tag + Class** | Tag + Class | Chọn tag có class cụ thể | `<button class="primary">Login</button>` | `button.primary` |
| **Tag + ID** | Tag + ID | Chọn tag có ID cụ thể | `<button id="login">Login</button>` | `button#login` |
| **Multiple Classes** | Class + Class | Chọn element có cả hai class | `<button class="btn primary">Login</button>` | `.btn.primary` |
| **Attribute Contains** | Contains | Chọn element có attribute chứa chuỗi | `<button data-testid="login-button">` | `[data-testid*="login"]` |
| **Attribute Starts With** | Starts With | Chọn element có attribute bắt đầu bằng chuỗi | `<button id="login-submit">` | `[id^="login"]` |
| **Attribute Ends With** | Ends With | Chọn element có attribute kết thúc bằng chuỗi | `<button id="submit-btn">` | `[id$="btn"]` |
| **Nth Child** | Position | Chọn element theo vị trí | `<ul><li>One</li><li>Two</li></ul>` | `li:nth-child(2)` |
| **First Child** | First | Chọn child đầu tiên | `<ul><li>One</li><li>Two</li></ul>` | `li:first-child` |
| **Last Child** | Last | Chọn child cuối cùng | `<ul><li>One</li><li>Two</li></ul>` | `li:last-child` |
| **Not** | Exclude | Chọn element không thỏa điều kiện | `<button class="active">Login</button>` | `button:not(.disabled)` |
| **Has** | Contains Element | Chọn element có chứa element khác | `<div><button>Login</button></div>` | `div:has(button)` |
| **Checked** | Checked State | Chọn checkbox/radio đang được chọn | `<input type="checkbox" checked>` | `input:checked` |
| **Disabled** | Disabled State | Chọn element đang disabled | `<button disabled>Submit</button>` | `button:disabled` |
| **Enabled** | Enabled State | Chọn element đang enabled | `<button>Submit</button>` | `button:enabled` |

### 2. Playwright selector (locator)

#### 2.1 Định nghĩa

* Playwright Selector là hệ thống locator **mạnh mẽ** và **linh hoạt** của playwright để **tìm và tương tác** với **các phần tử** trên trang web.

* Những loại Playwright Locator thường gặp:

| Locator | Tìm element theo |
| --- | --- |
| `getByRole()` | ARIA Role |
| `getByText()` | Text |
| `getByLabel()` | Label |
| `getByPlaceholder()` | Placeholder |
| `getByTestId()` | Test ID |
| `getByAltText()` | Alt text |
| `getByTitle()` | Title |

#### 2.2 page.getByRole()

* Tìm element theo ARIA role (vai trò ngữ nghĩa của element)
* Các role phổ biến:

| Type | Ví dụ | Ý nghĩa |
| --- | --- | --- |
| **button** | `page.getByRole('button', { name: 'Submit' })` | Tìm button có text 'Submit' |
| **link** | `page.getByRole('link', { name: 'Learn more' })` | Tìm link có text 'Learn more' |
| **textbox** | `page.getByRole('textbox')` | Tìm textbox |
| **checkbox** | `page.getByRole('checkbox', { checked: true })` | Tìm checkbox đã được check |
| **radio** | `page.getByRole('radio')` | Tìm nút radio |
| **heading** | `page.getByRole('heading', { level: 1 })` | Tìm heading level 1 |
| **listitem** | `page.getByRole('listitem')` |Tìm mục trong danh sách |

#### 2.3 page.getByText()

* Tìm element theo **text hiển thị** trên trang.
* **Cú pháp:** page.getByText(text, options)

```ts
// Tìm chính xác text
await page.getByText('Welcome back').click();

// Tìm text có chứa (substring)
await page.getByText('Welcome', { exact: false });

// Dùng regex
await page.getByText(/welcome/i); // case insensitive

// Kết hợp với các locator khác
await page.locator('div').getByText('Hello');
```

#### 2.4 page.getByLabel()

* Tìm input element thông qua text của **label** liên kết với nó.
* **Cú pháp**: page.getByLabel(text, options)
* Example:

```html
<!-- HTML -->
<label for="email">Email address</label>
<input id="email" type="email">
<label> "Password" <input type="password" /></label>
```

```ts
// Tìm input thông qua label
await page.getByLabel('Email address').fill('test@example.com');

// Tìm không chính xác (substring)
await page.getByLabel('Email', { exact: false }).fill('test@example.com');

// Tìm ô input được liên kết với label
await page.getByLabel('Password').fill('secret');
```

#### 2.5 page.getByPlaceholder()

* Dùng để tìm form input thông qua giá trị placeholder của element.
* **Cú pháp:** page.getByPlaceholder(text, options)

```ts
// Tìm chính xác placeholder
await page.getByPlaceholder('Enter your email').fill('test@example.com');

// Tìm không chính xác (substring)
await page.getByPlaceholder('email', { exact: false }).fill('test@example.com');

// Có thể dùng regex
await page.getByPlaceholder(/email/i).fill('test@example.com');
```

#### 2.6 page.getByTitle()

* Dùng để tìm element thông qua giá trị của attribute title.
* **Cú pháp:** page.getByTitle(text, options)

```html
<button title="Close">X</button>
```

```ts
await page.getByTitle('Close').click();

// Tìm không chính xác
await page.getByTitle('Close', { exact: false }).click();

// Dùng regex
await page.getByTitle(/close/i).click();
```

#### 2.7 page.getByAltText()

* Dùng để tìm element, thường là hình ảnh ```(<image>)```, thông qua giá trị của attribute alt.
* **Cú pháp:**  page.getByAltText(text, options)

```html
<img src="logo.png" alt="Company logo">
```

```ts
// Tìm chính xác
await page.getByAltText('Company logo');

// Tìm không chính xác
await page.getByAltText('logo', { exact: false });

// Dùng regex
await page.getByAltText(/logo/i);
```

#### 2.8 page.getByTestId()

* Dùng để tìm element thông qua Test ID, thường được định nghĩa bằng attribute data-testid trong HTML.
* **Cú pháp:** page.getByTestId(text, options)

```html
<button data-testid="directions">
    Directions
</button>
```

```ts
await page.getByTestId('directions').click();
```

---
