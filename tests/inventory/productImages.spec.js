import {test,expect} from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-011 Verify every product has an image",async({loginPage,inventoryPage}) =>{
    await loginPage.open();
    await loginPage.login(users.standardUser.username,users.standardUser.password);
    const productImageCount = await inventoryPage.getProductImageCount();
    expect(productImageCount).toBe(6);
})