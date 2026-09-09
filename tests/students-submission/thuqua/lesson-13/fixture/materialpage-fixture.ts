import { test as base, expect } from "@playwright/test";
import { MaterialBasePage } from "../pom/01-materialpage-pom";

export const test = base.extend<{ materialBasePage: MaterialBasePage }>({
  materialBasePage: async ({ page }, use) => {
    const materialBasePage = new MaterialBasePage(page);

    // a. Đi đến trang material page
    await test.step("Navigate to Material Page", async () => {
      await materialBasePage.openMaterialPage();
    });

    // b. Verify text "Tài liệu học automation test" is visible on the page
    await test.step("Verify Material Page Title", async () => {
      await expect(page.getByRole("heading", { name: "Tài liệu học automation test" })).toBeVisible();
    });

    // c. Trả fixture về cho test case
    await use(materialBasePage);

    // d. Log ra console khi test case kết thúc
    console.log("End of test");
  },
});
