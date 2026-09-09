import { test } from "@playwright/test";

test("Open 2 tab by context fixture", async ({ context }) => {
  const page1 = await context.newPage();
  await page1.goto("https://material.playwrightvn.com/");

  const page2 = await context.newPage();
  await page2.goto("https://e-commerce-dev.betterbytesvn.com/");
});
