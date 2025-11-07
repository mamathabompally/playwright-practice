
const{test, expect} =require('@playwright/test')

test('AssertionsTest', async({page})=>{
    await page.goto("https://devpy.vipani.ai/auth/login")
    await expect(page).toHaveURL("https://devpy.vipani.ai/auth/login")
    await expect(page).toHaveTitle('Vipani | Smart Procurement Platform for the Digital Era')

    // for Radio button
  //  const radioButton=await page.locator('')
   // await radioButton.click()
  //  await expect(radioButton).toBeChecked()

    //for check box
  //  const checkBox=await page.locator('')
    //await expect(checkBox).toBeChecked()   
    
    const loginButton=await page.locator('.btn.btn-theme.curserType.loginBtn.px-5').first()
    await expect(loginButton).toHaveAttribute('type' ,'submit')

     //toHaveText() and toContainsText()
   const getText=await page.locator('.col-lg-auto h3')
   await expect(getText).toHaveText('Login to VIPANI')

   await expect(getText).toContainText('Login to')

   //toHaveValue
   const emailInput=await page.locator("input[placeholder='Enter Email Id or Mobile Number']")
   await emailInput.fill("bompallymamatha@gmail.com")
   await expect(emailInput).toHaveValue("bompallymamatha@gmail.com")

   //toHaveCount---used for list box, dropdown,....
   const dropdownCount=await page.locator("")
    await expect(dropdownCount).toHaveCount(10)



    await page.goto("https://devpy.vipani.ai")
    //verify weather element is visible    
   const logoElement= await page.locator('.img-fluid.img-cs').first()
   await expect(logoElement).toBeVisible()
   //check weather elemenet is Enabled
    const searchInput =await page.locator('#headerGlobalSearch').first()
   await expect(searchInput ).toBeEnabled()
  //check weather elemenet is disabled
   //await expect(searchInput).toBeDisabled()

  

    await page.close()

})

