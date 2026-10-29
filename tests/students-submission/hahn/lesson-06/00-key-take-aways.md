Lesson 6
GIT
Git clone <repo link>: clone 1 repo về máy

2 Repo link types:
- Https (public repo)
- SSH (private repo)
Nên clone hết = SSH
Đổi tên repo: Git clone <repo link> <tên mới>

git push origin1 <tên nhánh>: push lên github/gitlab
git push bitbucket origin2 < tên nhánh>: push lên bitbucket

Thêm nhánh remote
git remote add personal <ssh link>

Đưa code từ vùng repo ở local lên remote
git push <remote name> <branch name>
Vd: git push origin main

Lấy code từ 1 nhánh cụ thể về local
git pull <remote name> <branch name> 
Vd: git pull origin name


Lưu thay đổi về vùng nhớ tạm
git stash save + <tên stash>: lưu lại và đặt tên stash
để lấy lại công việc đã stash save từ trc:
git stash pop

git stash -u: bỏ file mới vừa làm ra

Git merge request
Pull request
Title: feat: add example file
Description: what u did
Reviewer: mentor
Assignee: me

Convention tên branch <type>/<short-desc>
eg: feat/lesson-05 : tính năng mới
fix/… : sửa lỗi
chore/… : thay đổi lặt vặt (syntax)
conf/… : thay đổi config

JAVASCRIPT

Class: khai báo kiểu dữ liệu, tạo ra các objects có cùng đặc điểm và hành vi
- Tái sử dụng code, tăng tính linh hoạt