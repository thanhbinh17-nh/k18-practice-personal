// Tạo file test4.spec.ts. Truy cập trang https://material.playwrightvn.com/, click vào “Bài học 4: Personal notes”.
// 1. Thêm mới 10 note với nội dung sau ở bảng dưới đây.
// a. Field “Title”: điền nội dung ở cột “Tên action”
// b. Field “Content”: điền nội dung ở cột “Mô tả”
// 2. Thực hiện search với keyword “một hoặc nhiều”

import { expect, test } from '@playwright/test';
test('Personal Notes', async ({ page }) => {
    await test.step('1. Go to Personal Notes page', async () => {
        await page.goto("https://material.playwrightvn.com/");
        await page.locator("//a[contains(text(), 'Personal notes')]").click();
    });

    await test.step('Add 10 Notes', async () => {
        const notes = [
            {
                title: "click",
                content: "Hàm click dùng để thực hiện click vào các phần tử trên trang web",
            },
            {
                title: "fill",
                content: "Hàm fill dùng để điền văn bản vào các trường input hoặc textarea trên trang web",
            },
            {
                title: "type",
                content: "Hàm type dùng để nhập từng ký tự một vào phần tử, mô phỏng hành vi gõ phím thực tế của người dùng",
            },
            {
                title: "hover",
                content: "Hàm hover dùng để di chuyển con trỏ chuột đến vị trí của phần tử, kích hoạt các hiệu ứng hover",
            },
            {
                title: "check",
                content: "Hàm check dùng để đánh dấu checkbox hoặc radio button, đảm bảo phần tử ở trạng thái checked",
            },
            {
                title: "uncheck",
                content: "Hàm uncheck dùng để bỏ đánh dấu checkbox, đảm bảo phần tử ở trạng thái unchecked",
            },
            {
                title: "selectOption",
                content: "Hàm selectOption dùng để chọn một hoặc nhiều option trong thẻ select dropdown",
            },
            {
                title: "press",
                content: "Hàm press dùng để mô phỏng việc nhấn phím bàn phím như Enter, Tab, Escape hoặc các phím khác",
            },
            {
                title: "dblclick",
                content: "Hàm dblclick dùng để thực hiện double click (nhấp đúp chuột) vào phần tử trên trang web",
            },

            {
                title: "dragAndDrop",
                content: "Hàm dragAndDrop dùng để kéo một phần tử từ vị trí nguồn và thả vào vị trí đích trên trang web",
            },
        ];
        const titleTextBox =  page.locator("#note-title");
        const contentTextBox = page.locator("#note-content");
        const addNoteBtn = page.locator("#add-note");

    //     //Fill Notes cách 1
    //    for (const note of notes) {
    //     await titleTextBox.fill(note.title);
    //     await contentTextBox.fill(note.content);
    //     await addNoteBtn.click();
    //    };

       // fill Notes cách 2
       for (let i = 0; i < notes.length; i ++){
        const item = notes[i];
        await titleTextBox.fill(item.title);
        await contentTextBox.fill(item.content);
        await addNoteBtn.click();
       }

       //verify 
       await expect(page.locator('#note-count')).toHaveText("Total Notes: 10");
    
    });

    await test.step('Search with keyword: một hoặc nhiều', async () => {
        //search
        await page.locator("input#search").fill('một hoặc nhiều');
        // verify
        await expect(page.locator("//ul[@id='notes-list']/li/div[1]/p")).toContainText('một hoặc nhiều');
    });


});