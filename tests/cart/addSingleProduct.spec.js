import {test,expect} from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-015 Verify multiple products can be added",async({loginPage,inventoryPage,cartPage})=>{
    
    await loginPage.open();
    await loginPage.login(users.standardUser.username,users.standardUser.password);

    await inventoryPage.addMultipleProducts([
        "Sauce Labs Backpack",
        "Sauce Labs Bike Light"
    ]);

    const badge = await inventoryPage.getCartBadgeCount();

    expect(badge).toBe(2);

    await inventoryPage.openCart();

    const products = await cartPage.getProductNames();

    expect(products).toContain("Sauce Labs Backpack");
    expect(products).toContain("Sauce Labs Bike Light");
})