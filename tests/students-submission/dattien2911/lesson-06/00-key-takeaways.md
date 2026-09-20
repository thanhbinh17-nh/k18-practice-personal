git clone <url>
lấy code từ repo về local

git clone <url> <new_name>
clone project về và đổi tên thành <new_name>

git push origin <branch_name>
push code lên nhánh <branch_name> của remote repository (origin)
origin: tên remote
cmd thêm remote mới:
git remote add <tên> <URL>

git pull origin main:
pull code mới nhất từ repo về local
note: nhớ checkout sang đúng branch rồi mới pull để lấy code mới nhất từ nhánh đó về

Stashing: lưu tạm code trước khi chuyển nhánh
git stash
cmd lấy lại code đã lưu:
git stash pop
cmd lưu tạm cả file:
git stash -u
git stash list: hiển thị danh sách các stash hiện có
git stash pop <stash>: lấy stash trong list
git stash save "name": lưu stash theo name


git convention:
feat: new feature
fix: fix issue
conf: thay đổi config
chore: thay đổi lặt vặt (xoá file k dùng, đổi tên file...)


class:

class className{
    //properties
    //constructor
    //method
}

example: 
class student{
    //properties
    name;
    role;
    //constructor
    constructor(name, role) {
        this.name = name
        this.role = role
    }
    printName(){
        console.log(`Student name ${this.name}`)
    }
}

const newStudent = new student("Dat", "student");
console.log(newStudent)
newStudent.printName();

