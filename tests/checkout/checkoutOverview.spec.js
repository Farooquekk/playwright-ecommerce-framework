import { test, expect } from "../../fixtures/baseTest";

import users from "../../data/users.json";
import customer from "../../data/customer.json";

test("TC-020 Verify checkout overview page", async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    checkoutOverviewPage
}) => {

    await loginPage.open();

    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );

    await inventoryPage.addProductToCart("Sauce Labs Backpack");

    await inventoryPage.openCart();

    await cartPage.clickCheckout();

    await checkoutPage.fillCheckoutInformation(
        customer.customer1.firstName,
        customer.customer1.lastName,
        customer.customer1.postalCode
    );

    await checkoutPage.clickContinue();

    await checkoutOverviewPage.verifyOverviewPageLoaded();

    expect(await checkoutOverviewPage.getProductCount()).toBe(1);

    expect(await checkoutOverviewPage.getPaymentInfo())
        .toContain("SauceCard");

    expect(await checkoutOverviewPage.getShippingInfo())
        .toContain("Free Pony Express");
});