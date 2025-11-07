const{test, expect}=require('@playwright/test')

test('Home Page',async({page})=>{

await page.goto("https://devpy.vipani.ai/");
const pageTitle= await page.title();
console.log('Page Title is :' , pageTitle);
await expect(page).toHaveTitle('Vipani | Smart Procurement Platform for the Digital Era');

const pageURL=page.url();
console.log('Page URL is :' , pageURL);

await expect(page).toHaveURL('https://devpy.vipani.ai/');
await page.close();
})