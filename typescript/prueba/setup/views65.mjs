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
 for(const file of 'index home bookaride events paymentmethods contactus pending myreservations payment driver schedule collections localevents earnings home#club myreservations?preview=3'.split(' ')){
  await page.goto(base+file.replace(/^\w+/,'$&.html'))
  if(await page.locator('#openDemo51').isVisible())await page.click('#openDemo51')
  await page.waitForTimeout(250)
  const delta=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
  console.log(width,file,delta)
  if(delta>1)errors.push(file+' overflow '+delta)
  if(file==='home'){
   await page.waitForSelector('#sky57')
   for(const shortForecast of ['Cloudy','Fog','Hail','Thunderstorms','Rain','Windy','Snow']){
    await page.evaluate(shortForecast=>paintWeather57({shortForecast},Date.parse('2026-07-01T19:00:00Z')),shortForecast)
    if(width===390)await page.locator('.hero').first().screenshot({path:'../sky65'+shortForecast+'.png'})
   }
  }
  if(file==='bookaride'){
   const layers=page.locator('#map .layers65')
   await layers.waitFor({state:'attached'})
   await layers.evaluate(el=>el.click())
   assert.equal(await layers.getAttribute('aria-pressed'),'false')
   await layers.evaluate(el=>el.click())
  }
  if(file.includes('preview')){
   const stage=page.locator('.rideMap').first()
   await stage.waitFor({state:'attached'})
   await stage.evaluate(el=>{for(let n=el;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true})
   const mode=stage.locator('.layers65')
   for(const pressed of ['false','true']){
    await mode.click()
    assert.equal(await mode.getAttribute('aria-pressed'),pressed)
   }
   await stage.locator('.mapTools button').first().click()
  }
 }
 console.log(errors)
 await context.close()
}
}finally{await browser.close()}
