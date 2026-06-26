import { Locator, Page } from "@playwright/test";

export class LoginPage{
    protected page: Page;
    readonly username_box: Locator;
    readonly password_box: Locator;
    readonly submit_btn: Locator;

    constructor(page:Page){
        this.page=page;
        this.username_box = page.getByLabel('Username');
        this.password_box = page.getByLabel('Password');
        this.submit_btn = page.getByRole('button', {name: 'Submit'});

    }

    async navigateToURL(url:string){
        await this.page.goto(url);
    }

    async enterUsername(username:string){
        await this.username_box.fill(username);
    }

    async enterPassword(password:string){
        await this.password_box.fill(password);
    }

    async clickSubmitBtn(){
        await this.submit_btn.click();
    }
}