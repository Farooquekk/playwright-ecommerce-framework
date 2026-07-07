import { test } from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-016 Verify Checkout button is visible", async ({loginPage,inventoryPage,cartPage}) => {

    await loginPage.open();

    await loginPage.login(users.standardUser.username,users.standardUser.password);

    await inventoryPage.addProductToCart("Sauce Labs Backpack");

    await inventoryPage.openCart();

    await cartPage.verifyCheckoutButtonVisible();

});