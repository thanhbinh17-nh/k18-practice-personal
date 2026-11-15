// Bai tap 1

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

  // Phương thức instance
  displayInfo() {
    console.log(`Customer Info: ${this.id} - ${this.name} - ${this.email} - ${this.phone}`);
  }

  updateEmail(newEmail: string) {
    this.email = newEmail;
    console.log(`Customer ${this.id} email updated to ${this.email}`);
  }
}

// Test the Customer class
const customer1 = new Customer(1, "John Doe", "john.doe@gmail.com", "123-456-7890");
customer1.displayInfo();
customer1.updateEmail("newJohn.doe@gmail.com");
customer1.displayInfo();
