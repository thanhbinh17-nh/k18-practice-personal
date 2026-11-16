import { expect } from '@playwright/test';
import { AddTodo } from './03-pom';
import { test } from './fixture'

test('test3', async ({ page, materialBasePage }) => {

    const addTodo = new AddTodo(page)
    await test.step('Click Bài 3', async () => {
        await materialBasePage.gotoPage(materialBasePage.cssTodoPage);
    });

    await test.step('Add new task Todo 1 đến 100', async () => {
        await addTodo.add100Todo();
    });

    await test.step('delete task lẻ', async () => {
        await addTodo.deleteOddTask();

    });

    await test.step('Kiểm tra 1 todo chẵn và lẻ bất kì sao khi xóa lẻ', async () => {
        await addTodo.checktodoVisible('Todo90');
        await expect(addTodo.getTodoRow('Todo90')).toBeInViewport();
        await addTodo.checktodoVisible('Todo21', false);
    });
});