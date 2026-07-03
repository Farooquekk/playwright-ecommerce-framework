import {test,expect} from "@playwright/test";
import LoginPage from "../../pages/LoginPage";
import users from "../../data/users.json";

test("Invalid Login",async({page}) =>{

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        users.invalidUser.username,
        users.invalidUser.password
    );

    await loginPage.verifyError("Epic sadface: Username and password do not match any user in this service");

})