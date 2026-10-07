import { test } from '../fixture/material.fixture';

test('Product Page Test', async ({ productPage }) => {
    await test.step('Click Bài học 2', async () => {
        await productPage.clickProductPageLink();
    });

    await test.step('Add to Cart Product 1', async () => {
        await productPage.AddToCartProduct1();
    });

    await test.step('Add to Cart Product 2', async () => {
        await productPage.AddToCartProduct2();
    });

    await test.step('Add to Cart Product 3', async () => {
        await productPage.AddToCartProduct3();
    });

    await test.step('verifyProductQuantities', async () => {
        await productPage.verifyProductQuantities();
    });

    await test.step('verifyTotalAmount', async () => {
        await productPage.verifyTotalAmount();
    });
});