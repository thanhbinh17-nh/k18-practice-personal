### GIT

- **Remote**: là danh sách repository được lưu trữ ở máy chủ từ xa, cho phép cộng tác với người khác
    - Mỗi remote được định danh bằng 1 tên ngắn gọn và liên kết đến 1 URL 

        ``` git remote add origin <URL> ```
- **Clone**: Là hành động lấy code từ 1 repo có sẵn về máy tính cá nhân (chỉ cần làm 1 lần)
```
git clone <Link repo> 

Có thể đặt lại tên cho thư mục clone

git clone <Link repo> <Tên mới>

```
- **Push**: là hành động đưa code từ vùng repository ở local của 1 nhánh cụ thể lên trên remote
```
git push origin main
```
- **Pull**: là hành động cập nhật code mới nhất của 1 nhánh trên remote về nhánh hiện tại ở local 
```
git pull origin main
```

-**Stash**: lưu trữ các thay đổi hiện tại ở vùng staging sang 1 vùng nhớ tạm
```
git stash save
```
Để lấy lại công việc 
```
git stash pop
```
### JAVASCRIPT

**Class**: Là một bản thiết kế để tạo ra các object có cùng đặc điểm và hành vi 
Cấu trúc của 1 class
```
Class <Ten class> {
//Constructor - hàm khởi tạo
constructor (name,grade){
    this.name = name
    this.grade = grade
    }
//Method: hàm định nghĩa các hành vi của object
}
