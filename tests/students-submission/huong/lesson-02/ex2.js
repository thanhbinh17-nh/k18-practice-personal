// Sửa sai:
let myName3 = "Alex"
myName3 = "Nagi"
console.log(myName3) // in ra giá trị của biến myName


// cách 1
const myName1 = "Alex"
const myName2 = "Nagi"
console.log(myName1) // in ra giá trị của biến myName1
console.log(myName2) // in ra giá trị của biến myName2

// cách 2:
const myName = ["Alex","Nagi"]
for (let i = 0; i < myName.length; i++) {
 console.log(myName[i])
}
