# I. Scope of a variable (Phạm vi của biến) - 3
- Block Scope (Khối)
- Function Scope (Hàm)
- Global (Toàn cục)

## 1. Block Scope
- Block Scope: Biến được khai báo trong {}
    -- var: không bị giới hạn bởi {}
    -- let/const: bị giới hạn bởi {}, nếu gọi ngoài {} sẽ undefined

e.g:.
if (true) {
    var varVariable = "var không có block scope";
    let letVariable = "let có block scope";
    const constVariable = "const có block scope"
}
console.log (varVariable); //OK - var không bị giới hạn bởi block
console.log (letVariable); // Error - letVariable is not defined 
console.log (constVariable) // Error - constVariable is not defined 

## 2. Function Scope:
- Function scope: Biến đươc khai báo trong 1 hàm
    -- var/let/const nằm ngoài hàm sẽ undifined
    e.g:.
    function myFunction () {
        var functionScoped = "Chỉ có thể truy cập trong hàm này";
        let alsoFunctionScope = "Tương tự";
        console.log (functionScoped) // OK
    }
   console.log (alsoFunctionScope) // Error: alsoFunctionScope is not underfined

### 3. Global:
    -- Global: biến được khai báo ở 1 dòng code tự do, không nằm trong khối or hàm
    e.g:
    var globalVar = "Tôi là biến toàn cục";
    let globalLet = "Tôi cũng là biến toàn cục";
    function testFunction () {
        console.log (globalVar); //Truy cập được
        console.log (globalLet); //Truy cập được
    }

# II. Javascript - break and continue 
## 1. Break
    -- `Break` dùng để thoát HOÀN TOÀN khỏi vòng lặp ngay lặp tức
    e.g: 
    Tìm phần tử đầu tiên
    const numbers = [1, 3, 8, 7, 9, 11]
    let firstEven = null;
    for (let i = 0; i < numbers.length; i++) {
        const num = numbers[i];
        if (num % 2 === 0) {
            firstEven = num 
            break; // dừng ngay khi tìm thấy
        }
        console.log (`So ${num} khong phải so chan`);
    }
        console.log (`So chan dau tien la: ${firstEven}`);

## 2. Continue
    -- `Continue` : bỏ qua phần còn lại của vòng lặp hiện tại và chuyển sang vòng lặp tiếp theo
    e.g1: 
    for (let i = 0; i <= 10; i++){
        if (i % 2 === 0) {
            continue; // Bỏ qua số chẵn
        }
        console.log(i);
    }

    e.g2:
    const scores = [85, 92, 78, 96, 60, 99, 77, 60];
    for (let i = 0; i < scores.length; i++) {
        const score = scores[i];
        if (score < 80) {    
            continue; // bỏ qua score < 80
        }
        console.log(score);
    }

# III Javascript - Câu điều kiện nâng cao
## 1. if ... else
    -- if ... else: thực thi code khác nhau cho trường hợp true/false
    e.g:
    let score = 75  ;
    if (score >= 60) {
        console.log("Bạn đã qua môn");  
    }
    else {
        console.log("Bạn cần học lại");
    }

## 2. if ... else ... if
    -- if ... else ... if: kiểm tra nhiều điều kiện theo thứ tự
    e.g:
    let score = 85;
    if (score > 90) {
        console.log ("Xuất sắc");
    } else if (score > 80) {
        console.log ("Giỏi");
    } else if (score > 70) {
        console.log("Khá");
    } else if (score > 60) {
        console.log("Trung Bình");
    } else {
         console.log("Yếu");
    }    

### 3. Ternary Operator (Toán tử điều kiện)
    -- cách viết ngắn gọn cho if ... else
    e.g1: 
    let age = 20;
    let status = (age >= 18) ? "Người lớn" : "Trẻ Em";
    console.log (status);

    Có thể lồng nhau
    e.g2:
    let score = 75;
    let grade = score >= 90 ? "A" :
                score >= 80 ? "B" :
                score >= 70 ? "C" :
                score >= 60 ? "D" : "F";

# IV JavaScript - Vòng lặp nâng cao
## 1. for ... in loop 
    -- Dùng để duyệt qua các thuộc tính (properties) của một object 
    for (let key in object)

    e.g:
    const person = {
        name: "John",
        age: 36,
        city: "DaNang"
    };
    for (let key in person) {
        console.log(key + ":" + person[key]);
    }

## 2. forEach method 
    -- method của Array để thực thi 1 func cho mỗi phần tử. Không thể dùng `break` hoặc `contine`  -> lỗi illegal 

    e.g:
    const numbers = [1, 2, 3, 4, 5];
    numbers.forEach(function(value){
        console.log(value);
    } )

