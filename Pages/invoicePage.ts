import { Page, Locator } from "@playwright/test";

export class invoicePage{
    page:Page;
    successMsg:Locator;
    downloadButton:Locator;

    constructor(page:Page){
        this.page=page;
        this.successMsg = page.locator("//section[@id='form']/div/div/div/p");
        this.downloadButton = page.getByText("Download Invoice");
    }
 
 async getSuccessmsg(){
    return this.successMsg;
 }

 async downloadInvoice(){
    const downloadPromise = this.page.waitForEvent("download");
     await this.downloadButton.click();
     const download = await downloadPromise;
     await download.saveAs('downloads/invoice.txt');
     return download;
 }

}
