import { test, expect } from '@playwright/test';

test('Bài học 5: Puzzle drag and drop game', async ({ page }) => {
    await page.goto('https://material.playwrightvn.com/');
    await page
        .getByRole('link', { name: /Bài học 5.*Puzzle drag and drop/i })
        .click();
    await expect(page).toHaveURL('https://material.playwrightvn.com/05-xpath-drag-and-drop.html');
    // c. Kéo lần lượt từ ô 1 đến ô cuối, ô trước khớp rồi mới kéo ô sau
    const dropzones = page.locator('.dropzone');
    const pendingPieces = page.locator('.puzzle-piece:not(.dropzone .puzzle-piece)');

    const total = await dropzones.count();
    expect(total).toBeGreaterThan(0);

    for (let i = 0; i < total; i++) {
        await test.step(`Kéo ô ${i + 1}/${total}`, async () => {
            await pendingPieces.first().dragTo(dropzones.nth(i));
            await expect(pendingPieces).toHaveCount(total - i - 1);
        });
    }
});