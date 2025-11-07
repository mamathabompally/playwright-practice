import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://devpy.vipani.ai/');
  await page.locator('#navbardrop01').click();
  await page.getByRole('button', { name: 'Login' }).click();
 // await page.getByRole('textbox', { name: 'Enter Email Id or Mobile' }).click();
  await page.getByRole('textbox', { name: 'Enter Email Id or Mobile' }).fill('bompallymamatha@gmail.com');
  //await page.getByRole('textbox', { name: 'Enter Password' }).click();
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('Test@123');
  await page.getByRole('button', { name: 'Log In', exact: true }).click();
  await page.locator('app-tools a').click();
  await page.locator('div:nth-child(7) > div > .iconSize').first().click();
  await page.getByRole('button', { name: ' Create New' }).click();
});