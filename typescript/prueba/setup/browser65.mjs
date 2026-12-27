import {chromium,firefox,webkit} from 'playwright-core'
import assert from 'node:assert/strict'
const engine=process.env.ENGINE||'chromium'
const browser=await ({firefox,webkit}[engine]||chromium).launch(['opera','chromium'].includes(engine)?{executablePath:engine==='opera'?process.env.OPERA:process.env.CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage','--no-first-run','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'] }:{})
try{
const base='https://test.example/prueba/'
for(const width of [390,320,1366]){
 const context=await browser.newContext({viewport:{width,height:844},locale:'es-US',serviceWorkers:'block',colorScheme:width!==1366?'light':'dark'})
 const errors=[]
 context.on('page',p=>p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack?.slice(0,300))}))
 context.setDefaultTimeout(8500)
 await context.route('**/*',async route=>{
  const url=route.request().url()
  if(!url.startsWith(base))return route.abort()
  const file=url.slice(base.length).split('?')[0]
  if(!/^[a-zA-Z0-9_\-.]+$/.test(file))return route.abort()
  try{return await route.fulfill({path:'docs/'+file})}catch{return route.abort()}
 })
 const page=await context.newPage()
 const snap=async(k,p=page)=>{if(process.env.SNAPS)await p.screenshot({path:process.env.SNAPS+k+width+'.png'})}
 await page.goto(base+'home.html')
 const panel=page.locator('#account52')
 await page.click('#home [data-account52]')
 await panel.getByText(/Alex Morgan/).click()
 await panel.locator('button[type=submit]').click()
 await page.click('.editFace65')
 await page.click('.grid65 button[title="Nori"]')
 assert.equal(await page.locator('.grid65 button').count(),12)
 await snap('grid')
 await page.click('#account52 .primary')
 await page.waitForSelector('.rideList52 .face65 svg')
 await page.keyboard.press('Escape')
 await page.goto(base+'home.html#club')
 await page.waitForSelector('.clubAvatar65 svg')
 await snap('club')
 await page.click('.clubAvatar65')
 const icon=await page.locator('.preview65 svg').screenshot()
 await page.setInputFiles('#account52 input[type=file]',{name:'demo.png',mimeType:'image/png',buffer:icon})
 await page.waitForSelector('.preview65 canvas')
 await page.click('#account52 .primary')
 await page.waitForSelector('.rideList52 canvas')
 await page.keyboard.press('Escape')
 await page.waitForSelector('.clubAvatar65 canvas')
 const id=await page.evaluate(()=>RidePreview.create({demoRider65:riderUI52.demoId(),route:['Houston','IAH'],pickup:'2027-01-18T09:30',back:'',gps:[[-95.37,29.75],[-95.33,29.98]],comm:'app',preferences:{},estimate:'$48',passengers:1,bags:1,miles:22,minutes:32,inputs:[{}],language:'es'}))
 await page.goto(base+'pending.html?request='+id)
 await page.waitForSelector('#journey50 canvas')
 await page.goto(base+'driver.html')
 await page.click('#openDemo51')
 await page.waitForSelector('#list canvas')
 for(const i of [0,1,2,3,4,0]){
  await page.locator('#nav button').nth(i).click()
  for(const b of await page.locator('#tools54 button:visible').all()){
   const rect=await b.boundingBox()
   assert(rect.width===rect.height&&rect.width===34,JSON.stringify(rect))
  }
 }
 await snap('driver')
 await page.click('[aria-controls="more54"]')
 await page.click('#clients44')
 await page.waitForSelector('#directory44 canvas')
 await snap('clients')
 await page.keyboard.press('Escape')
 await page.locator('#list .row:has(canvas)').first().click()
 await page.waitForSelector('#content .head46 canvas')
 await page.goto(base+'home.html')
 await page.waitForSelector('#sky57');console.log(width,await page.locator('.hero').first().evaluate(h=>[h.clientWidth,h.clientHeight,getComputedStyle(h).backgroundSize]))
 for(const [tag,date] of [['sun','2026-07-01T19:00:00Z'],['moon','2026-07-01T04:00:00Z']]){
  await page.evaluate(t=>paintWeather57({shortForecast:'Clear'},Date.parse(t)),date)
  await page.waitForTimeout(500);await snap(tag)
 }
 await page.click('#home [data-account52]')
 await page.click('.editFace65')
 await page.click('.buttons65 button:last-child')
 await page.click('#account52 .primary')
 await page.waitForSelector('.editFace65')
 assert.equal(await page.locator('#account52 canvas').count(),0)
 assert.deepEqual(errors,[])
 console.log('OK',width)
 await context.close()
}
}finally{await browser.close()}
