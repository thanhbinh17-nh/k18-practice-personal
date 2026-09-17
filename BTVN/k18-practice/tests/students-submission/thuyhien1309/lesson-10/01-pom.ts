import { test } from "@playwright/test";
import { Page, Locator } from "@playwright/test";

class MaterialBasePage {
    page: Page;
    xpathRegisterPage: string;
    xpathProductPage: string;
    cssTodoPage: string;
    personalNote: Locator;

    constructor(page: Page, xpathRegisterPage: string, xpathProductPage: string, cssTodoPage: string, personalNote: string) {
        this.page = page;
        this.xpathRegisterPage = xpathRegisterPage;
        this.xpathProductPage = xpathProductPage;
        this.cssTodoPage = cssTodoPage;
        this.personalNote = page.locator(personalNote);
    }
    openMaterialPage() {
        // Phương thức rỗng
    }

    gotoPage(pageName: string) {
        // Phương thức rỗng
    }


}
export class RegisterPage extends MaterialBasePage {
    xpathUsername: string;
    xpathEmail: string;
    xpathGenderMale: string;
    xpathGenderFemale: string
    constructor(page: Page, xpathRegisterPage: string, xpathProductPage: string, cssTodoPage: string, personalNote: string, xpathUsername: string, xpathEmail: string, xpathGenderMale: string, xpathGenderFemale: string) {
        super(page, xpathRegisterPage, xpathProductPage, cssTodoPage, personalNote);
        this.xpathUsername = xpathUsername;
        this.xpathEmail = xpathEmail;
        this.xpathGenderMale = xpathGenderMale;
        this.xpathGenderFemale = xpathGenderFemale;
    }
    fillUsername() {
    }
    fillEmail() {
    }
    checkGender() {
    }

}