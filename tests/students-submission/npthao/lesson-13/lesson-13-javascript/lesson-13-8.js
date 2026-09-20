const product = {
    details: 
    {
        brand: "Apple",
        model: "iPhone 15",
        color: "Blue"
    }
};

const { details: { brand, model, color } } = product;

console.log(model);
