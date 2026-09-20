const product = {
    productName: "Laptop",
    
};

const { productName, price = 0 } = product;

console.log(productName); 
console.log(price);