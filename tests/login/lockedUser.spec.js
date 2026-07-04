import {test,expect} from "../../fixtures/baseTest";
import users from "../../data/users.json";
import {LOGIN_MESSAGES} from "../../constants/messages";

test("TC-003 Locked user login", async({loginPage,page}) =>{
    await loginPage.open();

    await loginPage.login(
        users.lockedUser.username,
        users.lockedUser.password

    )

    await loginPage.verifyError(LOGIN_MESSAGES.LOCKED_USER);


})