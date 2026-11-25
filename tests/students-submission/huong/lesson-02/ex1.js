const number = 12 //1. khai báo hằng số number có giá trị là 12
let name = "my number" //2. khai báo biến name có giá trị là "my number"
let isEven = false //3. khai báo biến isEven có giá trị là false

// kiểm tra nếu a là số chẵn thì gán giá trị true cho biến isEven
if (a % 2 === 0) {
  isEven = true
  console.log("isEven is: " + isEven)   // in ra giá trị của biến isEven
} 

const myName = ["Alex","Nagi"]
for (let i = 0; i < myName.length; i++) {
 console.log(myName[i])
}