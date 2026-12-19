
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

cartCleanup: async ({ page }, use) => {
    const cartpage = new cartPage(page);

    await use();

    await cartpage.clearCart();
},
});

export { expect };
