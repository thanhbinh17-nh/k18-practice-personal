const product: { price?: number } = {
  // ...
};
const { price = 0 } = product;
console.log(`Price: ${price}`);