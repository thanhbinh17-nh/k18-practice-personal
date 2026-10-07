import { test } from '@playwright/test';

test('Bài 7', async () => {
    const person = {
        address: {
            street: 'Nguyen Trai',
            city: 'Ha Noi',
            country: 'Viet Nam'
        }
    };

    const {
        address: { street }
    } = person;

    console.log(street);
});