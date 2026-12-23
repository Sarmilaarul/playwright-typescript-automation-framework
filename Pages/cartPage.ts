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
 await Promise.all([
     this.page.waitForLoadState('domcontentloaded'),
     product.locator(".cart_quantity_delete").click()
 ]);
}

async emptyCart(){
   return await this.emptyerrormsg.textContent();
    
}
async checkout(){
await this.checkoutbutton.click();
await this.page
    .getByText('Place Order', { exact: true })
    .waitFor({ state: 'visible' });
}


async clearCart() {
    await this.page.goto('/view_cart');
    await this.page.waitForLoadState('domcontentloaded');

    for (let attempt = 0; attempt < 20; attempt++) {
        if (await this.deleteButton.count() === 0) {
            break;
        }

        const currentCount = await this.deleteButton.count();
        const deleteButton = this.deleteButton.first();

        await Promise.all([
            this.page.waitForLoadState('domcontentloaded'),
            deleteButton.click()
        ]);

        await expect(this.deleteButton).toHaveCount(currentCount - 1, { timeout: 10000 });

        if (await this.deleteButton.count() === 0) {
            await this.page.waitForLoadState('domcontentloaded');
            break;
        }

        if (await this.deleteButton.count() >= currentCount) {
            await this.page.reload();
            await this.page.waitForLoadState('domcontentloaded');
        }
    }

    await expect(this.deleteButton).toHaveCount(0);
}

}