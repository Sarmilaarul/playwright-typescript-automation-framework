import { Page, Locator } from "@playwright/test";

export class invoicePage{
    successMsg:Locator;

    constructor(page:Page){
        this.successMsg = page.locator("//section[@id='form']/div/div/div/p");
    }

}
