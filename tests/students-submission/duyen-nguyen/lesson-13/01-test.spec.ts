import { RegisterPage } from './01-pom';
import {test} from './fixture'

test('test1', async ({ page, materialBasePage }) => {
   
    const registerPage = new RegisterPage(page);
    const user = {
        username: 'Duyen Nguyen',
        email: 'ntcduyen@gmail.com',
        gender: 'female' as const,
        hobbies: 'traveling' as const,
        country: 'canada' as const,
        DoB: "1990-05-10",
        Bio: "Tên đầy đủ là Nguyễn Thị Cẩm Duyên",
    }

    await test.step('click Bài hoc 1, Register', async () => {
        await materialBasePage.gotoPage(materialBasePage.xpathRegisterPage);
    });

    await test.step('Nhập username', async () => {
        await registerPage.fillUsername(user.username);
    });

    await test.step('Nhập Email', async () => {
        await registerPage.fillEmail(user.email);
    });

    await test.step('Select Gender', async () => {
        await registerPage.checkGender(user.gender);
    });

    await test.step('Select Hobbies', async () => {
        await registerPage.checkHobbies(user.hobbies);
    });

    await test.step('Select Interests', async () => {
        await registerPage.selectInterest('Music');
    });

    await test.step('Select Country', async () => {
        await registerPage.selectCountry(user.country);
    });

    await test.step('Nhập Ngày Sinh', async () => {
        await registerPage.fillDateofBirth(user.DoB);
    });

    await test.step('Upload profile picture', async () => {
        await registerPage.choosePicture('tests/students-submission/duyen-nguyen/lesson-05/data-test/flower1.jpg');
    });

    await test.step('Fill Biography', async () => {
        await registerPage.fillBio(user.Bio);
    });

    await test.step('Click button register', async () => {
        await registerPage.clickRegister();
    });

    await test.step('Kiểm tra user đã được đăng ký đúng thông tin', async () => {
        await registerPage.verifyRegisterUser(user);
    });
});