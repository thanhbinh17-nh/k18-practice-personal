import {expect, test} from '@playwright/test';
import { MaterialPage } from './00-pom';

test.describe("Demo 03: Without Fixture", () => {
    let materialPage: MaterialPage;

    test.beforeEach(async ({ page }) => {
        materialPage = new MaterialPage(page);
        await materialPage.go();
    });

    test("Test 1: Registration Page", async ({ page }) => {
        await materialPage.go();

    await page.getByText("Bài học 1: Register Page(có đủ các element)").click();
    await expect(page.getByText("User Registration")).toBeVisible();

    });

    test("Test 2: Product Page", async ({ page }) => {
    await materialPage.go();
    await page.getByText("Bài học 2: Product Page").click();
    await expect(page.getByText("Product List")).toBeVisible();

    });

    test("Test 3: Todo Page", async ({ page }) => {
    await materialPage.go();
    await page.getByText("Bài học 3: Todo Page").click();
    await expect(page.getByText("Todo List")).toBeVisible();

    });

});