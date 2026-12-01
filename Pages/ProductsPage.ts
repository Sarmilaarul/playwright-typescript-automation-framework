
import { Locator, Page } from "@playwright/test";

export class ProductsPage {

    products: Locator;
    page: Page; 

    constructor(page: Page) {

        this.page = page; 

        this.products = page.locator(
            "//div[@class='overlay-content']/p"
        );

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
                    "xpath=ancestor::div[contains(@class,'product-image-wrapper')]"
                );

                await card.locator(
                    "xpath=.//a[normalize-space()='Add to cart']"
                ).first().click();

                
                const modal = this.page.locator("#cartModal");
            await modal.waitFor({ state: "visible" });

            await modal.getByRole("button", {
                name: "Continue Shopping"
            }).click();
                break; 
            }
        }

        
        if (!productFound) {
            throw new Error(`Product not found: ${productName}`);
        }
    }
}
