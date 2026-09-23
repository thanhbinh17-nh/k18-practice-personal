import { test, expect } from '../lesson-13/fixtures';


test.describe('Material Base Page Tests', () => {
    test('Add products to cart and verify result', async ({ materialPage }) => {
        const page = materialPage.page;

        await test.step('Đi đến trang Product page', async () => {
            await materialPage.gotoPage('product');
        });

        await test.step('Thêm sản phẩm vào giỏ hàng', async () => {
            // Add product 1
            await page
                .locator('button[data-product-id="1"]').dblclick();

            // Add product 2
            await page
                .locator('button[data-product-id="2"]')
                .click({ clickCount: 3 });

            // Add product 3
            await page
                .locator('button[data-product-id="3"]')
                .click();
        });

        const product1Row = page.locator('tr').filter({ hasText: 'Product 1' });
        const product2Row = page.locator('tr').filter({ hasText: 'Product 2' });
        const product3Row = page.locator('tr').filter({ hasText: 'Product 3' });

        await test.step('Verify the cart', async () => {
            await expect(product1Row).toContainText('$10.00');
            await expect(product1Row).toContainText('2');
            await expect(product1Row).toContainText('$20.00');

            await expect(product2Row).toContainText('$20.00');
            await expect(product2Row).toContainText('3');
            await expect(product2Row).toContainText('$60.00');

            await expect(product3Row).toContainText('$30.00');
            await expect(product3Row).toContainText('1');
            await expect(product3Row).toContainText('$30.00');

            const totalPriceRow = page.locator('tr').filter({ hasText: 'Total Price:' });
            await expect(totalPriceRow).toContainText('$110.00');
        });

    });
});