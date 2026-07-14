import { test, expect } from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-019 Verify Cancel button returns to cart", async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    page
}) => {

    await loginPage.open();

    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );

    await inventoryPage.addProductToCart("Sauce Labs Backpack");

    await inventoryPage.openCart();

    await cartPage.clickCheckout();

    await checkoutPage.clickCancel();

    await expect(page).toHaveURL(/cart.html/);

});