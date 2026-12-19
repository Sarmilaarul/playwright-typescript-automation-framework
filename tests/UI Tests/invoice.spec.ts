import { expect } from '@playwright/test';
import { test } from '../../Fixtures/baseTest';
import { readExcel } from '../../Utils/excelutils';
import { orderTestData } from '../../test-data/orderTestData';
import * as fs from 'fs';

let expproductName ="Blue Top";
let expPrice= "Rs. 500";
let productsArray =["Blue Top","Men Tshirt"];
interface ProductTestData {
    productName: string;
}
const testdata = readExcel("productdata.xlsx","Products") as ProductTestData[];

test("TC:12-Download invoice after successful order",async({productspage,cartpage,costsummarypage,paymentpage,invoicepage})=>{
await productspage.gotoproductsPage();
for(const data of productsArray){
const productDetails=await productspage.productFind(data);
if (!productDetails) {
throw new Error(`Product details not found for ${data}`);
}
await productspage.addtoCart(productDetails.card);
}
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
    await paymentpage.completePayment();
    await expect(invoicepage.successMsg).toContainText('Congratulations! Your order has been confirmed!' );
    console.log( (await invoicepage.getSuccessmsg()).textContent());
    const download=await invoicepage.downloadInvoice();
    console.log("Invoice is downloaded successfully");
    await expect(download.suggestedFilename()).toBe('invoice.txt');
})

test("TC:13-Verify invoice amount matches order amount",async({productspage,cartpage,costsummarypage,paymentpage,invoicepage})=>{

await productspage.gotoproductsPage();
for(const data of productsArray){
const productDetails=await productspage.productFind(data);
if (!productDetails) {
throw new Error(`Product details not found for ${data}`);
}
await productspage.addtoCart(productDetails.card);
}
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
    await paymentpage.completePayment();
    await expect(await invoicepage.successMsg).toContainText('Congratulations! Your order has been confirmed!' );
    console.log(await (await invoicepage.getSuccessmsg()).textContent());
    const download=await invoicepage.downloadInvoice();
    console.log("Invoice is downloaded successfully");
    await expect(download.suggestedFilename()).toBe('invoice.txt');
    const invoiceContent = fs.readFileSync("downloads/invoice.txt",'utf-8')
    console.log(invoiceContent);
    const invoiceAmount =  invoiceContent.match(/amount is (\d+)/);
    if (!invoiceAmount) {
    throw new Error("Invoice total not found");
}
    
const invoiceTotal = Number(invoiceAmount[1]);
    console.log(invoiceTotal);
    await expect(invoiceTotal).toBe(totalorderPrice);
})