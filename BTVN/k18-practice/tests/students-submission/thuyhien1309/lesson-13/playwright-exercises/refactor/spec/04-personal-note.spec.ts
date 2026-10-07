import { test } from '../fixture/material.fixture';

test('Personal Notes Test', async ({personalNote}) => {

    await test.step("Click Bài học 4:Personal notes", async () => {
        await personalNote.clickPersonalNote();

    });
    await test.step("Add 10 notes", async () => {
        await personalNote.addNotes();

    });
    await test.step("Search notes", async () => {
        await personalNote.searchNotes();

    });
    await test.step("Check Search", async () => {
        await personalNote.checkSearch();

    });



});