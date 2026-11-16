const { title } = require("node:process");

//Bài 1
const person = {
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    occupation: 'Software Engineer'
};
const { firstName, lastName, age } = person;
console.log(`Bài 1: firstName: ${firstName}, lastName: ${lastName}, age: ${age}`);

//Bài 2
const car = {
    brand: 'Toyota',
    model: 'Camry',
    year: 2022,
    color: 'White'
};
const { brand, model, year, color } = car;
console.log(`Bài 2:
    brand: ${brand}
    model: ${model}
    year: ${year}
    color: ${color}
    `
);

// Bài 3:
const user = {
    name: 'Duyen'
};
const { name = 'Guest' } = user;

console.log(`Bai 3: ${name}`);

//Bài 4:
const product = {
    // price: 200000
};
const { price = 0 } = product;
console.log(`Bai 4: ${price}`);

//Bài 5:
const book = {
    title: 'Mắt biếc'
};
const { title: bookTitle } = book;
console.log(`Bai 5: ${bookTitle}`);

//Bài 6:
const movie = {
    diretor: 'Peter'
};
const { diretor: filmDirector } = movie;
console.log(`Bai 6: ${filmDirector}`);

//Bài 7:
const person2 = {
    address: {
        street: 'Nguyễn Văn Cừ',
        city: 'HCM',
        country: 'Viet Nam'
    }
};
const { address: { street } } = person2;
console.log(`Bai 7: ${street}`);

//Bài 8:
const product2 = {
    details: {
        brand: 'Uniqlo',
        model2: 'shirt',
        color: 'black'
    }
};
const { details: { model2 } } = product2;
console.log(`Bai 8: ${model2}`);
