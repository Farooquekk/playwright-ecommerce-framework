import { test, expect } from "../../fixtures/baseTest";

import users from "../../data/users.json";
import customer from "../../data/customer.json";

test("TC-021 Verify order price calculation", async ({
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

    expect(await checkoutOverviewPage.getItemTotal())
        .toContain("$29.99");

    expect(await checkoutOverviewPage.getTax())
        .toContain("$2.40");

    expect(await checkoutOverviewPage.getTotal())
        .toContain("$32.39");
});