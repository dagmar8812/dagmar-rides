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
   const modes=page.locator('#map + .mapStyles66')
   await modes.waitFor()
   await page.evaluate(()=>{
    const coordinates=[[-95.443,29.744],[-95.421,29.744],[-95.409,29.741],[-95.39,29.741]]
    Object.assign(points[0],{xy:coordinates[0],value:'A'})
    Object.assign(points[1],{xy:coordinates.at(-1),value:'B'})
    routes=[{live:true,delay:4,distance:5200,duration:770,geometry:{type:'LineString',coordinates}}]
    selected=0;draw()
   })
   await page.waitForTimeout(400)
   const state=()=>page.evaluate(()=>JSON.stringify([routes,selected,points.map(p=>p.xy),map.getZoom(),map.getCenter(),layer.getLayers().length]))
   const before=await state()
   assert.equal(await page.locator('#map .ridePin').count(),2)
   for(const style of ['dagmar','original','dagmar','original']){
    const b=modes.locator('button[value="'+style+'"]')
    await b.click()
    assert.equal(await b.getAttribute('aria-pressed'),'true')
    assert.equal(await state(),before)
    assert.equal(await page.locator('#map .leaflet-tile-pane').evaluate(n=>getComputedStyle(n).filter==='none'),style==='original')
    if(process.env.SNAPS&&width===390)await page.locator('#mapBox').screenshot({path:process.env.SNAPS+style+'.png'})
   }
  }
  if(file.includes('preview')){
   const stage=page.locator('.rideMap').first()
   await stage.waitFor({state:'attached'})
   await stage.evaluate(el=>{for(let n=el;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true})
   const modes=page.locator('.rideMap + .mapStyles66').first()
   assert.equal(await modes.locator('[aria-pressed=true]').getAttribute('value'),'original')
   for(const style of ['dagmar','original']){
    await modes.locator('button[value="'+style+'"]').click()
    assert.equal(await stage.evaluate(n=>n.classList.contains('original65')),style==='original')
   }
   await stage.locator('.mapTools button').first().click()
  }
 }
 assert.deepEqual(errors,[])
 await context.close()
}
}finally{await browser.close()}
