import{Page,Locator,expect} from "@playwright/test";
import { basepage } from "./basepage";

export class cartPage extends basepage{

checkoutbutton:Locator;
cartproductName:Locator;
cartPrice:Locator;
cartQuantity:Locator;
emptyerrormsg:Locator;
deleteButton:Locator;

constructor(page:Page){
super(page);
this.checkoutbutton = page.locator(".check_out");
this.cartproductName = page.locator(".cart_description");
this.cartPrice = page.locator(".cart_price");
this.cartQuantity = page.locator(".cart_quantity");
this.deleteButton = page.locator(".cart_quantity_delete");
this.emptyerrormsg = page.locator("#empty_cart");

}


async cartCheck(){
 return {name:this.cartproductName,
        price:this.cartPrice,
        quantity:this.cartQuantity
 }
}
async getProductRow(productName: string) {
    const productRow = this.page.locator('#cart_info_table tbody tr')
        .filter({ hasText: productName });

    return {
        row: productRow,
        name: productRow.locator('.cart_description'),
        price: productRow.locator('.cart_price'),
        quantity: productRow.locator('.cart_quantity')
    };
}

async deleteProduct(product:Locator){
 await product.locator(".cart_quantity_delete").click();
}

async emptyCart(){
   return await this.emptyerrormsg.textContent();
    
}
async checkout(){
 await this.checkoutbutton.click();
}


async clearCart() {
    await this.page.goto('/view_cart');

    while (await this.deleteButton.count() > 0) {
        const currentCount = await this.deleteButton.count();

        await this.deleteButton.first().click();
        await expect(this.deleteButton).toHaveCount(currentCount - 1);

        await this.page.waitForLoadState('domcontentloaded');
    }

    await expect(this.deleteButton).toHaveCount(0);
}

}