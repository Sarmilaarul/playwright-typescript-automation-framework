
import { test } from '../Fixtures/baseTest';
import { expect } from '@playwright/test';
import { orderTestData } from './test-data/orderTestData';
import logindata from '../tests/test-data/logindata.json';
import { readExcel } from '../Utils/excelutils';


interface Product {
    ProductName: string;
}

test('SubmitOrder', async ({
    page,
    loginpage,
    productspage,
    cartpage,
    costsummarypage,
    paymentpage,
    invoicepage
}) => {
    test.setTimeout(90_000);

    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;

    if (!email || !password) {
      throw new Error(
         'Please configure TEST_USER_EMAIL and TEST_USER_PASSWORD.')
    }

    
    const productData = readExcel(
        'productdata.xlsx',
        'Products'
    ) as Product[];

    
    expect(productData).toHaveLength(2);

    await page.goto('/');

    await loginpage.gotoLoginpage(email, password);

    await expect(
        page.getByText('Your email or password is incorrect!'),
        'Login error message should NOT be visible on initial load'
    ).not.toBeVisible();

    await expect(
        page.locator('header')
    ).toContainText('Logged in as');

    await page.goto('/products');

    
    for (const product of productData) {

        await productspage.productFind(product.ProductName);

    }

    await page.goto('/view_cart');
    await expect(page).toHaveURL(/view_cart/);
    for (const product of productData) {

        await expect(
            page.getByText(product.ProductName, { exact: true })
        ).toBeVisible();

    }

    
    await cartpage.checkout();

    await expect(page.getByText('Address Details')).toBeVisible();
    await expect(page.getByText('Review Your Order')).toBeVisible();

    await costsummarypage.placeorder();

    await expect(paymentpage.name).toBeVisible();
    await expect(paymentpage.card).toBeVisible();
    await expect(paymentpage.cvc).toBeVisible();
    await expect(paymentpage.month).toBeVisible();
    await expect(paymentpage.year).toBeVisible();
    await expect(paymentpage.payButton).toBeEnabled();

    await paymentpage.paymentDetails(orderTestData.payment);

    await expect(invoicepage.successMsg).toContainText(
        'Congratulations! Your order has been confirmed!'
    );

});
