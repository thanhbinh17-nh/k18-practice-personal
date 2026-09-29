import { test, expect, APIRequestContext} from '@playwright/test';
import { UserAPIPage } from './user.api.page';

test.describe('Create user sucess', () => {

    const date = Date.now();

    const accountUser = {
        name: "Duong test",
        email: `ngthuyduongg${date}@gmail.com`,
        password: "password",
        facebook: "https://facebook.com/newuser",
        avatar: "https://i.pravatar.cc/150?img=20",
        hobbies: "Reading, Coding",
        role: "user"
    };

    const accountAdmin = {
        email: "admin@example.com",
        password: "password"
    };

    let userAPIContext: APIRequestContext; //  API context dùng chung cho toàn bộ flow

    let userAPIPage: UserAPIPage;

    test.beforeAll(async ({playwright}) => {

       userAPIContext =  await playwright.request.newContext(); // Tạo context mới
       userAPIPage = new UserAPIPage(userAPIContext); // Truyền context vào POM

        const adminLogin = await userAPIPage.login(
            accountAdmin.email,
            accountAdmin.password
        );

        console.log(adminLogin);
    });


    test.afterAll(async () => {

        const deletedUser = await userAPIPage.deleteUser()
        console.log(deletedUser)

    });

    test('Step 1: Tạo user', async () => {

        const newUser = await userAPIPage.createUser(accountUser)

        expect(newUser.user).toBeTruthy();
        console.log(newUser)
    });

    test('Step 2: Lấy danh sách user và kiểm tra user vừa tạo', async () => {

        const listUser = await userAPIPage.getUser()

        expect(listUser).toBeDefined();
        console.log(listUser)

    });

});

