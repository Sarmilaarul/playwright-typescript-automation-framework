import{Page,Locator} from "@playwright/test";

export class cartPage{

checkoutbutton:Locator;

constructor(page:Page){
this.checkoutbutton = page.locator(".check_out");
}

async checkout(){
 await this.checkoutbutton.click();
}
}