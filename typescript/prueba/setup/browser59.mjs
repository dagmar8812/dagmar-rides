import {chromium,firefox,webkit} from 'playwright-core'
import assert from 'node:assert/strict'
const engine=process.env.ENGINE||'chromium'
const browser=await ({firefox,webkit}[engine]||chromium).launch(['opera','chromium'].includes(engine)?{executablePath:engine==='opera'?process.env.OPERA:process.env.CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage','--no-first-run'] }:{})
try{
const base='https://test.example/prueba/'
for(const width of [320,390,1366]){
 const context=await browser.newContext({viewport:{width,height:844},locale:'es-US',serviceWorkers:'block',colorScheme:width!==1366?'light':'dark'})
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
 const shot=async(id,sel)=>{
  await page.waitForTimeout(460)
  if(process.env.SNAPS)await page.locator(sel).screenshot({path:process.env.SNAPS+id+width+'.png'})
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id)
 }
 await page.goto(base+'bookaride.html')
 await page.click('#events54')
 await page.waitForSelector('#bay59')
 await shot('all','#agendaSheet54')
 await page.click('#agendaQuick54 [data-day=""]')
 for(const [n,id] of [[1,'events'],[2,'ships']]){
  await page.locator('#filters button').nth(n).click()
  await page.waitForSelector('#bay59[data-mode='+id+']')
  await page.waitForTimeout(350)
  await shot(id,'#agendaSheet54')
  assert(await page.locator('#agendaSheet54').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
 }
 await page.click('#agendaClose54')
 await page.goto(base+'payment.html')
 await page.waitForSelector('#invoice[data-state=due] .card59')
 await shot('invoice','#invoice')
 await shot('checkout','main')
 assert(!await page.isVisible('.done59'))
 assert(await page.isVisible('button#pay'))
 await page.click('#finish')
 await page.waitForSelector('#invoice[data-state=paid] .done59')
 await shot('paid','#invoice')
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.click('#restart')
 assert.equal(await page.locator('#invoice .tilt59').evaluate(el=>getComputedStyle(el).animationName),'none')
 assert.deepEqual(errors,[])
 console.log(engine,width,'OK')
 await context.close()
}
}finally{await browser.close()}
