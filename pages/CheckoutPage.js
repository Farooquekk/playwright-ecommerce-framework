import { expect } from "@playwright/test";

class CheckoutPage {

    constructor(page) {

        this.page = page;

        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.postalCode = page.locator('[data-test="postalCode"]');

        this.continueButton = page.locator('[data-test="continue"]');
        this.cancelButton = page.locator('[data-test="cancel"]');

        this.errorMessage = page.locator('[data-test="error"]');

    }

    async fillFirstName(firstName) {
        await this.firstName.fill(firstName);
    }

    async fillLastName(lastName) {
        await this.lastName.fill(lastName);
    }

    async fillPostalCode(postalCode) {
        await this.postalCode.fill(postalCode);
    }

    async clickContinue() {
        await this.continueButton.click();
    }

    async clickCancel() {
        await this.cancelButton.click();
    }

    async fillCheckoutInformation(firstName,lastName,postalCode){

        await this.fillFirstName(firstName);
        await this.fillLastName(lastName);
        await this.fillPostalCode(postalCode);

    }

    async continueCheckout(firstName,lastName,postalCode){

        await this.fillCheckoutInformation(firstName,lastName,postalCode);
        await this.clickContinue();

    }

    async verifyError(expectedMessage){
        await expect(this.errorMessage).toHaveText(expectedMessage);
    }

}

export default CheckoutPage;