# V. JavaScript - Utils function
    -- Utils = Utilities (tiện ích) 
        - String Utils
        - Array Utils 
## 1. String Utils
    - trim: bỏ khoảng trắng
    - toUpperCase, toLowerCase: chuyển đổi Hoa và thường
    - includes: check CHUỖI có hàm con ko: trả về true or false  
    - spit: cắt chuỗi: trả về chuỗi
    - replace: thay thế chuỗi con = chuỗi con khác ("thay cái này", "bằng cái này")
### a. trim
    -- trim()
    -- trimStart()
    -- trimEnd()

    e.g:
    let text = "  Hello World.  "
    console.log(text.trim());
    console.log(text.trimStart());
    console.log(text.trimEnd());        
### b. toUpperCase, toLowerCase
    e.g:
    str = "JavaScript";
    console.log(str.toUpperCase());
    console.log(str.toLowerCase());

### c. includes
    e.g:
   let text = "Hello World";
   console.log(text.includes("World")); //True
   console.log(text.includes("world")); //false

### d. split
    e.g1.:
    let text = "Hello World Javascript";
    console.log(text.split(" "));  
    //['Hello', 'World', 'Javascript']
    //0: "Hello"
    //1: "World"
    //2: "Javascript"
    //length: 3

    e.g2:
    let text = "rosenguyen@gmail.com";
    console.log(text.split("@"))
    // ['rosenguyen', 'gmail.com']
### e. Replace
    -- replace("old", "new")
    e.g:
    let text = "Hello World";
    console.log(text.replace("World", "JavaScript"))
    // -> Hello JavaScript


reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String

## 2. Arrray Utils
    -- THÊM phần từ vào mảng: push, unshift, splice
    -- XÓA phần tử khoải mảng: pop, shift, splice
    -- TÌM KIẾM: find, filter
    -- BIẾN ĐỔI mảng: map
    -- SẮP XẾP mảng: sort: sắp xếp các phần tử trong mảng theo thứ tự (mặc định là aphabet/tăng dần). Thay đổi mảng gố
    -- reduce: Duyệt mảng và tích luỹ thành 1 giá trị duy nhất
    -- some: kiểm tra xem có ít nhất một phần tử trong mảng thỏa điều kiện hay ko, trả về true/false
    -- every: kiểm tra xem tất cả các phần tử trong mảng thỏa mãn điều kiện hay không, trả về true/false
 


### THÊM - push, unshift, splice
    -- push(<phần tử>): THÊM vào CUỐI
    -- unshift(<phần tử>): THÊM vào ĐẦU
    -- splice(<Vị trí>, <số phần tử cần xóa>, <phần tử cần thêm vào>): THÊM vào GIỮA

    e.g1.: push
    let arr = [1, 2, 3]
    arr.push(4); // [1, 2, 3, 4]
    console.log(arr);

    e.g2: push - thêm nhiều phần tử vào mảng
    const fruits = ['apple', 'banana'];
    fruits.push('grape', 'mango');
    console.log(fruits);

    e.g3: unshift
    arr.unshift(0); // [0, 1, 2, 3,4]
    console.log(arr);

    e.g4: splice
    arr.splice(2,0,1.5) // [0, 1, 1.5, 2, 3,4]
    console.log(arr);

### XÓA - pop, shift, splice
    -- pop(): XÓA ở CUỐI
    -- shift(): XÓA ở đầu
    -- splice(<Vị trí>, <số phần tử cần xóa>): XÓA vị trí BẤT KÌ
    e.g1: pop
    let arr = [1, 2, 3, 4, 5];
    arr.pop();
    console.log(arr); // [1, 2, 3, 4]

    // Pop từ mảng rỗng
    const empty = [];
    const result = empty.pop();
    console.log(empty); //[]
    console.log(result); //undefined

    e.g2: shift
    arr.shift();
    console.log(arr); //[2, 3, 4]
     // shift từ mảng rỗng
    const empty = [];
    const result = empty.shift();
    console.log(empty); //[]
    console.log(result); //undefined


    e.g3: 
    arr.splice(1,2);
    console.log(arr); //[2]

