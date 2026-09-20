const myClass = {
    school: 'ABC School',
    course: 'JavaScript',
};

const { school, course } = myClass;

console.log(school); // Output: ABC School
console.log(course); // Output: JavaScript


const student = {
    name: 'John Doe',
    address: {
        city: 'New York',
        state: 'NY',
    }
};

const { name, address: { city, state } } = student;

console.log(name); // Output: John Doe
console.log(city); // Output: New York
console.log(state); // Output: NY