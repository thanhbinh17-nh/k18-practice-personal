// const products = [
//     {name: 'iphone 15', price: 28000, category: 'phone', inStock: true},
//     {name: 'samsung S24', price: 24000, category: 'phone', inStock: false},
//     {name: 'iPad Pro', price: 35000, category: 'tablet', inStock: true},
//     {name: 'Marbook Air', price: 32000, category: 'laptop', inStock: true},
//     {name: 'AirPods', price: 40000, category: 'accessory', inStock: true}
//     ];
//     // Lọc sản phẩm còn hàng
//     const availableProducts = products.filter(product => product.inStock);
//     console.log("---------)");
//     console.log(availableProducts);
//     // Lọc sản phẩm có gía dưới 30000
//     const affordableProducts = products.filter(product => product.price < 30000);
//     console.log("---------)");
//     console.log(affordableProducts);

//     //Lọc nhiều điều kiện: Điện thoại còn hàng
//     const availablePhone = products.filter(product => 
//     product.category === 'phone' && product.inStock);
//     console.log("---------)");
//     console.log(availablePhone);

// // -------------
// const numbers = [1, 3, 5, 8, 2, 10, 7];
//     // Tìm số chẵn đầu tiên
//     const firstEven = numbers.find(num => num % 2 === 0);
//     console.log(firstEven);
//     // Tìm số lớn hơn 6
//     const greaterThanSix = numbers.find(num => num > 6);
//     console.log(greaterThanSix);
//     // Không tìm thấy
//     const negative = numbers.find(num => num < 0);
//     console.log(negative);    
// // -------------   
//  const users = [
//         {id: 101, name: 'An', role: 'Admin', active: true},
//         {id: 102, name: 'Bình', role: 'User', active: false},
//         {id: 103, name: 'Cường', role: 'User', active: true},
//         {id: 104, name: 'Dũng', role: 'Admin', active: true},
//     ];
//     // tìm user theo ID
//     const userId = 103;
//     const findUserId = users.find(u => u.id === userId);
//     console.log(findUserId);
//     // Tìm admin đầu tiên
//     const find1stAdmin = users.find(u => u.role === 'Admin');
//     console.log(find1stAdmin);
//     // Tìm user ko Active
//     const inActive = users.find(u => !u.active);
//     console.log(inActive)

//     // -----

// const numbers = [1, 2, 3, 4, 5];
// // Cách hoạt động từng bước
// const sum = numbers.reduce((accumulator, current) => {
//     console.log(`accumulator: ${accumulator}, current: ${current}`);
//     return accumulator + current;
// }, 0);
// console.log(sum) // Output: 15
// const cart = [
//     { product: 'Laptop', price: 200000000, quantity: 1 },
//     { product: 'Mouse', price: 300000, quantity: 2 },
//     { product: 'Keyboard', price: 800000, quantity: 1 },
//     { product: 'Monitor', price: 5000000, quantity: 2 },
// ]
// // Tính tổng tiền trong giỏ hàng
// const totalAmount = cart.reduce((total, item) => {
//     console.log(`total: ${total}, item: ${item.quantity}`);
//     return total + (item.price * item.quantity);
// }, 0);
// console.log("Tổng tiền: " + totalAmount);

// // Tính tổng số lượng sản phẩm
// const totalQty = cart.reduce((total, item) => {
//     console.log(`total: ${total}, item: ${item.quantity}`);
//     return total + item.quantity;
// }, 0);
// console.log("Tổng Qty: " + totalQty)

// const numbers = [1, 3, 5, 7, 8, 9];

// // kiểm tra xem có số chẵn hay không
// const hasEven = numbers.some(num => num % 2 === 0);
// console.log(hasEven);

// // kiểm tra xem có số lớn hơn 10 ko
// const greaterThan10 = numbers.some(num => num > 10);
// console.log(greaterThan10);

// // Dừng ngay khi tìm thấy
// const hasEvenWithLog = numbers.some(num => {
//     console.log(`checking: ${num}`);
//     return num % 2 === 0;
// })
// const user = {
//     name: 'Nguyen Van A',
//     roles: ['user', 'editor']
// };
// const adminRoles = ['admin', 'super admin'];
// const editorRoles = ['editor', 'admin'];

// // Kiểm tra user có quyền editor không
// const canEditor = user.roles.some(role => editorRoles.includes(role));
// console.log(canEditor);

// // Kiểm tra user có quyền admin không
// const canAdmin = user.roles.some(role => adminRoles.includes(role));
// console.log(canAdmin);

// // hàm tìm kiếm tổng quát
// function hasPermission(userRole, requiredRole) {
//     return userRole.some(role => requiredRole.includes(role));
// };
// console.log(hasPermission(user.roles, editorRoles)); // true

// const numbers = [2, 4, 6, 8, 10];
// //kiểm tra tất cả là số chẵn
// const allEven = numbers.every(num => num % 2 === 0);
// console.log(allEven);

// // kiểm tra tất cả lớn hơn 0
// const positive = numbers.every(num => num > 0);
// console.log(positive);

// //Kiểm tra tất cả lớn hơn 5
// const greaterThan5 = numbers.every(num => num > 5);
// console.log(greaterThan5);

// //Dừng ngay khi gặp false (tất cả < 5)
// const checkWithLog = numbers.every(num => {
//     console.log(`checking: ${num}`);
//         return num < 5;
//     });
//     console.log(checkWithLog);

    // const orderItems = [
    // { product: 'Laptop', quantity: 1, inStock: 5, price: 200000000},
    // { product: 'AirPod', quantity: 2, inStock: 10, price: 4000000},
    // { product: 'Case', quantity: 2, inStock: 20, price: 50000},
    // ]
    // //Tất cả sản phẩm còn đủ hàng không
    // const available = orderItems.every(order => order.inStock > 0);
    // console.log(available);
    // //Tất cả sản phẩm có giá hợp lệ không
    // const allValidPrice = orderItems.every(order => order.price > 0);
    //     console.log(allValidPrice);
    // // Kiểm tra giới hạn số lương (max 10 mỗi sản phẩm)
    // const withinQuantityLimit = orderItems.every(order => order.quantity < 10);
    // console.log(withinQuantityLimit);
    // // Tổng hợp validation
    // function canPlaceOrder (items) {
    //     return items.every(item =>
    //         item.inStock >= item.quantity &&
    //         item.price > 0 &&
    //         item.quantity <= 10
    //     );
    // }
    // console.log(canPlaceOrder(orderItems));
    // Function Declaration (khai báo hàm)
//     function add1(a,b) {
//         return a + b;
//     }
// //Function Expression (biểu thức hàm)
//     const add2 = function(a, b) {
//         return a + b;
//     }
// // so sánh cách gọi: cả 2 đều giống nhau
// console.log(add1(1, 3));   
// console.log(add2(1, 3));   
// 1. Khai báo hàm có tham số là name, trả về chuỗi Hello <name>
const printName = (name) => {
    console.log(`Hello ${name}`);
}
printName (`RoseNguyen`);
// 2. Khai báo hàm có tham số price, quantity, discount. Trả về giá trị, biết giá trị = price * quantity - discount
const totalPrice = (price, quantity, discount) => {
    return price * quantity - discount;
}
console.log(`Total Price is ${totalPrice(50000, 2, 1000)}`);