
import { test, expect } from "@playwright/test";
import loginData from "../../test-data/logindata.json";
import { request } from "node:http";

const { validuser, invaliduser } = loginData;
const signup = {
    name: 'test',
    email: `test1234${Date.now()}@gmail.com`,
    password: 'test12345',
    title : 'Mrs',
    birth_date: '01',
    birth_month: '09',
    birth_year: '1990',
    firstname: 'tesr',
    lastname: 'last',
    company: 'abc',
    address1: 'geyd',
    address2: 'fhe',
    country: 'sale',
    zipcode: '867898',
    state: 'thj',
    city: 'fhiu',
    mobile_number: '8888888888'
}

test("API006 - Verify login with valid credentials", async ({ request }) => {
    try{
  const response = await request.post("/api/verifyLogin", {
    form: {
      email: validuser.username,
      password: validuser.password
    }
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.responseCode).toBe(200);
  expect(responseBody.message).toBe("User exists!");
  console.log(responseBody.message);
}
  catch(error){
    console.error("API test failed");
    throw error;
  }
  finally{
  await request.dispose();
  }

});

test("API007 - Verify login with invalid credentials", async ({ request }) => {
    try{
  const response = await request.post("/api/verifyLogin", {
    form: {
      email: invaliduser.username,
      password: invaliduser.password
    }
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.responseCode).toBe(404);
  expect(responseBody.message).toBe("User not found!");
  console.log(responseBody.message);
}  catch(error){
    console.error("API test failed");
    throw error;
  }
  finally{
  await request.dispose();
  }

});

test("API008 - Verify login with missing required parameter", async ({ request }) => {
  try{const response = await request.post("/api/verifyLogin", {
    form: {
      password: validuser.password
    }
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.responseCode).toBe(400);
  expect(responseBody.message).toBe("Bad request, email or password parameter is missing in POST request.");
  console.log(responseBody.message);}
  catch(error){
    console.error("API test failed");
    throw error;
  }
  finally{
  await request.dispose();
  }
});

test("API009-Create, update, retrieve and delete disposable account",async({ request })=>{
try{
    const createResponse = await request.post("https://automationexercise.com/api/createAccount",{
    form: signup

})
const responseBody = await createResponse.json();
await expect(createResponse.status()).toBe(200);
//console.log(responseBody);
await expect(responseBody.responseCode).toBe(201);
await expect(responseBody.message).toBe('User created!');
console.log(responseBody.message);

const updateResponse = await request.put("https://automationexercise.com/api/updateAccount",{
    form:{
        email :signup.email,
        password: signup.password,
        firstname: "hello"
    }
})
const responseBody1 = await updateResponse.json();
await expect(updateResponse.status()).toBe(200);
await expect(responseBody1.responseCode).toBe(200);
await expect(responseBody1.message).toBe('User updated!');
console.log(responseBody1.message);

const getResponse = await request.get("https://automationexercise.com/api/getUserDetailByEmail",
    {
        params:{
            email : signup.email
        }
    }
)

const responseBody2 = await getResponse.json();
await expect(getResponse.status()).toBe(200);
await expect(responseBody2.responseCode).toBe(200);
console.log(responseBody2);

const deleteResponse = await request.delete("https://automationexercise.com/api/deleteAccount",{
    form:{
        email : signup.email,
        password: signup.password
    }
})
 await expect(deleteResponse.status()).toBe(200);
 const responseBody3= await deleteResponse.json();
 await expect(responseBody3.responseCode).toBe(200);
await expect(responseBody3.message).toBe('Account deleted!');
console.log(responseBody3.message);
}
catch(error){
    console.error("API Test failed");
    throw error;
}
finally{
await request.dispose();
}
})

