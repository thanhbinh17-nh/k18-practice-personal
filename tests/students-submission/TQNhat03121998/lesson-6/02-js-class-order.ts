interface Item {
    name: string;
    price: number;
    amount: number;
    discount: number; //%
};
let item1: Item = { name: "Item 1", price: 10, amount: 1, discount: 0 };
let item2: Item = { name: "Item 2", price: 20, amount: 2, discount: 10 };
let item3: Item = { name: "Item 3", price: 30, amount: 3, discount: 20 };

class Order {
    orderID: string;
    customerName: string;
    items: Item[];
    totalAmount: number;

    constructor(orderID: string, customerName: string, totalAmount: number) {
        this.orderID = orderID;
        this.customerName = customerName;
        this.items = [];
        this.totalAmount = totalAmount;
    };

    //Method addItem vào đơn hàng
    addItem(item: Item): void {
        this.items.push(item);
    };

    //Method calculateTotal tính tổng số tiền đơn hàng
    calculateTotal() {
        this.totalAmount = 0;
        for (let i = 0; i < this.items.length; i++) {
            this.totalAmount = this.totalAmount + (this.items[i].price * this.items[i].amount * (1 - (this.items[i].discount / 100)));
        };
        return `Tổng số tiền đơn hàng ${this.orderID} của khách hàng ${this.customerName} là: ${this.totalAmount}`;
    };
};

let order1 = new Order('OD001', 'Trần Quang Nhật', 0);

order1.addItem(item1);
order1.addItem(item2);
order1.addItem(item3);
console.log(order1.calculateTotal());