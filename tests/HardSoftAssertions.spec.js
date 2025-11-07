//Hard and soft assertions

//Hard assertion---if any step failed it will terminate the execution
//Soft Assertion--if any step failed it will execute the rest steps also

 const{test, expect} =require('@playwright/test')
 
    test('Soft AssertionsTest', async({page})=>{

        await page.goto("https://devpy.vipani.ai/auth/login")

        //hard assertion
       /*await expect(page).toHaveURL('https://devpy.vipani.ai/auth/login')
       await expect(page).toHaveTitle('Vipani | Smart  Platform for the Digital Era')
       const verityText=await page.locator(".col-lg-autProcuremento h3")
    await expect(verityText).toBeVisible()*/

     //Soft assertion
     await page.goto("https://devpy.vipani.ai")
     await expect.soft(page).toHaveTitle('Vipani | Smart  Platform for the Digital ')
     await expect.soft(page).toHaveURL("https://devpy.vipani.ai")
     
      const verityText=await page.locator('.img-fluid.img-cs').first()
  await expect.soft(verityText).toBeVisible()

 })