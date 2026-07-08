import { test, expect } from "../../fixtures/baseTest";
import users from "../../data/users.json";
import customer from "../../data/customer.json";

test("TC-017 Verify checkout information", async ({loginPage,inventoryPage,cartPage,checkoutPage,page }) => {

    await loginPage.open();

    await loginPage.login(users.standardUser.username,users.standardUser.password);

    await inventoryPage.addProductToCart("Sauce Labs Backpack");

    await inventoryPage.openCart();

    await cartPage.clickCheckout();

    await checkoutPage.continueCheckout(customer.customer1.firstName,customer.customer1.lastName,customer.customer1.postalCode);

    await expect(page).toHaveURL(/checkout-step-two.html/);

});