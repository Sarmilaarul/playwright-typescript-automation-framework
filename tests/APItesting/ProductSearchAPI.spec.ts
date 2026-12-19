import { test, expect, request } from "@playwright/test";

test("API004-Search products using valid keyword",async()=>{

    const apicontext = await request.newContext();
    try{
         const response = await apicontext.post(
            "https://automationexercise.com/api/searchProduct",
            {
                form: {
                    search_product: "tshirt"
                }
            }
        );
        expect(response.ok()).toBeTruthy();
        const responseContent =await response.json();
        //console.log(responseContent);
        expect(responseContent.products.length).toBeGreaterThan(0);
        const firstproduct = responseContent.products[0];
        console.log(firstproduct);
        expect(firstproduct).toHaveProperty('id');
        await expect(firstproduct).toHaveProperty('name');
        await expect(firstproduct).toHaveProperty('price');
        await expect(firstproduct).toHaveProperty('brand');
        await expect(firstproduct).toHaveProperty('category');

    }
    catch(error){
        console.error("API failed");
        throw error;
    }
    finally{
       await apicontext.dispose();
    }
})

test("API005-Search without mandatory parameter",async()=>{

    const apicontext = await request.newContext();
    try{
    const response = await apicontext.post("https://automationexercise.com/api/searchProduct");

    expect (response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody.responseCode).toBe(400);
    expect( responseBody.message).toBe("Bad request, search_product parameter is missing in POST request.");
    console.log("Response:", responseBody);
    }
    catch(error){
        console.error("API Test failed");
        throw error;
    }
    finally{
        apicontext.dispose();
    }
})