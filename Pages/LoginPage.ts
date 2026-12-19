
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    email: Locator;
    password: Locator;
    login: Locator;
    loginButton: Locator;
    page: Page;

    constructor(page: Page) {

        this.page = page;

        this.login = page.getByText('Signup / Login');
        this.email = page.getByPlaceholder('Email Address').first();
        this.password = page.getByPlaceholder('Password').first();
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    async gotoLoginpage() {
        await this.page.goto('/login');
    }

async loginDetails(emailaddress: string, password: string) {
    await this.email.fill(emailaddress);
    await this.password.fill(password);

    await this.loginButton.click();

    await this.page.waitForLoadState('domcontentloaded');

    const errorMessage = this.page.getByText(
        'Your email or password is incorrect!'
    );

    if (await errorMessage.isVisible().catch(() => false)) {
        console.log('LOGIN FAILED: Invalid email or password');
    } else {
        console.log('Login submitted. Checking authentication status...');
    }
}
}
