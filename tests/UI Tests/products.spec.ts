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

//test.describe.configure({mode:'parallel'});//to run the test in same file parallel and serial for inter dependent mode
test("TC:1- Verify product details on product listing", async({browser,page,productspage})=>{

await productspage.gotoproductsPage();

const productDetails =await productspage.productFind("Blue Top");
await expect(productDetails?.price).toBe(expPrice);
await expect(productDetails?.productName).toBe(expproductName);

});

test("TC:2 - Add one product to cart", async({productspage,cartpage,cartCleanup})=>{
await productspage.gotoproductsPage();
const productDetails =await productspage.productFind(expproductName);
if (!productDetails) {
throw new Error("Product details not found for Blue Top");
}
await productspage.addtoCart(productDetails.card);
await productspage.gotoCartpage();
const cartDetails = await cartpage.getProductRow(expproductName);
    await expect(cartDetails.name).toBeVisible();
    await expect(cartDetails.name).toContainText(expproductName);

    await expect(cartDetails.price).toBeVisible();
    await expect(cartDetails.price).toContainText(expPrice);

    await expect(cartDetails.quantity).toBeVisible();
    await expect(cartDetails.quantity).toHaveText("1");
});


test("TC:3 - Add multiple different products to cart", async ({productspage, cartpage,cartCleanup}) => {


    await productspage.gotoproductsPage();

    for (const data of testdata) {
        const productDetails = await productspage.productFind(data.productName);
        if (!productDetails) {
            throw new Error(`Product details not found for ${data.productName}`);
        }

        await productspage.addtoCart(productDetails.card);
    }


    await productspage.gotoCartpage();
    for (const data of testdata) {

        const product = await cartpage.getbyProductname(data.productName);

        await expect(product).toBeVisible();

        await expect(product.locator('.cart_description'))
            .toContainText(data.productName);

        await expect(product.locator('.cart_price')).toBeVisible();

        await expect(product.locator('.cart_quantity')).toHaveText("1");
    }
});



test("TC:4 - Verify product quantity before adding to cart", async ({productspage,productdetails,cartpage,cartCleanup}) => {

    await productspage.gotoproductsPage();

    const productDetails = await productspage.productFind(expproductName);

    if (!productDetails) {
        throw new Error(`Product details not found for ${expproductName}`);
    }

    const card = productDetails.card;

    await productspage.gotoviewProductpage(card);

    await expect(productdetails.quantity).toBeVisible({ timeout: 15000 });
    await expect(productdetails.quantity).toBeEditable({ timeout: 15000 });

    await productdetails.increaseQuantity("2");

    await productdetails.gotoCart();

    const cartDetails = await cartpage.getProductRow(expproductName);

    await expect(cartDetails.quantity).toBeVisible();
    await expect(cartDetails.quantity).toHaveText("2");
});


