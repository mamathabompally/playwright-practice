const{test, expect}=require('@playwright/test')
test('HandleRadioButtons' ,async({page})=>{

    await page.goto("https://devpy.vipani.ai/auth/login")

    //different tupe of assertions we can add on input box before entering inputbox 
    const verifyVisible=await page.getByPlaceholder('Enter Email Id or Mobile Number')
    await expect(verifyVisible).toBeVisible()
    await expect(verifyVisible).toBeEmpty()
    await expect(verifyVisible).toBeEditable()
    await expect(verifyVisible).toBeEnabled()

   await page.getByPlaceholder("Enter Email Id or Mobile Number").fill("bompallymamatha@gmail.com")
   await page.fill("//input[@placeholder='Enter Password']" ,'Test@123');

   await page.click('  .btn.btn-theme.curserType.loginBtn.px-5');
   await page.waitForTimeout(5000);

   await page.goto("https://devpy.vipani.ai/rfq/buyer/create_rfq")
   await page.locator("label[for='visibility_check_01']").click()

})
