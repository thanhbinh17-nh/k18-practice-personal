import { Page, expect } from "@playwright/test";

class ProductPage {
    page: Page;
    xpathLinkProductPage: string = "//a[text() = 'Bài học 2: Product page']";
    xpathProduct01: string = "//button[@class='add-to-cart' and @data-product-id='1']";
    xpathProduct02: string = "//button[@class='add-to-cart' and @data-product-id='2']";
    xpathProduct03: string = "//button[@class='add-to-cart' and @data-product-id='3']";
    xpathQuantityProduct01: string = "//tbody[@id='cart-items']//tr[td[text()='Product 1']]/td[3]";
    xpathQuantityProduct02: string = "//tbody[@id='cart-items']//tr[td[text()='Product 2']]/td[3]";
    xpathQuantityProduct03: string = "//tbody[@id='cart-items']//tr[td[text()='Product 3']]/td[3]";
    xpathTotalAmount: string = "//tbody[@id='total-price']//tr[td[text()='Total Price']/td[3]";
    constructor(page: Page) {
        this.page = page;
    }

    async gotoHomePage() {
        await this.page.goto("https://material.playwrightvn.com/");
    }

    async clickProductPageLink() {
        await this.page.locator(this.xpathLinkProductPage).click();
    }
    async AddToCartProduct1() {
        await this.page.locator(this.xpathProduct01).click();
        await this.page.locator(this.xpathProduct01).click();
    }
    async AddToCartProduct2() {
        await this.page.locator(this.xpathProduct02).click();
        await this.page.locator(this.xpathProduct02).click();
        await this.page.locator(this.xpathProduct02).click();
    }
    async AddToCartProduct3() {
        await this.page.locator(this.xpathProduct03).click();
        //await this.page.locator(this.xpathProduct03).click();
        // await this.page.locator(this.xpathProduct03).click();
    }
    async verifyProductQuantities() {
        await expect(this.page.locator(this.xpathQuantityProduct01)).toHaveText("2");
        await expect(this.page.locator(this.xpathQuantityProduct02)).toHaveText("3");
        await expect(this.page.locator(this.xpathQuantityProduct03)).toHaveText("1");
    }
    //verifyTotalAmount
    async verifyTotalAmount() {
        const totalPrice = this.page.locator('td:has-text("Total Price:") + td, .total-price');
        await expect(totalPrice).toContainText('$110.00');

    }
}

export default ProductPage;