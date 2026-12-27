import {chromium,firefox,webkit} from 'playwright-core'
import assert from 'node:assert/strict'
const engine=process.env.ENGINE||'chromium'
const browser=await ({firefox,webkit}[engine]||chromium).launch(['opera','chromium'].includes(engine)?{executablePath:engine==='opera'?process.env.OPERA:process.env.CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage','--no-first-run'] }:{})
try{
const base='https://test.example/prueba/'
for(const width of [390,1366]){
 const context=await browser.newContext({viewport:{width,height:844},locale:'es-US',serviceWorkers:'block',colorScheme:width===390?'light':'dark'})
 const errors=[]
 context.on('page',p=>p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack?.slice(0,300))}))
 context.setDefaultTimeout(4800)
 await context.route('**/*',async route=>{
  const url=route.request().url()
  if(!url.startsWith(base))return route.abort()
  const file=url.slice(base.length).split('?')[0]
  if(!/^[a-zA-Z0-9_\-.]+$/.test(file))return route.abort()
  try{return await route.fulfill({path:'docs/'+file})}catch{return route.abort()}
 })
 const page=await context.newPage()
 async function snap(id,p=page){
  await p.waitForTimeout(510)
  if(process.env.SNAPS)await p.screenshot({path:process.env.SNAPS+id+width+'.png',fullPage:true})
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id)
 }
 for(const [id,sel] of Object.entries({home:'#sky57',bookaride:'#banner57',pending:'.reach57',myreservations:'.reach57',contactus:'#ask57'})){
  console.log(width,id)
  await page.goto(base+id+'.html')
  await page.waitForSelector(sel)
  if(id==='home')await page.evaluate(()=>paintWeather57({shortForecast:'Thunderstorms'},Date.parse('2026-08-01T20:00Z')))
  await snap(id)
 }
 assert.equal(await page.locator('.contacts svg').count(),4)
 assert(!/@|\d{3}/.test(await page.innerText('.contacts')))
 await page.click('#ask57')
 async function send(p,msg){await p.fill('#help57 input',msg);await p.click('#help57 form button')}
 await send(page,'IAH')
 await page.waitForSelector('.log57 p:has-text("Hobby")')
 await snap('help')
 const driver=await context.newPage()
 await driver.goto(base+'driver.html')
 await driver.click('#openDemo51')
 await driver.waitForSelector('#ask57')
 await snap('driver',driver)
 await page.click('.switch57 button:last-child')
 await send(page,'test 57')
 await driver.waitForSelector('#ask57 b')
 await driver.click('#ask57')
 await driver.waitForSelector('.log57 p:has-text("test 57")')
 await send(driver,'reply 57')
 await page.waitForSelector('.log57 p:has-text("reply 57")')
 assert.deepEqual(errors,[])
 await context.close()
}
console.log(engine,'OK')
}finally{await browser.close()}
