import { Locator, Page } from '@playwright/test';

export class productDetailspage{
page:Page;
productDetails:Locator;
quantity:Locator;
addtoCart:Locator;
viewCart:Locator;

constructor(page:Page){
this.page = page;
this.productDetails = page.getByRole('link',{name:"View Product"});
this.quantity = page.locator("#quantity");
this.addtoCart =page.getByRole('button',{name:"Add to cart"});
this.viewCart = page.getByRole('link',{name:"View Cart"});
}

async gotoproductDetailspage(productName:String){
 await this.productDetails.click();
}

async increaseQuantity(num:string){
 await this.quantity.fill(num);
}

async gotoCart(){
    await this.addtoCart.click();
    await this.page.locator('#cartModal').waitFor({ state: 'visible' });
    await this.viewCart.waitFor({ state: 'visible' });
    await this.viewCart.click();
}
}