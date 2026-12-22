import { expect } from '@playwright/test';
import { test } from '../../Fixtures/baseTest';
import { readExcel } from '../../Utils/excelutils';
import { orderTestData } from '../../test-data/orderTestData';

let expproductName ="Blue Top";
let expPrice= "Rs. 500";
let productsArray =["Blue Top","Men Tshirt"];
interface ProductTestData {
    productName: string;
}
const testdata = readExcel("productdata.xlsx","Products") as ProductTestData[];


test("TC:10-Submit payment with valid card details",async({productspage,cartpage,costsummarypage,paymentpage,invoicepage})=>{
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
    console.log(await (invoicepage.successMsg).textContent());
})

test("TC:11-Submit payment with empty required fields",async({productspage,cartpage,costsummarypage,paymentpage,invoicepage,cartCleanup })=>{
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
await paymentpage.completePayment();
const nameIsValid = await paymentpage.name.evaluate((element: HTMLInputElement) => element.checkValidity());
await expect(nameIsValid).toBe(false);

const validationMessage = await paymentpage.name.evaluate(
    (element: HTMLInputElement) => element.validationMessage
);

await expect(validationMessage).toMatch(/fill out this field/i);
await expect(invoicepage.successMsg).toHaveCount(0);
console.log("The error message is : "+validationMessage);
await expect(invoicepage.successMsg).toHaveCount(0);
})
