import { Page, Locator, expect } from "@playwright/test";

export class MaterialBasePage {
    page: Page;
    xpathRegisterPage: string = '//a[@href="01-xpath-register-page.html"]';
    xpathProductPage: string = '//a[@href="02-xpath-product-page.html"]';
    cssTodoPage: string = 'a[href="03-xpath-todo-list.html"]';
    personalNote: Locator;

    constructor(page: Page) {
        this.page = page;
        this.personalNote = page.locator('a[href="04-xpath-personal-notes.html"]');
    }
    
    async openMaterialPage() {
        const materialHomePage = 'https://material.playwrightvn.com/';
        await this.page.goto(materialHomePage);
    }

    async gotoPage(pageName: string) {
        await this.page.locator(pageName).click();
    }
}

export class RegisterPage extends MaterialBasePage {
    xpathUsername: string = '//input[@id="username"]';
    xpathEmail: string = '//input[@id="email"]';
    xpathGenderMale: string = '//input[@id="male"]';
    xpathGenderFemale: string = '//input[@id="female"]';
    xpathDateOfBirth: string = '//input[@id="dob"]';
    xpathProfilePicture: string = '//input[@id="profile"]';
    xpathBiography: string = '//textarea[@id="bio"]';
    xpathRegister: string = '//button[text()="Register"]';

    constructor(page: Page) {
        super(page);
    }

    async fillUsername(username: string) {
        await this.page.locator(this.xpathUsername).fill(username);
    }

    async fillEmail(email: string) {
        await this.page.locator(this.xpathEmail).fill(email);
    }

    async checkGender(gender: 'male' | 'female') {
        const xpath = gender === 'male' ? this.xpathGenderMale : this.xpathGenderFemale;
        await this.page.locator(xpath).check();
    }

    async checkHobbies(hobbies: 'reading' | 'traveling' | 'cooking') {
        await this.page.locator(`//input[@id="${hobbies}"]`).check();
    }

    async selectInterest(interest: 'Technology' | 'Science' | 'Art' | 'Music' | 'Sports') {
        await this.page.locator(`//select[@id="interests"]`).selectOption(`${interest}`);
    }

    async selectCountry(country: 'usa' | 'canada' | 'uk' | 'australia') {
        await this.page.locator(`//select[@id="country"]`).selectOption(`${country}`);
    }

    async fillDateofBirth(dob: string) {
        await this.page.locator(this.xpathDateOfBirth).fill(dob);
    }

    async choosePicture(file: string) {
        await this.page.locator(this.xpathProfilePicture).setInputFiles(file);
    }

    async fillBio(bio: string) {
        await this.page.locator(this.xpathBiography).fill(bio);
    }

    async clickRegister() {
        await this.page.locator(this.xpathRegister).click();
    }

    //tìm đúng dòng email của user, sau đó kiểm tra nội dung trong các cột của dòng đó
    getUserRow(email: string): Locator {
        return this.page.locator(`//table[@id="userTable"]//tbody/tr[td[3][text()="${email}"]]`);
    }

    async verifyRegisterUser(user: {
        username: string;
        email: string;
        gender: string;
        hobbies: string;
        country: string;
        DoB: string;
        Bio: string;
    })
    {
        const row = this.getUserRow(user.email);
        const info = row.locator('td:nth-child(4)');
        await expect(row).toHaveCount(1);
        await expect(row.locator('td:nth-child(2)')).toHaveText(user.username);
        await expect(row.locator('td:nth-child(3)')).toHaveText(user.email);
        await expect(info).toContainText(`Gender: ${user.gender}`);
        await expect(info).toContainText(`Hobbies: ${user.hobbies}`);
        await expect(info).toContainText(`Country: ${user.country}`);
        await expect(info).toContainText(`Date of Birth: ${user.DoB}`);
        await expect(info).toContainText(`Biography: ${user.Bio}`);
    }
}