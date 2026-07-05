import {test,expect} from "../../fixtures/baseTest";
import users from "../../data/users.json";

test("TC-008 Verify every product has a name",async({loginPage,inventoryPage})=>{
    await loginPage.open();
    await loginPage.login(users.standardUser.username,users.standardUser.password);
    const productNames = await inventoryPage.getAllProductNames();
    expect(productNames.length).toBe(6);

    for(const name of productNames){
        expect(name).not.toBe("");
    }
    
});