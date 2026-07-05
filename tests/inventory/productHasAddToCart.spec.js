import {test,expect} from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-010 Verify every product has an Add to Cart button",async({loginPage,inventoryPage})=>{
      await loginPage.open();
      await loginPage.login(users.standardUser.username,users.standardUser.password);

      const buttonCount = await inventoryPage.getAddToCartButtonCount();
      expect(buttonCount).toBe(6);
})