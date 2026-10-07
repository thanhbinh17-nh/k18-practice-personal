import { test } from '@playwright/test';

test('Bài 6', async () => {
    const movie = {
        director: 'Christopher Nolan'
    };

    const { director: filmDirector } = movie;

    console.log(filmDirector);
});