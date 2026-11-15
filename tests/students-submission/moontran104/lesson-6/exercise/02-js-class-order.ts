// Bai tap 2

interface Items {
  name: string;
  price: number;
  amount: number;
  discount: number;
}

class Order {
  orderId: number;
  customerName: string;
  items: Items[];
  totalAmount: number;

  constructor(orderId: number, customerName: string, totalAmount: number) {
    this.orderId = orderId;
    this.customerName = customerName;
    this.items = [];
    this.totalAmount = totalAmount;
  }

  addItem(item: Items): void {
    this.items.push(item);
  }

  calculateTotal(total: number) {
    this.totalAmount = total;
    this.items.forEach(item => {
      const itemTotal = item.price * item.amount * (1 - item.discount / 100);
      this.totalAmount += itemTotal;
    });
  }
}

// Test the Order class
const order1 = new Order(1, "John Doe", 0);
order1.addItem({ name: "Item 1", price: 10, amount: 2, discount: 5 }); // 9.5*2 = 19
order1.addItem({ name: "Item 2", price: 20, amount: 1, discount: 10 }); // 18*1 = 18
order1.calculateTotal(0);
console.log(`Order ID: ${order1.orderId}, Customer Name: ${order1.customerName}, Total Amount: ${order1.totalAmount}`); // 19+18 = 37