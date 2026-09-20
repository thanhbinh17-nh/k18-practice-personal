import { expect, test } from "@playwright/test";

test.describe("Puzzle drag and drop", () => {
  test("Should drag each puzzle piece into its correct position", async ({ page}) => {
    // a. Truy cập trang Material 
    await test.step("Access to material page", async () => {
      await page.goto("https://material.playwrightvn.com/");
    });

    // b. Click vào bai hoc 5: Puzzle drag and drop game
    await test.step("Go to 05: Puzzle drag and drop game page", async () => {
      await page.goto("https://material.playwrightvn.com/05-xpath-drag-and-drop.html");
    });

    // c. Thực hiện Drag n Drop các ô vào các vị trí tương ứng
    await test.step("Drag n drop", async () => {
      for (let i = 1; i <= 4; i++) {
        const fromLoc = page.locator(`#piece-${i}`);
        const toLoc = page.locator(`//div[@data-piece='${i}']`);
        await fromLoc.dragTo(toLoc);
        await expect(page.locator(`div.dropzone[data-piece='${i}']`)).not.toBeEmpty();
      }
    });
  });
});
