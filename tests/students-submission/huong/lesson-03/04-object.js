//1. Taọ 1 Object car, in ra năm sản xuất xe
const car = {
    make: "Toyota",
    model: "Corolla",
    year: 2021
};
console.log(car.year)

//2. Tạo object person, in ra tên đường của người này
let person = {
    name: "Huong",
    address: {
        street: "Lê Độ",
        city: "Đà Nẵng",
        country: "Việt Nam"
    }
}
console.log(person.address.street)

//3. Tạo object student, truy cập đến điểm môn Toán sử dụng []
let student = {
    name: "Huong",
    grades: {
        math: 9,
        english: 8
    }
}
console.log(student["grades"]["math"])

//4. Tạo object settings, thay đổi volume và in ra object mới
let settings = {
    volume: "Low",
    brightness: "10%"
};
settings.volume = "Medium";
console.log(settings)

//5. Tạo object bike, thêm thuộc tính color
let bike = {
    make: "Honda",
    model: "YZ-K15"
};
bike.color = "red";
console.log(bike)

//6. Taọ object employee, xóa thuộc tính age
let employee = {
    name: "Huong",
    age: 20
};
delete employee.age
console.log(employee)

//7. Biến school, class là thuộc tính,  giá trị thuộc tính là mảng chứa tên học sinh
const school = {
    classA: ["An", "Bình", "Châu"],
    classB: ["Đào", "Hương", "Giang"]
}