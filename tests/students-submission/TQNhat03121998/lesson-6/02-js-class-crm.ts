class Customer {
    id: number;
    name: string;
    email: string;
    phone: string;

    constructor(id: number, name: string, email: string, phone: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    };

    //Method displayInfo
    displayInfo() {
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Email: ${this.email}`);
        console.log(`Phone: ${this.phone}`)
    };

    //Method updateEmail
    updateEmail(newEmail: string) {
        this.email = newEmail;
    };
};

let cus1 = new Customer(1, 'Trần Quang Nhật', 'abc@gmail.com', '0123456');

cus1.displayInfo();
cus1.updateEmail('nhattq@gmail.com');
console.log(" ")
cus1.displayInfo();