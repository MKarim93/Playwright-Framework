import {test as base} from "playwright-bdd";
import { LoginPage } from "../page/loginPage";

type Myfixtures = {
    loginPage: LoginPage;
}

export const test = base.extend<Myfixtures>({
    loginPage: async({page}, use)=>{
        const loginObj = new LoginPage(page);
        await use(loginObj);
    }
})