import {test,expect} from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-001 Verify valid login",async ({loginPage,page}) => {
    
    await loginPage.open();
    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);


})