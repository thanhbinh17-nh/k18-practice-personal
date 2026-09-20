class Students {
    name; //thuộc tính
    role;

    constructor(name, role) { //hàm khởi tạo
        this.name = name;
        this.role = role;
    }
    sayMyName(){ //phương thức
        console.log(`My name is ${this.name}`);
    };

    saySomeThing(message){
        console.log(`say something: ${message}`);
        return `say something: ${message}`;
    }
};
const duyenNguyen = new Students("Duyen Nguyen", "Staff");
console.log(duyenNguyen);
console.log(duyenNguyen.name, duyenNguyen.role);
duyenNguyen.sayMyName();
duyenNguyen.saySomeThing('hello world');
const newMessage = duyenNguyen.saySomeThing('hello world');
console.log(newMessage);