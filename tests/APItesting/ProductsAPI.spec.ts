import { test, expect, request } from "@playwright/test";


test("API001-Get all products list", async () => {

   const apicontext = await request.newContext();
   try{
   const response = await apicontext.get("https://automationexercise.com/api/productsList");
   expect(response.ok()).toBeTruthy();
   expect(response.status()).toBe(200);
   const productdata = await response.json();
   await expect(productdata.products.length).toBeGreaterThan(0);
   console.log(productdata.products[0]);
   const firstproduct = productdata.products[0]
   await expect(firstproduct).toHaveProperty('id');
   await expect(firstproduct).toHaveProperty('name');
   await expect(firstproduct).toHaveProperty('price');
   await expect(firstproduct).toHaveProperty('brand');
   await expect(firstproduct).toHaveProperty('category');
   }
   catch (error) {
        console.error("API test failed:", error);
        throw error;
   }
   finally{
   await apicontext.dispose();
   }
})

