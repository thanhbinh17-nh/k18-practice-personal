import { test, expect } from "@playwright/test";

// a. Bật video recording cho test
test.use({ video: "on" });
test.describe("Video Screenshot Test", () => {
  test("Compare Screenshot Dashboard va Tag page", async ({ page }) => {
    // b. Login tại trang wp-admin
    await test.step("Login WP Admin", async () => {
      await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
      await page.locator("#user_login").fill("betterbytes.academy.admin");
      await page.locator("#user_pass").fill("StrongPass@BetterBytesAcademy");
      await page.locator("#wp-submit").click();
      await expect(page).toHaveURL(/wp-admin/);
    });

    // c. So sánh chụp màn hình của dashboard
    await test.step("Compare screenshot Dashboard (mask Activity & at a Glance", async () => {
      await expect(page).toHaveScreenshot("dashboard.png",{
        mask: [
          page.locator("#dashboard_activity"),
          page.locator("#dashboard_right_now"),
        ],
        maskColor: "#7134eb",
      });
    });
    // d.Go to Tag page. So sánh ảnh chụp màn hình fullpage, che đi danh sách các tag
    await test.step("Compare Screenshot Tags page (fullpage, hide tag list", async () => {
      await page.goto(
        "https://pw-practice-dev.playwrightvn.com/wp-admin/edit-tags.php?taxonomy=post_tag",
      );
      await expect(page).toHaveScreenshot("tags-page.png",{
        fullPage: true,
        mask: [page.locator("#the-list")],
        maskColor: "#010201",
      });
    });
  });
});
