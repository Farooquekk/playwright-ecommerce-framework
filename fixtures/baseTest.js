import {test as base, expect} from "@playwright/test";
import LoginPage from "../pages/LoginPage";
import InventoryPage from "../pages/InventoryPage";

export const test = base.extend({
    loginPage : async ({page},use) =>{
       await use(new LoginPage(page));
    },

    inventoryPage: async({page},use) =>{
        await use(new InventoryPage(page));
    }
});

export {expect};