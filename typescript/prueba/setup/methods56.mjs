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
 const cash=page.locator('.payment.cash'),venmo=page.locator('.payment.venmo')
 const choose=async v=>page.click('[data-val="'+v+'"]')
 const value=async()=>page.textContent('.amount55 strong')
 const href=async a=>a.getAttribute('href')
 const snap=async n=>{await page.waitForTimeout(320);await page.screenshot({path:'../'+n+width+'.png'});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}
 await page.waitForSelector('#thanks55')
 const bare=await href(cash)
 await choose('15')
 assert.equal(await href(cash),bare+'/15.00')
 assert.equal(new URL(await href(venmo)).searchParams.get('amount'),'15.00')
 // Observe navigation requests in the isolated browser and abort before any external connection.
 const external=[]
 await context.route(/^https:\/\/(cash\.app|venmo\.com|www\.paypal\.me)\//,route=>{external.push(route.request().url());return route.abort()})
 for(const tile of [cash,venmo]){
  const popup=context.waitForEvent('page')
  await tile.click()
  const tab=await popup
  await tab.close()
  assert.equal(external.at(-1),await href(tile))
 }
 await snap('cash')
 assert.equal(await page.locator('.payment .payicon').count(),5)
 await page.click('#apple56')
 const sms=await page.locator('.appleSheet56 a[href^="sms:"]').getAttribute('href')
 assert.equal(sms,(await page.locator('#contact a[href^="tel:"]').first().getAttribute('href')).replace('tel:','sms:'))
 await page.keyboard.press('Escape')
 await choose('20')
 await page.click('.payment.zelle')
 await page.waitForSelector('#dialog[open]')
 assert.equal(await page.textContent('#handoff56 strong'),'$20.00 USD')
 await snap('zelle')
 await page.keyboard.press('Escape')
 await page.click('.modes56 button:last-child')
 assert.equal(await href(cash),null)
 await page.fill('#fare56','100')
 await choose('15')
 assert.equal(await value(),'$15.00 USD')
 await snap('percent')
 await choose('other')
 await page.fill('#custom56','12,5')
 assert.equal(await href(cash),bare+'/12.50')
 await page.fill('#fare56','80.04')
 assert.equal(await value(),'$10.01 USD')
 const paypalPopup=context.waitForEvent('page',{timeout:6000})
 await page.click('.payment.paypal')
 await (await paypalPopup).close()
 assert.equal(external.at(-1),'https://www.paypal.me/dagmar8812/10.01')
 await page.fill('#custom56','101')
 assert.equal(await href(venmo),null)
 await page.click('.modes56 button:first-child')
 assert.equal(await href(cash),bare)
 await choose('other')
 await page.fill('#custom56','19,95')
 assert.equal(await href(cash),bare+'/19.95')
 await page.fill('#custom56','-1')
 assert.equal(await href(cash),null)
 assert.deepEqual(errors,[])
 console.log('OK',width)
 await context.close()
}
}finally{await browser.close()}