### TÌM KIẾM - find, filter
#### -- find(): trả về phần tử đầu tiên hợp lệ và dừng luôn
    e.g1:
    const numbers = [5, 12, 8, 130, 40];
    let first = numbers.find(num => num > 10);
    console.log(first);

    e.g2:
    const numbers = [1, 3, 5, 8, 2, 10, 7];
    // Tìm số chẵn đầu tiên
    const firstEven = numbers.find(num => num % 2 === 0);
    console.log(firstEven); // 8
    // Tìm số lớn hơn 6
    const greaterThanSix = numbers.find(num => num > 6);
    console.log(greaterThanSix);  // 8 (dừng ngay khi tìm thấy)
    // Không tìm thấy
    const negative = find.numbers(num => num < 0);
    console.log(negative);  // undefined

    e.g3: kết hợp nhiều điều kiện
    const users = [
        {id: 101, name: 'An', role: 'Admin', active: true},
        {id: 102, name: 'Bình', role: 'User', active: false},
        {id: 103, name: 'Cường', role: 'User', active: true},
        {id: 104, name: 'Dũng', role: 'Admin', active: true},
    ];
    // tìm user theo ID
    const userId = 103;
    const findUserId = users.find(u => u.id === userId);
    console.log(findUserId);
    // Tìm admin đầu tiên
    const find1stAdmin = users.find(u => u.role === 'Admin');
    console.log(find1stAdmin);
    // Tìm user ko Active
    const inActive = users.find(u => !u.active);
    console.log(inActive)



#### -- filter(): trả về tất cả các phần tử hợp lệ
    e.g1:
    const numbers = [5, 12, 8, 130, 40];
    let all = numbers.filter(num => num > 10);
    console.log(all)

    e.g2: 
    const products = [
    {name: 'iphone 15', price: 28000, category: 'phone', inStock: true},
    {name: 'samsung S24', price: 24000, category: 'phone', inStock: false},
    {name: 'iPad Pro', price: 35000, category: 'tablet', inStock: true},
    {name: 'Marbook Air', price: 32000, category: 'laptop', inStock: true},
    {name: 'AirPods', price: 40000, category: 'accessory', inStock: true}
    ];
    // Lọc sản phẩm còn hàng
    const availableProducts = products.filter(product => product.inStock);
    console.log(availableProducts);
    // Lọc sản phẩm có gía dưới 30000
    const affordableProducts = products.filter(product => products.price < 30000);
    console.log(affordableProducts);
    //Lọc nhiều điều kiện: Điện thoại còn hàng
    const availablePhone = products.filter(product => 
    products.category === 'phone' && products.inStock);
    console.log(availablePhone);


### BIẾN ĐỔI MẢNG - map
    -- Tạo mảng mới = cách áp dụng 1 hàm lên từng phần tử của mảng -> trả về mảng mới với cùng độ dài
    const newArray = oldArray.map(item => {
    return somethingNew;
});

    e.g1:
    const numbers = [1, 2, 3, 4, 5];
    let doubled = numbers.map(num => num*2);
    console.log(doubled); //[2, 4, 6, 8, 10]

    e.g2.:
    Biến đổi từ mảng thành mảng object
    const students = ['An', 'Binh', 'Cuong']
    const studentList = students.map((name, index) => 
    ({
        id: index + 1,
        name: name,
        code: `SV00${index + 1}`
    }))
    console.log(studentList)        
     {id: 1, name: 'An', code: 'SV001'}
    {id: 2, name: 'Binh', code: 'SV002'} 
    {id: 3, name: 'Cuong', code: 'SV003'}

### SẮP XẾP MẢNG
    -- sort(a, b): sắp xếp lại mảng theo thứ tự ASC or DESC. Sắp xếp các phần tử trong mảng theo thứ tự (mặc định là aphabet/tăng dần). THAY ĐỔI mảng gốc

        => a - b
           So sánh từng cặp phần tử a và b
           ÂM (a - b < 0): a ĐỨNG TRƯỚC b
           DƯƠNG (a - b > 0): a ĐỨNG SAU b
           0 : GIỮ NGUYÊN thứ tự

    e.g1: 
    let numbers = [40, 100, 5, 10, 25, 3];    
    numbers.sort((a,b) => a - ff); 
    console.log(numbers); // bé đến lớn
    numbers.sort((a, b) => b - a);
    console.log(numbers); // lớn đến bé

    e.g2:
    // sort chuỗi
    const fruits = ['banana', 'apple', 'organce', 'grape'];
    fruits.sort();
    console.log(fruits);    //(4) ['apple', 'banana', 'grape', 'organce']

    // Bug phổ biến: SORT không đúng theo mặc định
    const numbers = [10, 5, 40, 25, 1000, 1]
    numbers.sort();
    console.log(numbers); //[1, 10, 1000, 25, 40, 5] - SAI

    // CÁCH ĐÚNG: dùng compare function
    const numbers2 = [10, 5, 40, 25, 1000, 1];
    numbers2.sort((a, b) => a - b); // tăng dần
    console.log(numbers2); // [1, 5, 10, 25, 40, 1000] - ĐÚNG
    
