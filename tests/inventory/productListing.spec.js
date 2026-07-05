import {test,expect} from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-007 Verify six products are displayed", async ({loginPage,inventoryPage})=>{

   await loginPage.open();
   await loginPage.login(users.standardUser.username,users.standardUser.password);
   const productCount = await inventoryPage.getProductCount();
   expect(productCount).toBe(6);

})