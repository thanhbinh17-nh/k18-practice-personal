import { test } from '@playwright/test';

test('Test 4', async ({ page }) => {
    await test.step("Step 1", async () => {
        await page.goto('https://material.playwrightvn.com/');
    });
    await test.step("Click Bai hoc 4", async () => {
        await page.locator("//a[text()='Bài học 4: Personal notes']").click();
    });
    //Add 10 notes
    await test.step("Add 10 notes", async () => {
        const data = [
            {
                title: 'title 1',
                content: 'content 1'
            },
            {
                title: 'title 2',
                content: 'content 2'
            },

        ];
        for(let i = 0; i < data.length; i++){
            const item = data[i];
        
        await page.locator("//input[@id='note-title']").fill(item.title);
        await page.locator("//textarea[@id='note-content']").fill(item.content);
        await page.locator("//button[@id='add-note']").click()
        }
        // //1
        // await page.locator("//input[@id='note-title']").fill(`click`);
        // await page.locator("//textarea[@id='note-content']").fill(`Hàm click dùng để thực hiện click vào các phần tử trên trang web`);
        // await page.locator("//button[@id='add-note']").click();

        // //2
        // await page.locator("//input[@id='note-title']").fill(`fill`);
        // await page.locator("//textarea[@id='note-content']").fill(`Hàm fill dùng để điền văn bản vào các trường input hoặc textarea trên trang web`);
        // await page.locator("//button[@id='add-note']").click();
        // //3
        // await page.locator("//input[@id='note-title']").fill(`type`);
        // await page.locator("//textarea[@id='note-content']").fill(`Hàm type dùng để nhập từng ký tự một vào phần tử, mô phỏng hành vi gõ phím thực tế của người dùng`);
        // await page.locator("//button[@id='add-note']").click();
        // //4
        // await page.locator("//input[@id='note-title']").fill(`hover`);
        // await page.locator("//textarea[@id='note-content']").fill(`Hàm hover dùng để di chuyển con trỏ chuột đến vị trí của phần tử, kích hoạt các hiệu ứng hover`);
        // await page.locator("//button[@id='add-note']").click();
        // //5
        // await page.locator("//input[@id='note-title']").fill(`check`);
        // await page.locator("//textarea[@id='note-content']").fill(`Hàm check dùng để đánh dấu checkbox hoặc radio button, đảm bảo phần tử ở trạng thái checked`);
        // await page.locator("//button[@id='add-note']").click();
        // //6
        // await page.locator("//input[@id='note-title']").fill(`uncheck`);
        // await page.locator("//textarea[@id='note-content']").fill(`Hàm uncheck dùng để bỏ đánh dấu checkbox, đảm bảo phần tử ở trạng thái unchecked`);
        // await page.locator("//button[@id='add-note']").click();
        // //7
        // await page.locator("//input[@id='note-title']").fill(`selectOption`);
        // await page.locator("//textarea[@id='note-content']").fill(`Hàm selectOption dùng để chọn một hoặc nhiều option trong thẻ select dropdown`);
        // await page.locator("//button[@id='add-note']").click();
        // //8
        // await page.locator("//input[@id='note-title']").fill(`press`);
        // await page.locator("//textarea[@id='note-content']").fill(`Hàm press dùng để mô phỏng việc nhấn phím bàn phím như Enter, Tab, Escape hoặc các phím khác`);
        // await page.locator("//button[@id='add-note']").click();
        // //9
        // await page.locator("//input[@id='note-title']").fill(`dblClick`);
        // await page.locator("//textarea[@id='note-content']").fill(`Hàm dblclick dùng để thực hiện double click (nhấp đúp chuột) vào phần tử trên trang web`);
        // await page.locator("//button[@id='add-note']").click();
        // //10
        // await page.locator("//input[@id='note-title']").fill(`dragAndDrop`);
        // await page.locator("//textarea[@id='note-content']").fill(`Hàm dragAndDrop dùng để kéo một phần tử từ vị trí nguồn và thả vào vị trí đích trên trang web`);
        // await page.locator("//button[@id='add-note']").click();

    });
    await page.waitForTimeout(2000);
    //search for notes with title containing one or more of the following keywords: "một hoặc nhiều"
    // await test.step("Search for notes", async () => {
    //     await page.locator("//input[@id='search']").pressSequentially('một hoặc nhiều', { delay: 150 })
    // });


});