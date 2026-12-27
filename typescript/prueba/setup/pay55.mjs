import {chromium} from 'playwright-core'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']})
try{
const base='https://test.example/prueba/'
for(const width of [390,1366,320]){
 const context=await browser.newContext({viewport:{width,height:844},locale:'es-US',serviceWorkers:'block',colorScheme:width===390?'light':'dark'})
 const page=await context.newPage(),errors=[]
 page.setDefaultTimeout(5000)
 page.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,130))})
 await page.route('**/*',async route=>{
  const url=route.request().url()
  if(!url.startsWith(base))return route.abort()
  const file=url.slice(base.length).split('?')[0]
  if(!/^[a-zA-Z0-9_\-.]+$/.test(file))return route.abort()
  try{return await route.fulfill({path:'docs/'+file})}catch{return route.abort()}
 })
 await page.goto(base+'paymentmethods.html')
 const opts=page.locator('#thanks55 .options55 button')
 await opts.first().waitFor()
 assert.equal(await page.locator('#thanks55 [aria-pressed=true]').count(),0)
 await opts.nth(1).click()
 assert.equal(await page.textContent('.amount55 strong'),'$5.00')
 await opts.last().click()
 await page.fill('#thanks55 input','8,25')
 assert.equal(await page.textContent('.amount55 strong'),'$8.25')
 await page.fill('#thanks55 input','501')
 assert.equal(await page.isVisible('.amount55 button'),false)
 await opts.last().click()
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.waitForTimeout(500)
 await page.screenshot({path:'../finalpay'+width+'.png'})
 for(const method of ['paypal','zelle']){
  await page.click('.payment.'+method)
  await page.waitForSelector('#dialog[open]')
  await page.keyboard.press('Escape')
 }
 await page.goto(base+'payment.html')
 const choices=page.locator('#tipPick .tipGroup button')
 await choices.first().waitFor()
 assert.equal(await choices.first().getAttribute('aria-pressed'),'true')
 const baseAmount=await page.textContent('#total')
 await choices.nth(2).click()
 assert.equal(await page.textContent('#picked45'),'$6.07')
 assert.ok((await page.textContent('#total')).includes('$46.55'))
 await choices.first().click()
 assert.equal(await page.textContent('#total'),baseAmount)
 await page.click('#finish')
 await choices.nth(1).click()
 assert.ok(await page.isEnabled('#tipOnly'))
 assert.equal(await page.textContent('#total'),baseAmount)
 assert.deepEqual(errors,[])
 console.log('OK',width)
 await context.close()
}
}finally{await browser.close()}
