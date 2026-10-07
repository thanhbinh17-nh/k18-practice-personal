import { test } from '@playwright/test';

test('Bài 1 - Destructuring person', async () => {
    const person = {
        firstName: "John",
        lastName: "Doe",
        age: 30,
        occupation: "Software Engineer"
    };

    const { firstName, lastName, age } = person;

    console.log(firstName);
    console.log(lastName);
    console.log(age);
});