import {chromium,firefox,webkit} from 'playwright-core'
import assert from 'node:assert/strict'
const engine=process.env.ENGINE||'chromium'
const browser=await ({firefox,webkit}[engine]||chromium).launch(['opera','chromium'].includes(engine)?{executablePath:engine==='opera'?process.env.OPERA:process.env.CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage','--no-first-run','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'] }:{})
try{
const base='https://test.example/prueba/'
for(const width of [390,320,1366]){
 const context=await browser.newContext({viewport:{width,height:844},locale:'es-US',...(width===390?{userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 Version/18.2 Mobile/15E148 Safari/604.1'}:width===320?{userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/137.0.0.0 Mobile Safari/537.36'}:{}),serviceWorkers:'block',colorScheme:width!==1366?'light':'dark'})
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
 await page.goto(base+'home.html?apps=1')
 await page.waitForSelector('dialog[open] .apps64')
 for(const app of ['Dagmar Rides','Dagmar Driver']){
  await page.locator('.current64 b').filter({hasText:app}).waitFor()
  assert.equal(await page.locator('.apps64 img').evaluateAll(imgs=>imgs.filter(i=>i.naturalWidth>0).length),2)
  assert(await page.locator('.apps64').evaluate(e=>e.scrollWidth<=e.clientWidth+1))
  if(width===390){
   assert((await page.innerText('.apps64')).includes('Safari'))
   if(process.env.SNAPS)await page.locator('dialog:has(.apps64)').screenshot({path:process.env.SNAPS+app.split(' ')[1]+'.png'})
  }
  if(app==='Dagmar Rides')await page.click('a.app64')
 }
 assert(page.url().endsWith('driver.html'))
 await page.evaluate(()=>{
  const event=Object.assign(new Event('beforeinstallprompt',{cancelable:true}),{prompt:async()=>{window.tested64=true},userChoice:Promise.resolve({outcome:'dismissed'})})
  window.dispatchEvent(event)
 })
 await page.click('.apps64 .action48')
 assert(await page.evaluate(()=>window.tested64))
 await page.click('a.app64')
 await page.waitForSelector('dialog[open] .apps64')
 assert(page.url().endsWith('home.html'))
 console.log(width,'apps OK')
 for(const [who,url] of [['driver','driver.html'],['rider','myreservations.html?preview=3']]){
  await page.goto(base+url)
  if(who==='driver'){
   await page.click('#openDemo51')
   await page.locator('.wrap60:has([data-chat="DR-00003"]) .row').click()
  }
  const stage=page.locator('.rideMap').first()
  await stage.waitFor({state:'attached'})
  await stage.evaluate(el=>{for(let n=el;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true})
  await stage.waitFor()
  await stage.scrollIntoViewIfNeeded()
  await page.waitForTimeout(650)
  const emit=async active=>stage.evaluate((s,on)=>s.closest('.mapWrap').drawPins(on?[{side:'driver',x:-95.443,y:29.744},{side:'passenger',x:-95.39,y:29.741}]:[]),active)
  await emit(true)
  assert.equal(await stage.locator('.halo64').count(),2)
  for(const theme of ['dark','light']){
   await page.evaluate(t=>document.documentElement.classList.toggle('light',t==='light'),theme)
   if(width===390&&process.env.SNAPS)await stage.locator('..').screenshot({path:process.env.SNAPS+who+theme+'.png'})
   assert(await stage.evaluate(s=>s.getBoundingClientRect().right<=innerWidth+1))
  }
  await stage.locator('button').first().click()
  await stage.locator('button').last().click()
  await emit(false)
  assert(await stage.locator('.location64').isHidden())
  assert.equal(await stage.locator('.halo64').count(),0)
  console.log(width,who,'OK')
 }
 assert.deepEqual(errors,[])
 await context.close()
}
}finally{await browser.close()}
