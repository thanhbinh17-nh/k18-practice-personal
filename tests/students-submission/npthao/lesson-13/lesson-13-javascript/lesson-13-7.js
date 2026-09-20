const person = {
    name: "Thao",
    address: {
        street: "123 Main St",
        city: "Anytown",
        country: "USA"
    }
};

const { name, address: { street, city, country } } = person;

console.log(street); 