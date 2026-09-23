import { test, expect } from '../lesson-13/fixtures';

type Article = {
    title: string;
    content: string;
};

test.describe('Material Base Page Tests', () => {

    test('Personal Notes', async ({ materialPage }) => {
        const page = materialPage.page;

        test.setTimeout(300000);

        let articles: Article[] = [];
        let keyword = '';

        await test.step('Lấy 10 bài báo từ VnExpress', async () => {
            await page.goto('https://vnexpress.net/khoa-hoc-cong-nghe');

            const articleItems = page.locator('article.item-news, .item-news');

            await expect(articleItems.first()).toBeVisible();

            articles = await articleItems.evaluateAll((items) => {
                return items
                    .map((item) => {
                        const titleElement = item.querySelector(
                            'h2.title-news a, h3.title-news a, h4.title-news a, .title-news a'
                        );

                        const descriptionElement = item.querySelector(
                            'p.description a, .description a, p.description, .description'
                        );

                        const title = titleElement?.textContent?.trim() || '';
                        const description = descriptionElement?.textContent?.trim() || '';

                        return {
                            title,
                            content:
                                description + '\n' +
                                title + '\n' +
                                'Bài viết được lấy từ chuyên mục Khoa học công nghệ của VnExpress.',
                        };
                    })
                    .filter((article) => {
                        return article.title !== '' && article.content.trim() !== '';
                    })
                    .slice(0, 10);
            });

            expect(articles).toHaveLength(10);

            const firstTitleWords = articles[0].title
                .replace(/[.,'"“”‘’():\\-]/g, '')
                .split(' ')
                .filter((word) => word.length >= 3);

            keyword = firstTitleWords[0];

            expect(keyword).not.toBe('');
        });

        await test.step('Quay lại Material Page', async () => {
            await materialPage.openMaterialPage();
        });

        await test.step('Đi đến trang Personal notes', async () => {
            await materialPage.gotoPage('personal-note');
        });

        await test.step('Thêm 10 ghi chú từ bài báo đã lấy', async () => {
            const newNoteTitle = page.locator('#note-title');
            const newNoteContent = page.locator('#note-content');
            const addNoteButton = page.locator('#add-note');
            const noteRows = page.locator('li');

            for (const article of articles) {
                await newNoteTitle.fill(article.title);
                await newNoteContent.fill(article.content);
                await addNoteButton.click();
            }

            await expect(noteRows).toHaveCount(10);
        });

        await test.step('Search theo keyword đã lấy từ bài báo', async () => {
            await page.locator('#search').fill(keyword);
        });

        await test.step('Verify tất cả bài báo search được đều chứa keyword đã tìm kiếm', async () => {
            const searchResults = page.locator('li:visible');

            const resultCount = await searchResults.count();

            expect(resultCount).toBeGreaterThan(0);

            for (let i = 0; i < resultCount; i++) {
                await expect(searchResults.nth(i)).toContainText(keyword);
            }
        });
    });
});