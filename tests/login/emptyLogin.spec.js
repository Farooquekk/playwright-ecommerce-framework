import {test,expect} from "@playwright/test";
import LoginPage from "../../pages/LoginPage";
import users from "../../data/users.json";
import LOGIN_MESSAGES from "../../constants/messages";

test("Empty Login",async({page}) =>{
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('','');
  await loginPage.verifyError(LOGIN_MESSAGES.USERNAME_REQUIRED);

})