import {test,expect} from "@playwright/test";
import LoginPage from "../../pages/LoginPage";
import users from "../../data/users.json";

test("Empty Login",async({page}) =>{
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('','');
  await loginPage.verifyError("Epic sadface: Username is required");

})