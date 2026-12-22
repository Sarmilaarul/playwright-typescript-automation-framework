import { expect } from '@playwright/test';
import { test } from '../../Fixtures/baseTest';
import { orderTestData } from '../../test-data/orderTestData';
import * as fs from 'fs';

let productsArray =["Blue Top","Men Tshirt"];

test("TC:12-Download invoice after successful order",async({productspage,cartpage,costsummarypage,paymentpage,invoicepage,addProductsToCart})=>{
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
    const download=await invoicepage.downloadInvoice();
    await expect(download.suggestedFilename()).toBe('invoice.txt');
})

test("TC:13-Verify invoice amount matches order amount",async({productspage,cartpage,costsummarypage,paymentpage,invoicepage,addProductsToCart})=>{
await addProductsToCart(productsArray);
await productspage.gotoCartpage();
await cartpage.checkout();
const totalprice=await costsummarypage.totalPrice();
const totalorderPrice = Number(totalprice?.split(" ")[1].trim());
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
    const download=await invoicepage.downloadInvoice();
    await expect(download.suggestedFilename()).toBe('invoice.txt');
    const invoiceContent = fs.readFileSync("downloads/invoice.txt",'utf-8')
    const invoiceAmount =  invoiceContent.match(/amount is (\d+)/);
    if (!invoiceAmount) {
    throw new Error("Invoice total not found");
}
    
const invoiceTotal = Number(invoiceAmount[1]);
    await expect(invoiceTotal).toBe(totalorderPrice);
})