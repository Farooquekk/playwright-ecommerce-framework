import { test } from "../../fixtures/baseTest";
import users from "../../data/users.json";
import {CHECKOUT_MESSAGES} from "../../constants/checkoutMessages";

test("TC-018 Verify required checkout fields", async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage
}) => {

    await loginPage.open();

    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );

    await inventoryPage.addProductToCart("Sauce Labs Backpack");

    await inventoryPage.openCart();

    await cartPage.clickCheckout();

    // Leave all fields empty
    await checkoutPage.clickContinue();

    await checkoutPage.verifyError(
        CHECKOUT_MESSAGES.FIRST_NAME_REQUIRED
    );

});