
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';

setup("Storing authentication state", async ({ browser }) => {

    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;
console.log('Email configured:', !!email);
console.log('Password configured:', !!password);
console.log('Email length:', email?.length);
console.log('Password length:', password?.length);
    if (!email || !password) {
        throw new Error(
            'Please configure TEST_USER_EMAIL and TEST_USER_PASSWORD.'
        );
    }

    const context = await browser.newContext({
        baseURL: process.env.BASE_URL
    });

    const page = await context.newPage();

    const loginpage = new LoginPage(page);

    await loginpage.gotoLoginpage();
    await loginpage.loginDetails(email, password);

    await expect(page.locator('header'))
        .toContainText('Logged in as');

    await context.storageState({
        path: '.auth/user.json'
    });


    await context.close();
});
