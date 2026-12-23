import{Page,Locator} from '@playwright/test';
import { basepage } from './basepage';

export class costSummary extends basepage{
    
    page:Page;
    placeOrderbutton:Locator;
    products:Locator;
    price:Locator;
    quantity:Locator;
    title:Locator;
    

    constructor(page:Page){
        super(page);
        this.page=page;
        this.placeOrderbutton = page.getByText("Place Order");
        this.products = page.locator("tr");
        this.price = page.locator(".cart_total_price");
        this.quantity = page.locator(".cart_quantity");
        this.title = page.getByText("Shopping Cart");
    }

 async priceCheck(product:Locator){

   return product.locator(".cart_total_price").textContent();
    }

    async quantitycheck(product:Locator){
       return product.locator(".cart_quantity");
    }

    async totalPrice(){
     return this.page.locator(".cart_total_price").last().textContent();
    }

    async placeorder(){
        await this.placeOrderbutton.click();
        await this.page
            .locator("input[data-qa='name-on-card']")
            .waitFor({ state: 'visible' });
    }
}