import { ProductPage } from './02-pom';
import {test} from './fixture'

test('test2', async ({ page, materialBasePage}) => {
    const productPage = new ProductPage(page);

    await test.step('Click Bài 2', async () => {
        await materialBasePage.gotoPage(materialBasePage.xpathProductPage);
    });
    await test.step('Add 2 product 1', async () => {
        await productPage.add2Product1();
    });
    await test.step('Add 3 product 2', async () => {
        await productPage.add3Product2();
    });
    await test.step('Add 1 product 3', async () => {
        await productPage.add1Product3();
    });

    await test.step('Check số lượng Product add vào đúng', async () => {
        await productPage.verifyAProductQuantity('Product 1', 2);
        await productPage.verifyAProductQuantity('Product 2', 3);
        await productPage.verifyAProductQuantity('Product 3', 1);
    });

    await test.step('Verify tổng tiền product add vào', async () => {
        await productPage.verifyTotalPrice('$110.00');
    });
});