import {test,expect} from "@playwright/test";
import LoginPage from "../../pages/LoginPage";
import users from "../../data/users.json";

test("Locked User Login", async({page}) =>{
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        users.lockedUser.username,
        users.lockedUser.password

    )

    await loginPage.verifyError("Epic sadface: Sorry, this user has been locked out.");


})