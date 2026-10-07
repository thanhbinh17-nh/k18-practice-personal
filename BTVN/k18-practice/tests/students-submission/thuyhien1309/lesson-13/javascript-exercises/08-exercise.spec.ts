import { test } from '@playwright/test';

test('Bài 8', async () => {
    const product = {
        details: {
            brand: 'Apple',
            model: 'iPhone 16',
            color: 'Black'
        }
    };

    const {
        details: { model }
    } = product;

    console.log(model);
});