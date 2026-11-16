import { expect, Locator, Page } from "@playwright/test";

export class ProductPage {
    page: Page;
    xpathProduct1: string = '//button[@data-product-id="1"]';
    xpathProduct2: string = '//button[@data-product-id="2"]';
    xpathProduct3: string = '//button[@data-product-id="3"]';

    constructor(page: Page) {
        this.page = page;
    }

    async add2Product1() {
        await this.page.locator(this.xpathProduct1).dblclick();
    }

    async add3Product2() {
        await this.page.locator(this.xpathProduct2).click({ clickCount: 3 });
    }

    async add1Product3() {
        await this.page.locator(this.xpathProduct3).click();
    }

    xpathTotalPrice: string = '//td[@class="total-price"]';
    getCartRow(productName: string): Locator {
        return this.page.locator(`//tbody[@id="cart-items"]/tr[td[1][text()="${productName}"]]`);
    }

    async verifyAProductQuantity(productName: string, quantity: number) {
        const rowProduct = this.getCartRow(productName);
        await expect(rowProduct).toHaveCount(1);
        await expect(rowProduct.locator('//td[3]')).toHaveText(`${quantity}`);
    }

    async verifyTotalPrice(total: string) {
        await expect(this.page.locator(this.xpathTotalPrice)).toHaveText(total);
    }
}