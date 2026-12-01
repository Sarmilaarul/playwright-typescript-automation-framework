import {Page, Locator} from '@playwright/test';

export class LoginPage{
    
     email: Locator;
     password: Locator;
     login: Locator
     loginButton:Locator;

     constructor(page:Page){
        this.login = page.getByText(' Signup / Login')
        this.email = page.getByPlaceholder('Email Address').first();
        this.password = page.getByPlaceholder('Password').first();
        this.loginButton = page.getByRole('button',{ name: 'Login'});
     }
     

async gotoLoginpage(emailaddress:string,pass:string){
    await this.login.click();
    await this.email.fill(emailaddress);
    await this.password.fill(pass);
    await this.loginButton.click();
}

}