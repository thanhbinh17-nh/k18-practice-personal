### GIT Merge

#### Fast-forward merge
- Khi merge **không tạo ra commit merge**
- Xảy ra khi trên nhánh chính **không** có thay đổi nào kể từ khi tạo nhánh feature 

#### Three way merge
- Khi merge có tạo ra **commit merge**
- Xảy ra khi thực hiện merge branch feature vào branch chính nhưng lịch sử của 2 branch này có sự khác nhau 

### GIT Rebase
Đây là lệnh giúp cho nhánh hiện tại có lịch sử commit giống với nhánh được chỉ định (Giúp ko tạo ra commit merge khi thực hiện merge nhánh)
```
git rebase <Tên nhánh được chỉ định làm gốc>
```

### GIT Conflict
Là xung đột xảy ra khi 2 người ở hai nhánh khác nhau thực hiện sửa file tại cùng 1 vị trí và merge lại với nhau.

``` 
<<<<<<<<<<<<<<<<<<HEAD
a simple line
================
a new line
>>>>>>>>>>>>> feature/2
```
Quy trình xử lý conflict 
- Lựa chọn phiên bản code cần giữ
- Lưu và thực hiện commit code như thường 

### GIT Squash
Kỹ thuật gộp nhiều commit lại thành 1 commit duy nhất. Điều này giúp cho lịch sử commit trở nên gọn gàng hơn 

```
git rebase -i HEAD~<số commit>
```
#### Cách thao tác với giao diện VIM 
- Gõ ```i``` để vào chế độ insert
- Commit đầu tiên luôn luôn giữ nguyên ```pick```
- Commit nào muốn gộp vào thì thay bằng ```squash```
- Gõ ```ESC``` và viết ```:wq``` để hoàn thành khai báo commit rebase
- Sang màn tiếp theo, chọn tên cần giữ. Đồng thời, những commit message  ko cần có thể đùng ```#``` để comment lại tên -> ```:wq``` để hoàn thành squash

### CSS Selector 
Đây là cú pháp dùng để lựa chọn các phần tử HTML trong DOM, được sử dụng rộng rãi trong CSS styling. 

```
Tag: div
id: #registration 
class: .form
child: #parent > child
```

### Playwright selector
Đây là hệ thống locator tương tác trực tiếp với các phần tử trên web.

#### Một số locator thường dùng
```
await page.getByRole('button', {name: 'ABC' }).click();

await page.getByRole('link', {name: 'Learn more' }).click();

await page.getByText('Welcome', {exact: false });

await page.getByLabel().fill();

await page.getByPlaceholder();

await page.getByTitle();

await page.getByAltText()

await page.getByTextId()

```
