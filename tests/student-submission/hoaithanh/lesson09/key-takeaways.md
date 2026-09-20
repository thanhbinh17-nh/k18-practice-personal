# Lesson 9: Git & CSS Selector - Playwright Selector
## I. Git
### 1. Merge
#### 1.1 Khái niệm
- Merge code: gộp code từ nhánh A vào nhánh B
    ```
    git checkout -b hoaithanh
    git add .
    git commit -m"feat: hoaithanh"
    git checkout main
    git merge hoaithanh
    ```
- File ở nhánh mới được merge vào nhánh chính
- Note: sau khi merge nên xoá nhánh cho đỡ lộn xộn
#### 1.2 Merge Strategy
- Fast-forward merge:
    + Khi merge **không tạo ra commit merge**
    + Xảy ra khi **không có thay đổi nào trên nhánh chính** kể từ lúc tạo nhánh feature
- Three way merge
    + Khi merge **có tạo ra commit merge**
    + Xảy ra khi merge featur branch vào branch chính mà lịch sử của 2 branch này khác nhau
    ```
    git branch thanhphan
    git branch amilyphan
    git checkout amilyphan
        // create file amily.txt
    git add .
    git commit -m"add file amily"
    git checkout main
    git merge amilyphan
    git checkout thanhphan
        // create file thanh.txt
    git add .
    git commit -m"add file thanh"    
    git checkout main
    git merge thanhphan
        // VIM
        // 1. EST (thoát chế độ edit -> vào bảng điều khiển)
        // 2. :wq (write and quit)
        // 3. Enter
    git log
        - merge branch thanhphan (sinh ra lúc merge có lịch sử khác nhau)
        - add file thanhphan
        - add file amilyphan
    ```
- Cách để không xảy ra một commit dư:
    + Ở nhánh sau phải cập nhật branch từ base branch
    `git rebase <tên nhánh>`
    + Đứng ở nhánh merge rebase từ nhánh chính vào
    ```
    git branch thanhthanh
    git branch phanphan
    git checkout thanhthanh
        // create file thanh1 + thanh2
    git add .
    git commit -m"add file thanhthanh"
    git checkout main
    git merge thanhthanh
    git checkout phanphan
    git rebase main
        // create file phan1 + phan2
    git add .
    git commit -m"add file phanphan"
    git checkout main
    git merge phanphan
    ```
    => Không sinh ra commit dư do lịch sử khác nhau
- Gom commit **Squash**
    + `git rebase -i HEAD~<số commit>`
    ```
    EX: 3 commit
        - them testcase 1: step1
        - them testcase 1: step2
        - them testcase 1: step3
    
    git rebase -i HEAD~3
    
    pick commit 1
    pick commit 2
    pick commit 3

        1. Nhấn i: insert
        2. Change "pick" to "s"
            EX: 
            pick commit 1
            s commit 2
            s commit 3
        3. ESC
        4. :wq
    ```
### 2. Conflict
#### Khái niệm
- Là xung đột
- Xảy ra khi hai người cùng sửa một file sau đó merge vào với nhau
    ```
    git branch lyly
    git branch mimi
    git checkout lyly
        // Update file amily.txt
    git add .
    git commit -m"update file amily"
    git checkout mimi
        // Update file amily.txt
    git add .
    git commit -m"update file amily"
    git checkout main
    git merge lyly
    git merge mimi
        // amily.txt
        <<<<<<< HEAD (curent change)
        lylylyly
        =======
        mimimimi
        >>>>>>> mimi (incoming change)
    
        // Xoá các ký tự "<" "=" ">"
    git add .
    git commit -m"resolve conflict"
    git log
        - resolve confict (main branch)
        - update file amily (mimi branch)
        - update file amily (lyly branch)
    ```
## II. Playwight
### 1. CSS Selector
- Cú pháp ngắn gọn hơn
- Không sử dụng được cho các case phức tạp: contain text
- CSS selector có hiệu năng tốt hơn, select nhanh hơn, đỡ tốn tài nguyên hơn
- [CSS Selector Cheatsheet](https://appletree.or.kr/quick_reference_cards/CSS/CSS%20selectors%20cheatsheet.pdf)

### 2. Playwright Selector
#### Playwright locator
- page.getByRole()
- page.getByText()
- page.getByLable()
- page.getByPlaceHolder() (chỉ dẫn gợi ý trong textbox)
- page.getByAltText() (file img)
- page.getByTitle()
- page.getByTestId()
#### page.getByRole(): tìm element theo ARIA
- Các role phổ biến
    + button
    + link
    + textbox
    + checkbox
    + radio
    + heading
    + listitem (mục trong danh sách)
#### page.getByText(): Tìm element theo text hiển thịtrên trang
- page.getByText(text, otions)
#### page.getByLable(): Tìm input element thông qua text của `<lable>` liên kết với nó
- page.getByLable(text, options)