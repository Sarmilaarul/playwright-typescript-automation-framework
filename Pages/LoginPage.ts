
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

    const errorMessage = this.page.getByText(
        'Your email or password is incorrect!'
    );

    await Promise.race([
        this.page.locator('a[href="/logout"]').waitFor({ state: 'visible' }),
        errorMessage.waitFor({ state: 'visible' }),
    ]);

    if (await errorMessage.isVisible()) {
        throw new Error('Login failed: Invalid email or password');
    }
}
}
