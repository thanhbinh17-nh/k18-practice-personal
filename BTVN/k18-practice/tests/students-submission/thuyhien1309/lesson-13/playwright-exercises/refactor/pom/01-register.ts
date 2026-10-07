import { Page } from "@playwright/test";

class RegisterPage {
    page: Page;
    xpathLinkProductPage: string = "//a[text() = 'Bài học 1: Register Page (có đủ các element)']"
    xpathUsername: string = "//input[@id='username']"
    xpathEmail: string = "//input[@id='email']"
    xpathRadioMale: string = "//input[@id='male']"
    xpathRadioFemale: string = "//input[@id='female']"
    xpathCheckbox: string = "//input[@id= 'reading']"
    xpathSelectorInterests: string = "//select[@id='interests']"
    xpathSelectorCountry: string = "//select[@id='country']"
    xpathInputDate: string = "//input[@id='dob']"
    xpathUploadFile: string = "//input[@type='file']"
    xpathInputBiography: string = "//textarea[@id = 'bio']"
    xpathInputRate: string = "//input[@id='rating']";
    xpathInputColor: string = "//input[@id='favcolor']";
    xpathCheckboxSubscribe: string = "//input[@id= 'newsletter']";
    xpathButtonSubmit: string = "//button[@type='submit']"
    xpathToggle: string = "//label[@class= 'switch']";
    xpathRate: string = "//div[@id='starRating']";
    xpathSubmitButton: string = "//button [@type='submit']";
    constructor(page: Page) {
        this.page = page;
    }

    // Actions
    async click() {
        await this.page.locator(this.xpathLinkProductPage).click();
    }

    async fillUsername(username: string) {
        await this.page.locator(this.xpathUsername).fill(username);
    }

    async fillEmail(email: string) {
        await this.page.locator(this.xpathEmail).fill(email);
    }

    async fillRadioMale() {
        await this.page.locator(this.xpathRadioMale).click();
    }

    async fillRadioFemale() {
        await this.page.locator(this.xpathRadioFemale).click();
    }

    async fillCheckbox(value:string) {
        await this.page.locator(this.xpathCheckbox).check({ force: true });
    }

    async fillSelectorInterests(value: string) {
        await this.page.locator(this.xpathSelectorInterests).selectOption(value);
    }

    async fillSelectorCountry(country: string) {
        await this.page.locator(this.xpathSelectorCountry).selectOption(country);
    }

    async fillInputDate(date: string) {
        await this.page.locator(this.xpathInputDate).fill(date);
    }

    // async fillUploadFile(filePath: string) {
    //     await this.page.locator(this.xpathUploadFile).setInputFiles(filePath);
    // }

    async fillInputBiography(bio: string) {
        await this.page.locator(this.xpathInputBiography).fill(bio);
    }

    async fillInputRate(rate: string) {
        await this.page.locator(this.xpathInputRate).fill(rate);
    }

    async fillInputColor(colorHex: string) {
        await this.page.locator(this.xpathInputColor).fill(colorHex);
    }

    async fillCheckboxSubscribe() {
        await this.page.locator(this.xpathCheckboxSubscribe).check();
    }

    async fillToggle() {
        await this.page.locator(this.xpathToggle).click();
    }

    async fillRate() {
        await this.page.locator(this.xpathRate).click();
    }

    async fillSubmitButton() {
        await this.page.locator(this.xpathSubmitButton).click();
    }
}

export default RegisterPage;