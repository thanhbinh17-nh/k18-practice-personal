**GIT**

- Merge: gộp nhiều nhánh làm việc vào chung, ví dụ gộp nhánh A vào nhánh B
- Squash: gom nhiều commit nhỏ lẻ vào chung
  - Cú pháp: **git rebase -i HEAD~{soluong commit}**
  - Ví dụ: **git rebase -i HEAD~3**
  - Sau khi gõ câu lệnh trên sẽ vào giao diện squansh VIM => gõ **i** để vào chế độ _INSERT_
  - Commit đầu tiên luôn phải giữ nguyên _pick_
  - Commit nào muốn gộp vào, đổi thành "s" hoặc "squash"
  - Gõ phím ESC => :wq để hoàn thành việc khai báo các commit rebase
  - Sang màn hình kế tiếp chỉnh sửa commit message
    - Comment các message ko cần lại = # ở đầu, chỉnh sửa lại message nếu cần thiết => gõ :wq
- Merge strategy:
  - Khi merge ko tạo ra commit merge trong trường hợp ko có thay đổi nào trên nhánh chính kể từ lúc tạo nhánh feature => **Fast-forward merge**
  - Khi merge có tạo ra commit merge trong trường hợp merge feature branch vào branch chính mà lịch sử của branch đã có sự khác nhau => **Three way merge**
- Conflict: là xung đột xảy ra khi 2 người cùng sửa 1 file sau đó merge vào với nhau
- Rebase: dùng để thay đổi base của branch, giúp tạo ra lịch sử commit tuyển tính và sạch sẽ hơn.
  - Check out ra branch A để làm việc. Sau đó branch main có update thay đổi so với lúc mình checkout ra nhánh feature thì khi mình muốn push code của nhánh feature vào nhánh main phải rebase update những thay đổi ở nhánh main vào nhánh feature của mình trước rồi mới push nhánh của mình lên.
  - Câu lệnh: **git rebase <branch_name>**

**SELECTOR**

- CSS selector: cú pháp dùng để select các phần tử HTML trong DOM, được sử dụng trong CSS styling
- CSS cú pháp ngắn gọn, hiệu năng cao hơn XPath
- CSS có hạn chế là những phần tử khó không thể dùng CSS Selector được, bắt buộc phải dùng XPath.
- Playwright selector: hệ thống locator mạnh mẽ và linh hoạt của playwright để tìm và tương tác với các phần tử trên trang web.
  - Tham khảo ở đây: https://playwright.dev/docs/locators#assert-all-text-in-a-list
