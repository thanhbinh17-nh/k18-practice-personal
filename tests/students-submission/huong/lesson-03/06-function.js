// 1. Viết hàm multiply nhận 2 tham số a và b, in ra kết quả nhân của chúng. Gọi hàm với 2 cặp giá trị khác nhau.
function  multiply (a, b) {
    product = a * b;
    console.log("a * b = " + product);
}
multiply (2, 3);
multiply (15, 5);

// 2. Viết hàm findMin nhận 3 tham số a, b, c trả về giá trị nhỏ nhất. Gọi hàm và in ra kết quả với 2 bộ số khác nhau.
function findMin (d, e, f) {
    let min = Math.min(d, e, f);
    console.log ("Giá trị nhỏ nhất là:" + min);
    return min;
}

findMin (43,54,77);
findMin (12, 5, 9);

// 3. Hàm getTopStudents
const students = [
  {name: 'Alex', score: 10},  
  {name: 'Mia', score: 9}, 
  {name: 'Sam', score: 7}, 
  {name: 'Tino', score: 5},
  {name: 'Susan', score: 8},
  {name: 'Rose', score: 10}
]
function getTopStudents (students, therehold) {
    let topStudents = [];
    for (let i = 0; i < students.length; i ++){
        if (students[i].score >= therehold) {
           topStudents.push(students[i].name);
        };
    };
     console.log("Top students: " + topStudents);
     return topStudents;
}
getTopStudents (students, 8);

//4. Viet ham calculateInterest 
function calculateInterest ( principal, rate, years) {
  total = principal * (1 + rate * years);
    //conssole.log ("Tổng số tiền gốc và lãi sau " + years + " năm là: " + total);
    console.log("Tổng số tiền gốc và lãi sau " + years + " năm là: " + total);
    return total;
}
calculateInterest (20000, 0.05, 3)