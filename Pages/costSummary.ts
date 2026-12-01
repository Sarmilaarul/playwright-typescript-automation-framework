import{Page,Locator} from '@playwright/test';

export class costSummary{
    
    placeOrderbutton:Locator;

    constructor(page:Page){
        this.placeOrderbutton = page.getByText("Place Order");
    }

    async placeorder(){
        await this.placeOrderbutton.click();
    }
}