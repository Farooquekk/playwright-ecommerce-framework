import {test,expect} from "../../fixtures/baseTest";;
import users from "../../data/users.json";
import {LOGIN_MESSAGES} from "../../constants/messages";

test("TC-004 Empty login",async({loginPage,page}) =>{
  await loginPage.open();
  await loginPage.login('','');
  await loginPage.verifyError(LOGIN_MESSAGES.USERNAME_REQUIRED);

})