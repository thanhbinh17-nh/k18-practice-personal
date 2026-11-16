import {test} from '@playwright/test'

test('fixture with context', async ({context}) =>{
    const page = await context.newPage();
    await page.goto('https://material.playwrightvn.com');

    const page2 = await context.newPage();
    await page2.goto('https://e-commerce-dev.betterbytesvn.com');
});