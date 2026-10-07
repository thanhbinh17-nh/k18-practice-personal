import { test } from '@playwright/test';

test('Bài 4', async () => {
    const product = {
        name: 'Laptop',
        price:undefined
        
    };

    const { price = 0 } = product;

    console.log(price);
});