import {expect} from "@playwright/test";

class CartPage{
    constructor(page){
        this.page = page;

        this.cartItems = page.locator(".cart_item");
        this.productNames = page.locator(".inventory_item_name");
    }

    async getCartItemCount(){
        return await this.cartItems.count();
    }

    async getProductNames(){
        return await this.productNames.allTextContents();
    }
}

export default CartPage;