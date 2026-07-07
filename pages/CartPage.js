import {expect} from "@playwright/test";
import BasePage from "./BasePage";

class CartPage extends BasePage{
    constructor(page){
        super(page);

        this.cartItems = page.locator(".cart_item");
        this.productNames = page.locator(".inventory_item_name");
        this.productPrices = page.locator(".inventory_item_price");
        this.checkoutButton = page.locator('[data-test="checkout"]');

    }

    async getCartItemCount(){
        return await this.cartItems.count();
    }

    async getProductNames(){
        return await this.productNames.allTextContents();
    }

    async getProductPrices(){
        return await this.productPrices.allTextContents();
    }

    async clickCheckout(){
        await this.checkoutButton.click();
    }

    async verifyCheckoutButtonVisible() {
        await expect(this.checkoutButton).toBeVisible();
    }
}

export default CartPage;