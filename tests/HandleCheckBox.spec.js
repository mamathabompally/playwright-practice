const{test, expect}=require('@playwright/test')
test('InputBox' ,async({page})=>{


    await page.goto("https://testautomationpractice.blogspot.com/")
    //specific checkbox

    await page.locator("//input[@id='monday' and  @type='checkbox']").check()

    //await page.check("//input[@type='checkbox' and  @id='monday']")
    
    expect (await page.locator("//input[@id='monday' and  @type='checkbox']").isChecked()).toBeTruthy()

    await page.locator("//input[@id='sunday' and  @type='checkbox']").uncheck()
    expect (await page.locator("//input[@id='sunday' and  @type='checkbox']").isChecked()).toBeFalsy()

    //multiple checkboxes

    const checkboxesLocators=[
                    "//input[@id='monday' and  @type='checkbox']",
                    "//input[@id='sunday' and  @type='checkbox']",
                    "//input[@id='thursday' and  @type='checkbox']"
    ]

    for(const locator of checkboxesLocators){//checkbox is selected
        await page.locator(locator).check()

    }
    for(const locator of checkboxesLocators){//checkbox is unselected
        await page.locator(locator).uncheck()

    }

    await page.waitForTimeout(5000)

})