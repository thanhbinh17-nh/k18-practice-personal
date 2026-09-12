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
    }


    displayInfo() {
        console.log(`Customer ID: ${this.id}`);
        console.log(`Customer name: ${this.name}`);
        console.log(`Customer email: ${this.email}`);
        console.log(`Customer phone: ${this.phone}`);
    };

    updateEmail(newEmail: string) {
        return this.email = newEmail;
    }
}
const customer1 = new Customer(1, "Dat", "dattan2911@gmail.com", "0971966822")
customer1.displayInfo()
customer1.updateEmail("newEmail@gmail.com")
customer1.displayInfo()