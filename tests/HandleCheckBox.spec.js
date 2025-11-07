const{test, expect}=require('@playwright/test')
test('InputBox' ,async({page})=>{


    await page.goto("https://testautomationpractice.blogspot.com/")
    //specific checkbox

    await page.locator("//input[@type='checkbox' and  @id='monday']").check()

    //await page.check("//input[@type='checkbox' and  @id='monday']")
    
    expect (await page.locator("//input[@type='checkbox' and  @id='monday']").isChecked()).toBeTruthy()

    await page.locator("//input[@type='checkbox' and  @id='monday']").uncheck()
    expect (await page.locator("//input[@type='checkbox' and  @id='sunday']").isChecked()).toBeFalsy()
    await page.waitForTimeout(5000)

})