import { Page, Locator } from "@playwright/test";

type PaymentDetails = {
    nameOnCard: string;
    cardNumber: string;
    cvc: string;
    expiryMonth: string;
    expiryYear: string;
};

export class paymentPage{

    name:Locator;
    card:Locator;
    cvc:Locator;
    month:Locator;
    year:Locator;
    payButton:Locator;

    constructor(page:Page){
        this.name = page.locator("//input[@data-qa='name-on-card']");
        this.card = page.locator("input[data-qa='card-number']");
        this.cvc = page.locator("input[data-qa='cvc']");             
        this.month = page.getByPlaceholder("MM");
        this.year = page.getByPlaceholder("YYYY");
        this.payButton = page.getByText("Pay and Confirm Order");

    }

    async paymentDetails(details: PaymentDetails) {
        await this.name.fill(details.nameOnCard);
        await this.card.fill(details.cardNumber);
        await this.cvc.fill(details.cvc);
        await this.month.fill(details.expiryMonth);
        await this.year.fill(details.expiryYear);
    }

    async completePayment(){
        await this.payButton.click();
    }
}