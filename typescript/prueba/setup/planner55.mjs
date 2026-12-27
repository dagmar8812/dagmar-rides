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
 await page.goto(base+'home.html')
 await page.waitForSelector('#plan55')
 assert.equal(await page.locator('#home .driver').count(),0)
 await page.fill('#arrival55','2030-02-01T00:30')
 await page.fill('#duration55','45')
 await page.fill('#buffer55','15')
 await page.selectOption('#to55','1')
 await page.locator('#plan55').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
 await page.waitForTimeout(400)
 await page.screenshot({path:'../plan'+width+'.png'})
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.click('#use55')
 await page.waitForSelector('#ride:not([hidden])')
 assert.equal(await page.inputValue('[name=time]'),'2030-01-31T23:30')
 assert.ok(await page.evaluate(()=>points.at(-1).value.startsWith('HOU')))
 await page.click('nav a[href="contactus.html"]')
 await page.waitForSelector('#contact:not([hidden])')
 await page.click('nav a[href="home.html"]')
 await page.fill('#arrival55','2020-01-01T12:00')
 assert.ok(await page.isDisabled('#use55'))
 assert.deepEqual(errors,[])
 console.log('OK',width)
 await context.close()
}
}finally{await browser.close()}
