export {};
const products = {
  details: {
    brand: "Apple",
    model: "iPhone 15",
    color: "pink",
  },
};

const {details: { brand, model, color }} = products;
console.log(`Model: ${model}`);
