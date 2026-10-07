import { test } from '../fixture/material.fixture';

test('Todo Page Test', async ({ todoPage }) => {
    await test.step("Click Bài học 3:Todo pages", async () => {
        await todoPage.clickTodoPage();

    });
    //Add 100 rows
    await test.step("Add rows", async () => {
        await todoPage.addRows();
    });
    //Delete row
    await test.step("Delete rows", async () => {
        await todoPage.deleteRows();

    });
    await test.step("Verify Todo InViewport", async () => {
        await todoPage.verifyTodoInViewport(90);

    });
    //verifyTodoDetached
    await test.step("Verify Todo Detached", async () => {
        await todoPage.verifyTodoDetached(21);

    });


});