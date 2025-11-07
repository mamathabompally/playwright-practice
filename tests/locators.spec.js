//import { expect } from "@playwright/test";


const{test, expect}=require('@playwright/test')

test('Locators' ,async({page})=>{
   await page.goto("https://devpy.vipani.ai/auth/login");
   //click on username Enter useranme using css locator
   await page.click("input[placeholder='Enter Email Id or Mobile Number']");

   //PRovide username using fill
   //await page.fill('#loginusername' ,'bompallymamatha@gmail.com');

   //provide username using type
  // await page.type('#loginUsername','bompallymamatha@gmail.com');

   //provide Locator and fill method
  // await page.locator('#loginUserName').fill('bompallymamatha@gmail.com');

//PRovide username using css selector fill 
await page.fill("input[placeholder='Enter Email Id or Mobile Number']" ,'bompallymamatha@gmail.com');

//PRovide password using xpath
await page.fill("//input[@placeholder='Enter Password']" ,'Test@123');

await page.click('  .btn.btn-theme.curserType.loginBtn.px-5');

const pageTitle= await page.title();

await expect(page).toHaveTitle('Vipani | Smart Procurement Platform for the Digital Era');

console.log("Page Title ", pageTitle)

//const getAQuote=await page.locator("//span[normalize-space()='Get Quote']")

//await expect(getAQuote).toBeVisible();

await page.goto("https://devpy.vipani.ai/e-commerce/search-products/fenner")

//get the list of webelements
await page.waitForSelector("//div[@class='schResPCard__des card-body']//h4")
const element=await page.$$("//div[@class='schResPCard__des card-body']//h4")

//console.log("Print list size" , element.length())


for(const ele of element){
    const elementText=await ele.textContent()

    console.log("Elements are ", elementText)
}

await page.close();



})