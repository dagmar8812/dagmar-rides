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
 const checkButton=async p=>{
  await p.waitForSelector('#ask57')
  assert.equal(await p.locator('#ask57').evaluate(el=>getComputedStyle(el).position),'fixed')
 }
 await page.goto(base+'home.html')
 await checkButton(page)
 const pos=await page.locator('#ask57').boundingBox()
 await page.mouse.move(pos.x+28,pos.y+28);await page.mouse.down()
 await page.mouse.move(85,212,{steps:6});await page.mouse.up()
 assert(!(await page.locator('#help57').isVisible()))
 const after=await page.locator('#ask57').boundingBox()
 assert(Math.abs(after.x-57)<3&&Math.abs(after.y-184)<3)
 await page.goto(base+'paymentmethods.html')
 await checkButton(page)
 assert(Math.abs((await page.locator('#ask57').boundingBox()).x-57)<3)
 await page.click('#ask57')
 await page.click('.chips57 button:first-child')
 await page.waitForSelector('.writing58')
 await page.waitForSelector('.writing58',{state:'hidden'})
 await page.keyboard.press('Escape')
 await page.evaluate(()=>localStorage.removeItem('rides-chat-position58'))
 await page.goto(base+'home.html')
 await checkButton(page)
 await page.click('#promo57 summary')
 for(const lang of ['es','en','fr','pt','de','es']){
  await page.selectOption('#language',lang)
  const f=lang==='es'?'film57.mp4':'film58-'+lang+'.mp4'
  await page.waitForFunction(file=>{const v=document.querySelector('#promo57 video');return v.currentSrc.endsWith(file)&&v.readyState>=2&&v.duration>17&&v.currentTime>0},f)
  console.log('video',lang)
 }
 for(const path of ['home.html#club','payment.html','index.html']){
  await page.goto(base+path);await checkButton(page)
 }
 for(const [id,sel] of Object.entries({home:'#sky57',bookaride:'#banner57',pending:'.reach57',myreservations:'.reach57',contactus:'#ask57'})){
  console.log(width,id)
  await page.goto(base+id+'.html')
  await page.waitForSelector(sel)
  if(id==='home')await page.evaluate(()=>paintWeather57({shortForecast:'Thunderstorms'},Date.parse('2026-08-01T20:00Z')))
  if(id==='bookaride'){
   const posCar=()=>page.locator('.car58').evaluate(el=>el.getBoundingClientRect().x)
   const start=await posCar();await page.waitForTimeout(800);assert(Math.abs(start-await posCar())>1,'car does not move')
  }
  if(id==='myreservations'||id==='pending')await page.waitForSelector('.art58')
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
 await driver.fill('#help57 input','reply 57')
 await page.waitForSelector('.writing58')
 await driver.click('#help57 form button')
 await page.waitForSelector('.writing58',{state:'hidden'})
 await page.waitForSelector('.log57 p:has-text("reply 57")')
 assert.deepEqual(errors,[])
 await context.close()
}
console.log(engine,'OK')
}finally{await browser.close()}
