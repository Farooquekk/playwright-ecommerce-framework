import { test, expect } from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-014 Verify cart product price",async({loginPage,inventoryPage,cartPage})=>{

    await loginPage.open();
    await loginPage.login(users.standardUser.username,users.standardUser.password);

    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.openCart();

    const prices = await cartPage.getProductPrices();
    expect(prices).toContain("$29.99");
})