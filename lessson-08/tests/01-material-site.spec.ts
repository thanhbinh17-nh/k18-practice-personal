import { test } from "@playwright/test";

test.describe("Material site", async() => {
  test("User registration page", async( { page } ) => {
    console.log('Test user registration');
  });

  test("Product page", async( { page } ) => {
    console.log('Test production page');
  });

});