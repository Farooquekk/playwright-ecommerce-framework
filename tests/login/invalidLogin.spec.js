import {test,expect} from "../../fixtures/baseTest";
import users from "../../data/users.json";
import {LOGIN_MESSAGES} from "../../constants/messages";

test("TC-002 Invalid login",async({loginPage,page}) =>{

    await loginPage.open();

    await loginPage.login(
        users.invalidUser.username,
        users.invalidUser.password
    );

    await loginPage.verifyError(LOGIN_MESSAGES.INVALID_CREDENTIALS);

})