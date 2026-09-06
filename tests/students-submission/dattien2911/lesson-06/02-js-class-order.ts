class Item {
    name: string;
    price: number;
    amount: number;
    discount: number;

    constructor(name: string, price: number, amount: number, discount: number
    ) {
        this.name = name;
        this.price = price;
        this.amount = amount;
        this.discount = discount;
    }
}

class Order {
    orderId: number;
    customerName: string;
    items: Item[];
    totalAmount: number;

    constructor(orderId: number, customerName: string,
    ) {
        this.orderId = orderId;
        this.customerName = customerName;
        this.items = [];
        this.totalAmount = 0;
    };

    addItem(item: Item) {
        this.items.push(item);
        console.log(item)
    };
    calculateTotal() {
        this.totalAmount = 0;
        for (let item of this.items) {
            const totalItem = item.price * item.amount;
            const discountAmount = totalItem * item.discount / 100;
            this.totalAmount += totalItem - discountAmount;
        }
        return this.totalAmount;
    }
}

const item1 = new Item("Laptop", 20000000, 1, 10);
const item2 = new Item("Mouse", 500000, 2, 5);

const order1 = new Order(1, "Dat");

order1.addItem(item1);
order1.addItem(item2);

console.log(order1.calculateTotal());
console.log(order1);