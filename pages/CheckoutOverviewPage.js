import { expect } from "@playwright/test";

class CheckoutOverviewPage {
    constructor(page) {
        this.page = page;

        this.title = page.locator(".title");

        this.cartItems = page.locator(".cart_item");

        this.paymentInfo = page.locator('[data-test="payment-info-value"]');

        this.shippingInfo = page.locator('[data-test="shipping-info-value"]');

        this.itemTotal = page.locator(".summary_subtotal_label");

        this.tax = page.locator(".summary_tax_label");

        this.total = page.locator(".summary_total_label");

        this.finishButton = page.locator('[data-test="finish"]');
    }

    async verifyOverviewPageLoaded() {
        await expect(this.title).toHaveText("Checkout: Overview");
    }

    async getProductCount() {
        return await this.cartItems.count();
    }

    async getPaymentInfo() {
        return await this.paymentInfo.innerText();
    }

    async getShippingInfo() {
        return await this.shippingInfo.innerText();
    }

    async getItemTotal() {
        return await this.itemTotal.innerText();
    }

    async getTax() {
        return await this.tax.innerText();
    }

    async getTotal() {
        return await this.total.innerText();
    }

    async finishOrder() {
        await this.finishButton.click();
    }
}

export default CheckoutOverviewPage;