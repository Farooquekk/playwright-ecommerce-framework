import {test,expect} from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-006 Verify inventory page title",async({loginPage,inventoryPage}) =>{
    await loginPage.open();
    await loginPage.login(users.standardUser.username,users.standardUser.password);
    const pageTitle = await inventoryPage.getPageTitle();
    expect(pageTitle).toBe("Products");
})
