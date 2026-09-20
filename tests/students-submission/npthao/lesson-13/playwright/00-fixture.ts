import { test as base, expect, Page, Locator } from '@playwright/test';

class MaterialPage {
    readonly page: Page;

    readonly registerLink: Locator;

    readonly usernameInput: Locator;
    readonly emailInput: Locator;
    readonly genderFemaleRadio: Locator;
    readonly hobbyTravelingCheckbox: Locator;
    readonly interestsSelect: Locator;
    readonly countrySelect: Locator;
    readonly dobInput: Locator;
    readonly fileInput: Locator;
    readonly bioTextarea: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.registerLink = page.getByRole('link', { name: /register/i });

        this.usernameInput = page.locator('#username');
        this.emailInput = page.locator('#email');
        this.genderFemaleRadio = page.locator('#genderFemale');
        this.hobbyTravelingCheckbox = page.locator('#hobbyTraveling');
        this.interestsSelect = page.locator('#interests');
        this.countrySelect = page.locator('#country');
        this.dobInput = page.locator('#dob');
        this.fileInput = page.locator('#profilePicture');
        this.bioTextarea = page.locator('#biography');
        this.submitButton = page.getByRole('button', { name: /register/i });
    }

    async goto() {
        await this.page.goto('https://material.playwrightvn.com/');
    }

    async isFemaleChecked(): Promise<boolean> {
        return this.genderFemaleRadio.isChecked();
    }

    async checkGenderFemale() {
        await this.genderFemaleRadio.check();
    }

    async verifyFemaleChecked() {
        await expect(this.genderFemaleRadio).toBeChecked();
    }

    async isTravelingChecked(): Promise<boolean> {
        return this.hobbyTravelingCheckbox.isChecked();
    }

    async selectHobbyTraveling() {
        await this.hobbyTravelingCheckbox.check();
    }

    async verifyTravelingChecked() {
        await expect(this.hobbyTravelingCheckbox).toBeChecked();
    }

    async selectInterests(values: string[]) {
        await this.interestsSelect.selectOption(values);
    }

    async verifyInterestsSelected(values: string[]) {
        const selected = await this.interestsSelect.locator('option:checked').allTextContents();
        expect(selected).toEqual(values);
    }

    async selectCountry(value: string) {
        await this.countrySelect.selectOption({ label: value });
    }

    async verifyCountrySelected(value: string) {
        await expect(this.countrySelect).toHaveValue(new RegExp(value, 'i'));
    }

    async fillDob(value: string) {
        await this.dobInput.fill(value);
    }

    async verifyDob(value: string) {
        await expect(this.dobInput).toHaveValue(value);
    }

    async verifyFileUploaded(fileName: string) {
        // TODO: xác nhận cách trang hiển thị tên file đã upload 
        await expect(this.page.getByText(fileName)).toBeVisible();
    }

    async verifyBio(value: string) {
        await expect(this.bioTextarea).toHaveValue(value);
    }
}

type MyFixtures = {
    materialPage: MaterialPage;
};

export const test = base.extend<MyFixtures>({
    materialPage: async ({ page }, use) => {
        const materialPage = new MaterialPage(page);
        await materialPage.goto();
        await use(materialPage);
    },
});