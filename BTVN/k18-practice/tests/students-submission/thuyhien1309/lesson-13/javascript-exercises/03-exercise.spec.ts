import { test } from '@playwright/test';

test('Bài 3 - Default value khi destructuring', async () => {
    const user = {
        name:undefined
    };

    const { name = "Guest" } = user;

    console.log(name); 
});