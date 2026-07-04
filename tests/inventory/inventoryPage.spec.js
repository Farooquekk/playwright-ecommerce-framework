import {test} from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-005 Verify inventory page loads after successful login",async({loginPage,inventoryPage}) =>{
    await loginPage.open();

    await loginPage.login(users.standardUser.username,users.standardUser.password);

    await inventoryPage.verifyPageLoaded();
})