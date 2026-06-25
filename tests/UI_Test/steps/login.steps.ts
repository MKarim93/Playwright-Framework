import {expect} from '@playwright/test';
import { url } from 'node:inspector';
import {createBdd} from 'playwright-bdd';

const {Given, When, Then} = createBdd();

Given('I navigate to {string}', async ({page}, url) => {
  await page.goto(url);
});

Given('I enter the username {string}', async ({page}, username) => {
  await page.getByLabel('Username').fill(username)
});

Given('I enter the password {string}', async ({page}, password) => {
  await page.getByLabel('Password').fill(password)
});

When('I click the Submit button', async ({page}) => {
  await page.getByRole('button', {name: 'Submit'}).click();
});

Then('I should verify url contains {string}', async ({page}, signedIn_URL) => {
  await expect(page).toHaveURL(new RegExp(signedIn_URL));
});

Then('I should verify user is not able to login and url contains {string}', async ({page}, UnsignedIn_URL) => {
  await expect(page).toHaveURL(new RegExp(UnsignedIn_URL));
});
