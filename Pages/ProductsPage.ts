
import { Locator, Page } from "@playwright/test";

export class ProductsPage {

    products: Locator;
    page: Page; 
    viewProduct:Locator;
    cartPage:Locator;

    constructor(page: Page) {

        this.page = page; 
        this.products = page.locator("//div[@class='overlay-content']/p");
        this.viewProduct = page.getByRole('link',{name:"View Product"});
        this.cartPage = page.getByRole('link',{name:" Cart"});

    }

    async gotoproductsPage(){
    await this.page.goto('/products');
    await this.page.waitForLoadState('domcontentloaded');
    }

    async productFind(productName: string) {
        const card = this.page
            .locator('.product-image-wrapper')
            .filter({ has: this.page.getByText(productName, { exact: true }) })
            .first();

        await card.waitFor({ state: 'visible' });

        const price = await card.getByText(/Rs\./).first().innerText();

        return { card, price, productName };
    }


async addtoCart(card: Locator) {

    const modal = this.page.locator("#cartModal");

    const addToCartButton = card.locator(
        "xpath=.//a[normalize-space()='Add to cart']"
    ).first();

    await addToCartButton.click();

    await modal.waitFor({ state: "visible" });

    const continueButton = modal.getByRole("button", {
        name: "Continue Shopping"
    });

    await continueButton.click();

    await modal.waitFor({ state: "hidden" });
}

    
     async gotoviewProductpage(card:Locator){
       const viewProductLink = card.locator('a[href*="/product_details/"]');
       const href = await viewProductLink.getAttribute('href');
       if (!href) {
           throw new Error('Product details link not found');
       }

       await this.page.goto(new URL(href, this.page.url()).toString());
     }
    
    async gotoCartpage(){
    await this.cartPage.click();
    await Promise.race([
        this.page.locator('#cart_info_table').waitFor({ state: 'visible' }),
        this.page.locator('#empty_cart').waitFor({ state: 'visible' }),
    ]);
}

}
