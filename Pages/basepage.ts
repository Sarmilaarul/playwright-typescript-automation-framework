import { Page } from "@playwright/test";


export class basepage{

page:Page;

  constructor(page:Page){
        this.page=page;
  }
async getbyProductname(productName: string) {
    const product= this.page.locator('tr').filter({ hasText: productName });
    return product;
}


}