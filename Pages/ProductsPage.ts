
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
    await this.page.goto("https://automationexercise.com/products");
    }

    async productFind(productName: string) {

        const size = await this.products.count();

        let productFound = false; 

        for (let i = 0; i < size; i++) {

            const actualProduct =
                await this.products.nth(i).textContent();

            if (actualProduct?.trim() == productName) {

                console.log("Product found: " + productName);

                productFound = true; 

                const card = this.products.nth(i).locator(
                    "xpath=ancestor::div[contains(@class,'product-image-wrapper')]" );
                const price = await card.getByText("Rs").first().innerText();
                console.log("The price is ="+price);
                return {card,price,productName};
               
                
            }
            
        }
       if (!productFound) {
            throw new Error(`Product not found: ${productName}`);
        }
    }


async addtoCart(card: Locator) {

    const modal = this.page.locator("#cartModal");

    const addToCartButton = card.locator(
        "xpath=.//a[normalize-space()='Add to cart']"
    ).first();

    await addToCartButton.click();

    await modal.waitFor({
        state: "visible",
        timeout: 15000
    });

    const continueButton = modal.getByRole("button", {
        name: "Continue Shopping"
    });

    await continueButton.click();

    await modal.waitFor({
        state: "hidden",
        timeout: 15000
    });
}

    
     async gotoviewProductpage(card:Locator){
       const viewProductLink = card.locator('a[href*="/product_details/"]');
       await viewProductLink.waitFor({ state: 'attached', timeout: 15000 });

       const href = await viewProductLink.getAttribute('href');
       if (!href) {
           throw new Error('Product details link not found');
       }

       await this.page.goto(new URL(href, this.page.url()).toString());
     }
    
    async gotoCartpage(){
    await this.cartPage.click();
}

}
