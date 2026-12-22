
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { ProductsPage } from '../Pages/ProductsPage';
import { cartPage } from '../Pages/cartPage';
import { costSummary } from '../Pages/costSummary';
import { paymentPage } from '../Pages/paymentPage';
import { invoicePage } from '../Pages/invoicePage';
import { productDetailspage } from '../Pages/productDetailspage';

type Myfixtures = {
    loginpage: LoginPage;
    productspage: ProductsPage;
    cartpage: cartPage;
    costsummarypage: costSummary;
    paymentpage: paymentPage;
    invoicepage: invoicePage;
    productdetails: productDetailspage;
    cartCleanup: void;
    addProductsToCart: (productNames: string[]) => Promise<void>;
};

export const test = base.extend<Myfixtures>({

    loginpage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    productspage: async ({ page }, use) => {
        await use(new ProductsPage(page));
    },

    productdetails: async ({ page }, use) => {
        await use(new productDetailspage(page));
    },

    cartpage: async ({ page }, use) => {
        await use(new cartPage(page));
    },

    costsummarypage: async ({ page }, use) => {
        await use(new costSummary(page));
    },

    paymentpage: async ({ page }, use) => {
        await use(new paymentPage(page));
    },

    invoicepage: async ({ page }, use) => {
        await use(new invoicePage(page));
    },

    addProductsToCart: async ({ page, productspage }, use) => {
        await use(async (productNames: string[]) => {
            await productspage.gotoproductsPage();

            for (const productName of productNames) {
                const productDetails =
                    await productspage.productFind(productName);

                if (!productDetails) {
                    throw new Error(
                        `Product details not found for ${productName}`
                    );
                }

                await productspage.addtoCart(productDetails.card);
            }
        });
    },

    cartCleanup: async ({ page }, use) => {
    const cartpage = new cartPage(page);

    // Clean existing cart before the test
    await cartpage.clearCart();

    await use();

    // Clean cart after the test
    await cartpage.clearCart();
},
});
export { expect };
