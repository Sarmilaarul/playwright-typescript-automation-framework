import { expect } from '@playwright/test';
import { test } from '../../Fixtures/baseTest';
import { orderTestData } from '../../test-data/orderTestData';

let productsArray =["Blue Top","Men Tshirt"];


test("TC:10-Submit payment with valid card details",async({productspage,cartpage,costsummarypage,paymentpage,invoicepage,addProductsToCart})=>{
await addProductsToCart(productsArray);
await productspage.gotoCartpage();
await cartpage.checkout();
await costsummarypage.placeorder();
await expect(paymentpage.name).toBeVisible();
    await expect(paymentpage.card).toBeVisible();
    await expect(paymentpage.cvc).toBeVisible();
    await expect(paymentpage.month).toBeVisible();
    await expect(paymentpage.year).toBeVisible();
    await expect(paymentpage.payButton).toBeEnabled();

    await paymentpage.paymentDetails(orderTestData.payment);
    const confirmation = invoicepage.waitForConfirmation();
    await paymentpage.completePayment();
    await confirmation;
})

test("TC:11-Submit payment with empty required fields",async({page,productspage,cartpage,costsummarypage,paymentpage,invoicepage,cartCleanup,addProductsToCart })=>{
await addProductsToCart(productsArray);
await productspage.gotoCartpage();
await cartpage.checkout();
await costsummarypage.placeorder(); 
await paymentpage.completePayment();
const nameIsValid = await paymentpage.name.evaluate((element: HTMLInputElement) => element.checkValidity());
await expect(nameIsValid).toBe(false);

const validationMessage = await paymentpage.name.evaluate(
    (element: HTMLInputElement) => element.validationMessage
);

await expect(validationMessage).toMatch(/fill out this field/i);
await expect(paymentpage.name).toBeVisible();
await expect(invoicepage.successMsg).toBeHidden();
await expect(page).not.toHaveURL(/\/payment_done/);
})
