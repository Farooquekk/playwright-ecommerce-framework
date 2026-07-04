import {expect} from "@playwright/test";
class InventoryPage{

    constructor(page){
        this.page = page;

        this.pageTitle = page.locator('.title');
    }

    async verifyPageLoaded(){
        await expect(this.page).toHaveURL(/inventory.html/);
        await expect(this.pageTitle).toHaveText('Products');
    }

    async getPageTitle(){
        return await this.pageTitle.innerText();
    }

}

export default InventoryPage;