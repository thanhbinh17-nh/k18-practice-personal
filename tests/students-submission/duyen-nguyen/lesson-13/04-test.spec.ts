import { AddPersonalNote } from './04-pom';
import { test } from './fixture'

test('test4', async ({ page, materialBasePage }) => {

    const addPersonalNote = new AddPersonalNote(page);

    await test.step('Click Bai 4', async () => {
        await materialBasePage.personalNote.click();
    });

    await test.step('Add cac note', async () => {
        await addPersonalNote.addNote();
    });

    const searchText: string = 'người';
    await test.step('Search note', async () => {
        await addPersonalNote.searchNote(searchText);
    });

    await test.step('Kiểm tra kết quả sau khi search', async () => {
        await addPersonalNote.verifySearchText(searchText, 2);
    });
});