### reduce 
    -- Duyệt qua mảng và tích lũy các phần tử thành một giá trị duy nhất (số, chuỗi, object, ...) dựa trên hàm callback
    cú pháp: 
    array.reduce((accumulator, current) => {
    return ...;
}, initialValue);

    e.g1:
    const numbers = [1, 2, 3, 4, 5];
    // Cách hoạt động từng bước
    const sum = numbers.reduce((accumulator, current) => {
        console.log(`accumulator: ${accumulator}, current: ${current});
        return accumulator + current;
    },0); 

    e.g2:
  const cart = [
    { product: 'Laptop', price: 200000000, quantity: 1 },
    { product: 'Mouse', price: 300000, quantity: 2 },
    { product: 'Keyboard', price: 800000, quantity: 1 },
    { product: 'Monitor', price: 5000000, quantity: 2 },
    ]
    // Tính tổng tiền trong giỏ hàng
    const totalAmount = cart.reduce((total, item) => {
        console.log(`total: ${total}, item: ${item.quantity}`);
        return total + (item.price * item.quantity);
    }, 0);
    console.log("Tổng tiền: " + totalAmount);

    // Tính tổng số lượng sản phẩm
    const totalQty = cart.reduce((total, item) => {
        console.log(`total: ${total}, item: ${item.quantity}`);
        return total + item.quantity;
    }, 0);
    console.log("Tổng Qty: " + totalQty)

 ### some
    -- Kiểm tra xem có ít nhất một phần tử trong mảng thỏa mãn điều kiện hay ko, trả về true/false

    e.g1: 
    const numbers = [1, 3, 5, 7, 8, 9];

    // kiểm tra xem có số chẵn hay không
    const hasEven = numbers.some(num => num % 2 === 0);
    console.log(hasEven);

    // kiểm tra xem có số lớn hơn 10 ko
    const greaterThan10 = numbers.some(num => num > 10);
    console.log(greaterThan10);

    // Dừng ngay khi tìm thấy
    const hasEvenWithLog = numbers.some(num => {
        console.log(`checking: ${num}`);
        return num % 2 === 0;
    })

    e.g2:
    const user = {
    name: 'Nguyen Van A',
    roles: ['user', 'editor']
    };
    const adminRoles = ['admin', 'super admin'];
    const editorRoles = ['editor', 'admin'];

    // Kiểm tra user có quyền editor không
    const canEditor = user.roles.some(role => editorRoles.includes(role));
    console.log(canEditor);

    // Kiểm tra user có quyền admin không
    const canAdmin = user.roles.some(role => adminRoles.includes(role));
    console.log(canAdmin);

    // hàm tìm kiếm tổng quát
    function hasPermission(userRole, requiredRole) {
        return userRole.some(role => requiredRole.includes(role));
    };
    console.log(hasPermission(user.roles, editorRoles)); // true

### every
    -- kiểm tra ALL phần tử -> true/false
    e.g1:
    const numbers = [2, 4, 6, 8, 10];
    //kiểm tra tất cả là số chẵn
    const allEven = numbers.every(num => num % 2 === 0);
    console.log(allEven);
    
    // kiểm tra tất cả lớn hơn 0
    const positive = numbers.every(num => num >0);
    console.log(positive);

    //Kiểm tra tất cả lớn hơn 5
    const greaterThan5 = numbers.every(num => num > 5);
    console.log(greaterThan5);

    //Dừng ngay khi gặp false (tất cả < 5)
    const checkWithLog = numbers.every(num => {
        console.log(`checking: ${num});
        return < 5;
    });
    console.log(checkWithLog)

    e.g2:
    const orderItems = [
    { product: 'Laptop', quantity: 1, inStock: 5, price: 200000000},
    { product: 'AirPod', quantity: 2, inStock: 10, price: 4000000},
    { product: 'Case', quantity: 2, inStock: 20, price: 50000},
    ]
    //Tất cả sản phẩm còn đủ hàng không
    const available = orderItems.every(order => order.inStock > 0);
    console.log(available);
    //Tất cả sản phẩm có giá hợp lệ không
    const allValidPrice = orderItems.every(order => order.price > 0);
        console.log(allValidPrice);
    // Kiểm tra giới hạn số lương (max 10 mỗi sản phẩm)
    const withinQuantityLimit = orderItems.every(order => order.quantity < 10);
    console.log(withinQuantityLimit);

    // Tổng hợp validation
    function canPlaceOrder (items) {
        return items.every(item =>
            item.inStock >= item.quantity &&
            item.price > 0 &&
            item.quantity <= 10
        );
    }
    console.log(canPlaceOrder(orderItems));






    





