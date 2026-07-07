import {test,expect} from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-012 Add single product to cart",async({loginPage,inventoryPage,cartPage})=>{
    
    await loginPage.open();
    await loginPage.login(users.standardUser.username,users.standardUser.password);

    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    const badge = await inventoryPage.getCartBadgeCount();
    expect(badge).toBe(1);

    await inventoryPage.openCart();
    const cartItems = await cartPage.getCartItemCount();
    expect(cartItems).toBe(1);

    const products = await cartPage.getProductNames();
    expect(products).toContain("Sauce Labs Backpack");
})