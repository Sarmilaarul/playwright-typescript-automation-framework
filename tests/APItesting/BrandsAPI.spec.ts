import { test, expect, request } from "@playwright/test";

test("API003-Get all brands",async()=>{
const apicontext = await request.newContext();
try{
const response = await apicontext.get("https://automationexercise.com/api/brandsList");
expect(response.ok()).toBeTruthy();
const responseContent = await response.json();
//console.log(responseContent);
await expect(responseContent.brands.length).toBeGreaterThan(0);
const firstBrand =  responseContent.brands[0];
console.log(firstBrand);
await expect(firstBrand).toHaveProperty('id');
await expect(firstBrand).toHaveProperty('brand');
}
catch (error) {
        console.error("API test failed:", error);
        throw error;
}
finally
{
    await apicontext.dispose();
}
})

