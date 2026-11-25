// Tạo file test3.spec.ts. Truy cập trang https://material.playwrightvn.com/, click vào “Bài học 3: Todo page”. 
// Thêm mới 100 todo item có nội dung “Todo <i>”
// Xoá các todo có số lẻ

import {expect, test} from '@playwright/test';
test('Todo list', async({ page }) => {
    await test.step('1. Go to Todo page', async() => {
        await page.goto('https://material.playwrightvn.com/');
        await page.locator("//a[contains(text(), 'Todo page')]").click();
    });
    await test.step('2.Add Todo task', async () => {
    const newTaskTextBox = page.locator("#new-task");
    const addTaskBtn = page.locator("//button[text()='Add Task']");
        for (let i = 1; i < 101; i ++) {
            await newTaskTextBox.fill(`Todo ${i}`);
            await addTaskBtn.click();
        };
    });

//     // cách 1
//     await test.step('3. Delete Todo with i is odd', async() => {
//          page.on('dialog', dialog => dialog.accept());
//    for (let i = 1; i < 101; i ++) {
//     if (i % 2 === 1) {
//         const addedTask = page.locator(`//span[text()='Todo ${[i]}']`);
//         await addedTask.locator("//following-sibling::div/button[text()='Delete']").click();

//     };
//    }
        
//     });

    // cách 2

      await test.step('3. Delete Todo with i is odd', async() => {
         page.on('dialog', dialog => dialog.accept());
   for (let i = 1; i < 100; i +=2) {
        
        await page.locator(`#todo-${i}-delete`).click();
    
   }
        
    });

});
