import { test, expect } from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-013 Verify cart contains correct product",async({loginPage,inventoryPage,cartPage})=>{

    await loginPage.open();
    await loginPage.login(users.standardUser.username,users.standardUser.password);

    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.openCart();
    const products = await cartPage.getProductNames();
    expect(products).toContain("Sauce Labs Backpack");
})