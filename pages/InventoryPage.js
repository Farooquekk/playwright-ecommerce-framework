import {expect} from "@playwright/test";
import BasePage from "./BasePage";

class InventoryPage extends BasePage{

    constructor(page){
        super(page);

        this.pageTitle = page.locator('.title');
        this.inventoryItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.productImages = page.locator('.inventory_item_img img');
        this.addToCartButtons = page.locator('button.btn_inventory');
        this.cartBadge = page.locator(".shopping_cart_badge");
        this.cartIcon = page.locator(".shopping_cart_link");
    }

    async verifyPageLoaded(){
        await expect(this.page).toHaveURL(/inventory.html/);
        await expect(this.pageTitle).toHaveText('Products');
    }

    async getPageTitle(){
        return await this.pageTitle.innerText();
    }

    async getProductCount(){
        return await this.inventoryItems.count();
    }

    async getAllProductNames(){
        return await this.productNames.allTextContents();
    }

    async getAllProductPrices(){
        return await this.productPrices.allTextContents();
    }

    async getAddToCartButtonCount(){
        return await this.addToCartButtons.count();
    }

    async getProductImageCount(){
        return await this.productImages.count();
    }


    async addProductToCart(productName){
        await this.page.locator(".inventory_item").filter({
            hasText:productName
        }).locator("button").click();
    }

    async getCartBadgeCount(){
        return Number(await this.cartBadge.innerText());
    }

    async openCart(){
        await this.cartIcon.click();
    }

    async addMultipleProducts(productNames){
        for(const product of productNames){
            await this.addProductToCart(product);
        }
    }

}

export default InventoryPage;