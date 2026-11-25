//1. Tính tổng từ 1 đến 100: 
// Tổng từ 1 đến n = n*(n+1)/2
function tinhTong (n) {
const tong = n*(n+1)/2
return tong 
};
console.log(tinhTong(100))

//2. In ra bảng cửu chương từ 2-9
function bangCuuChuong (m) {
    for (let i = 1; i < 10; i++ ) {
        let tich = m * i;
        console.log(`${m} * ${i} = ${tich}`);
    }
};
// bangCuuChuong(2)
// bangCuuChuong(3)        
// bangCuuChuong(4)
// bangCuuChuong(5)
// bangCuuChuong(6)
// bangCuuChuong(7)
// bangCuuChuong(8)
// bangCuuChuong(9)

// 3. Tao mảng chứa các số lẻ từ 1 đến 99
arraySoLe = []
for (i = 1; i < 100; i++) {
    if (i%2===1) {
        arraySoLe.push(i)
    };
}
console.log(arraySoLe)

// 4. Tạo ra 10 Email dưa trên tên người dùng và số thứ tự
let user = 'RoseNguyen'
for (i=1; i < 11; i++){
    console.log(user + i + '@gmail.com')
}

// 5. Tính doanh thu của 12 tháng trong năm dựa trên mảng doanh thu đã cho và in ra tổng doanh thu
let doanhThu = [
    {"month": 1, "total": 50 },
    {"month": 2, "total": 100 },
    {"month": 3, "total": 150 },
    {"month": 4, "total": 200 },
    {"month": 5, "total": 250 },
    {"month": 6, "total": 300 },
    {"month": 7, "total": 350 },
    {"month": 8, "total": 400 },
    {"month": 9, "total": 450 },
    {"month": 10, "total": 500 },
    {"month": 11, "total": 550 },
    {"month": 12, "total": 600 }
]
let sum = 0
for (i = 1; i < doanhThu.length; i ++){
    sum += doanhThu[i].total
};
console.log("Tổng doanh thu:" +sum)