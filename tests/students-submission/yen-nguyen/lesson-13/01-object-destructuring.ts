// Bài tập 1
console.log("\n🚀========== BÀI 1 ==========🚀\n");
const person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    occupation: "Software Engineer"
};

const { firstName, lastName, age, occupation } = person;

console.log(`First Name: ${firstName}`);
console.log(`Last Name: ${lastName}`);
console.log(`Age: ${age}`);
console.log(`Occupation: ${occupation}`);
console.log (`\n`);

// Bài tập 2
console.log("\n🚀========== BÀI 2 ==========🚀\n");
const car = {
    brand: "Toyota",
    model: "Camry",
    year: 2022,
    color: "White"
};

const { brand, model, year, color } = car;

console.log(`Brand: ${brand}`);
console.log(`Model: ${model}`);
console.log(`Year: ${year}`);
console.log(`Color: ${color}`);
console.log (`\n`);


// Bài tập 3
console.log("\n🚀========== BÀI 3 ==========🚀\n");
const user = {
    Username: "Yen Nguyen"
};
const displayName = user.Username || "Guest";
console.log(`Username: ${displayName}`);
console.log (`\n`);


// Bài tập 4
console.log("\n🚀========== BÀI 4 ==========🚀\n");
const product: { price?: number } = {};
const { price = 0 } = product;
console.log(`Price: ${price}`);
console.log ("\n");

// Bài tập 5
console.log("\n🚀========== BÀI 5 ==========🚀\n");
const book = {
    title: "The Great Gatsby"
};
const { title: bookTitle } = book;
console.log(`Title: ${bookTitle}`);
console.log (`\n`);


// Bài tập 6
console.log("\n🚀========== BÀI 6 ==========🚀\n");
const movie = {
    director: "Christopher Nolan"
};
const { director: filmDirector } = movie;
console.log(`Director: ${filmDirector}`);
console.log (`\n`);



// Bài tập 7
console.log("\n🚀========== BÀI 7 ==========🚀\n");
const person2 = {
    address: {
        street: "123 Main St",
        city: "New York",
        country: "USA"
    }
};
const { address: { street } } = person2;
console.log(`Street: ${street}`);
console.log (`\n`);



// Bài tập 8
console.log("\n🚀========== BÀI 8 ==========🚀\n");
const product2 = {
    details: { 
        brand: "Apple",
        model: "iPhone 13",
        color: "Black"
    }
};
const { details: { model: phoneModel } } = product2;
console.log(`Model: ${phoneModel}`);