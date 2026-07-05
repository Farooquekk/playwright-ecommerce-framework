import {test,expect} from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-009 Verify every product has a price" ,async({loginPage,inventoryPage})=>{
    await loginPage.open();
    await loginPage.login(users.standardUser.username,users.standardUser.password);
    const productPrices = await inventoryPage.getAllProductPrices();
    expect(productPrices.length).toBe(6);

    for(const productPrice of productPrices){
        expect(productPrice).toContain("$");
    }
})