import {expect} from '@playwright/test';
import {createBdd} from 'playwright-bdd';
import {test} from "../fixture/fixtures";

const {Given, When, Then} = createBdd(test);

Given('I navigate to {string}', async ({loginPage, page}, url) => {
  await loginPage.navigateToURL(url);
});

Given('I enter the username {string}', async ({loginPage}, username) => {
  await loginPage.enterUsername(username);
});

Given('I enter the password {string}', async ({loginPage}, password) => {
  await loginPage.enterPassword(password);
});

When('I click the Submit button', async ({loginPage}) => {
  await loginPage.clickSubmitBtn();
});

Then('I should verify url contains {string}', async ({page}, signedIn_URL) => {
  await expect(page).toHaveURL(new RegExp(signedIn_URL));
});

Then('I should verify user is not able to login and url contains {string}', async ({page}, UnsignedIn_URL) => {
  await expect(page).toHaveURL(new RegExp(UnsignedIn_URL));
});
