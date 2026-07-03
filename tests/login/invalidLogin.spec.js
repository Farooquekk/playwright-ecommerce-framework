import {test,expect} from "@playwright/test";
import LoginPage from "../../pages/LoginPage";
import users from "../../data/users.json";
import LOGIN_MESSAGES from "../../constants/messages";

test("Invalid Login",async({page}) =>{

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        users.invalidUser.username,
        users.invalidUser.password
    );

    await loginPage.verifyError(LOGIN_MESSAGES.INVALID_CREDENTIALS);

})