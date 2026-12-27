import {chromium,firefox,webkit} from 'playwright-core'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const releases=JSON.parse(readFileSync('src/releases.json','utf8')),latest=releases.at(-1).version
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
 for(const file of ['contactus','home','driver','myreservations']){
  await page.goto(base+file+'.html')
  await page.waitForSelector('#install48')
  const history=page.locator('dialog.notes66')
  const inspect=async()=>{
   await history.waitFor()
   assert.equal(await history.locator('details[open]').count(),1)
   assert.equal(await history.locator('summary').first().innerText().then(t=>t.startsWith('v'+latest)),true)
   assert.equal(await history.locator('summary').count(),releases.length)
   await history.locator('summary').nth(1).click()
   assert.equal(await history.locator('details[open]').count(),2)
   assert(await history.evaluate(n=>n.scrollWidth<=n.clientWidth+1))
   await page.keyboard.press('Escape')
   await history.waitFor({state:'hidden'})
  }
  if(file==='contactus'){
   await page.click('#contact small .release66')
   await inspect()
   await page.click('#contact summary:has([data-c45="app"])')
   await page.click('#contact details .release66')
   await inspect()
   assert.equal(await page.locator('#contact .release66:visible').count(),1)
   if(process.env.SNAPS)await page.screenshot({path:process.env.SNAPS+'footer'+width+'.png'})
  }
  for(const lang of file==='home'?['es','en','fr','pt','de']:['es']){
   await page.locator('.langNative48').first().evaluate((n,l)=>{n.value=l;n.dispatchEvent(new Event('change',{bubbles:true}))},lang)
   await page.click('#install48')
   const b=page.locator('.apps64 .release66')
   if(file==='driver')assert(await b.evaluate(n=>n.classList.contains('unread66')))
   await b.click()
   assert.equal(await history.locator('strong').first().innerText(),{es:'Novedades',en:'What’s new',fr:'Nouveautés',pt:'Novidades',de:'Neuigkeiten'}[lang])
   await page.waitForTimeout(325)
   if(process.env.SNAPS&&lang==='es')await page.screenshot({path:process.env.SNAPS+file+width+'.png'})
   await inspect()
   assert(await b.isVisible())
   assert(!await b.evaluate(n=>n.classList.contains('unread66')))
   await page.keyboard.press('Escape')
  }
  console.log('OK',width,file)
 }
 await page.goto(base+'home.html?apps=1&notes=1')
 await page.waitForSelector('dialog.notes66[open]')
 assert.deepEqual(errors,[])
 await context.close()
}
}finally{await browser.close()}
