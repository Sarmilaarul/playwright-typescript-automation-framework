import { expect, Page, Locator } from "@playwright/test";

export class invoicePage{
    page:Page;
    successMsg:Locator;
    downloadButton:Locator;

    constructor(page:Page){
        this.page=page;
        this.successMsg = page.getByText(
            'Congratulations! Your order has been confirmed!',
            { exact: false }
        );
        this.downloadButton = page.getByText("Download Invoice");
    }
 
 async getSuccessmsg(){
    return this.successMsg;
 }

 async waitForConfirmation(){
     await this.page.waitForURL(/\/payment_done/);
     await expect(this.successMsg).toBeVisible();
 }

 async downloadInvoice(){
    const downloadPromise = this.page.waitForEvent("download");
     await this.downloadButton.click();
     const download = await downloadPromise;
     await download.saveAs('downloads/invoice.txt');
     return download;
 }

}
