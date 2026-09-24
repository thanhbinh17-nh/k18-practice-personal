import { test, expect } from './fixtures';

test.describe('Lesson 14 - Drag and Drop', () => {
    test('Complete puzzle drag and drop game', async ({ materialPage }) => {
        const page = materialPage.page;

        await materialPage.open();
        await materialPage.goToPuzzlePage();

        await expect(page).toHaveURL(
            /05-xpath-drag-and-drop/
        );

        await materialPage.dragPuzzlePieces();
    });
});