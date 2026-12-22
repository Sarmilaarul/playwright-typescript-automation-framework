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

test("TC:5-Verify subtotal and total for one product",async({productspage,cartpage,costsummarypage,cartCleanup })=>{
await productspage.gotoproductsPage();
const productDetails =await productspage.productFind(expproductName);
if (!productDetails) {
throw new Error("Product details not found for Blue Top");
}
await productspage.addtoCart(productDetails.card);
await productspage.gotoCartpage();
await cartpage.checkout();
const product = await cartpage.getbyProductname(expproductName);
const costText =(await costsummarypage.priceCheck(product));
const quantityText = await (await costsummarypage.quantitycheck(product)).textContent();
const cartprice = Number(costText?.split(" ")[1]) * Number(quantityText);
const totalprice = await costsummarypage.totalPrice();
const finaltotalprice = Number(totalprice?.split(" ")[1]);
await expect(finaltotalprice).toBe(cartprice);
console.log(finaltotalprice);
})

test("TC:6 - Verify total for multiple products", async ({
    productspage,
    cartpage,
    costsummarypage,
    cartCleanup
}) => {

    let sum = 0;

    // Step 1: Add all products to cart
    await productspage.gotoproductsPage();

    for (const data of testdata) {

        const productDetails =
            await productspage.productFind(data.productName);

        if (!productDetails) {
            throw new Error(
                `Product details not found for ${data.productName}`
            );
        }

        await expect(productDetails.productName)
            .toBe(data.productName);

        await productspage.addtoCart(productDetails.card);
    }

    // Step 2: Navigate to cart and checkout once
    await productspage.gotoCartpage();

    await cartpage.checkout();

    // Step 3: Calculate the total of all products
    for (const data of testdata) {

        const product =await cartpage.getbyProductname(data.productName);
        await expect(product).toBeVisible();
        const productPrice =await costsummarypage.priceCheck(product);
        const numericPrice =Number(productPrice?.replace(/[^\d]/g, ""));
        const quantityText =await (await costsummarypage.quantitycheck(product)).innerText();
        const quantity = Number(quantityText.trim());
        const lineTotal = numericPrice * quantity;
        sum += lineTotal;
        console.log(
            `${data.productName}: ${numericPrice} x ${quantity} = ${lineTotal}`
        );
    }

    const total = await costsummarypage.totalPrice();
    const expectedTotal =Number(total?.replace(/[^\d]/g, ""));
    console.log("Calculated total:", sum);
    console.log("Application total:", expectedTotal);

    await expect(
        sum,
        "Total price validation passed"
    ).toBe(expectedTotal);

});


test("TC:7-Remove one item from a multi-item cart",async({page,productspage,cartpage,costsummarypage,cartCleanup })=>{
    let sum=0;
    await productspage.gotoproductsPage();
for (const data of testdata) {
        const productDetails = await productspage.productFind(data.productName);
        if (!productDetails) {
            throw new Error(`Product details not found for ${data.productName}`);
        }
        await expect(productDetails.productName).toBe(data.productName);
        await productspage.addtoCart(productDetails.card);

    }

    await productspage.gotoCartpage();
    const product = await cartpage.getbyProductname(expproductName);
    await cartpage.deleteProduct(product);
    await expect(product).toBeHidden();
    console.log(expproductName+" deleted successfully");
    await cartpage.checkout();
    for(const data of testdata){

        if (data.productName === 'Blue Top') {
        continue;
    }
        const product = await cartpage.getbyProductname(data.productName);
     const productPrice =  await costsummarypage.priceCheck(product);
        const allproductPrice = Number(
            productPrice?.match(/[\d]+(?:\.\d+)?/)?.[0] ?? 0
        );
        const quantityText = await costsummarypage.quantitycheck(product);
        const quantity = Number((await quantityText.innerText()).trim());
        sum += allproductPrice * quantity;
    }
     const total = await costsummarypage.totalPrice();

    const expectedTotal = Number(
        total?.match(/[\d]+(?:\.\d+)?/)?.[0] ?? 0
    );

       await expect(sum).toBe(expectedTotal);
       console.log("Total price validation passed");
})


test("TC:8-Verify empty cart state", async ({
    page,
    productspage,
    cartpage
}) => {

    await productspage.gotoproductsPage();

    const productDetails =
        await productspage.productFind(expproductName);

    if (!productDetails) {
        throw new Error("Product details not found for Blue Top");
    }

    await productspage.addtoCart(productDetails.card);
    await productspage.gotoCartpage();

    const product =
        await cartpage.getbyProductname(expproductName);

    await cartpage.deleteProduct(product);

    console.log("Product is deleted successfully");

    await expect(await cartpage.emptyCart())
        .toContain("Cart is empty!");

    const productRows =
        page.locator("#cart_info_table tbody tr");

    await expect(productRows).toHaveCount(0);

    console.log(await cartpage.emptyCart());
});


test("TC:9=Verify cart after page refresh", async ({page,productspage,cartpage,cartCleanup}) => {

    await productspage.gotoproductsPage();

    const productDetails = await productspage.productFind(expproductName);

    if (!productDetails) {
        throw new Error("Product details not found for Blue Top");
    }

    await productspage.addtoCart(productDetails.card);
    await productspage.gotoCartpage();

    const cartDetails = await cartpage.getProductRow(expproductName);

    await expect(cartDetails.row).toHaveCount(1);
    await expect(cartDetails.quantity).toHaveText("1");
    await expect(cartDetails.price).toContainText(expPrice);
    await expect(cartDetails.name).toContainText(expproductName);
});


