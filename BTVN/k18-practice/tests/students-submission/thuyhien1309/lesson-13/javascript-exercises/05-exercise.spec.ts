import { test } from '@playwright/test';

test('Bài 5', async () => {
    const book = {
        title: 'Harry Potter'
    };

    const { title: bookTitle } = book;

    console.log(bookTitle);
});