import {chromium,firefox,webkit} from 'playwright-core'
import assert from 'node:assert/strict'
const engine=process.env.ENGINE||'chromium'
const browser=await ({firefox,webkit}[engine]||chromium).launch(['opera','chromium'].includes(engine)?{executablePath:engine==='opera'?process.env.OPERA:process.env.CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage','--no-first-run'] }:{})
try{
const base='https://test.example/prueba/'
for(const width of [390,1366]){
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
 async function snap(p,id){
  if(process.env.SNAPS){
   await p.waitForTimeout(470)
   await p.screenshot({path:process.env.SNAPS+id+width+'.png'})
  }
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id)
 }
 const send=async(p,m)=>{await p.fill('#help57 input',m);await p.click('#help57 form button')}
 await page.goto(base+'home.html')
 await page.click('#ask57')
 await snap(page,'faq')
 await page.click('.more60')
 assert.equal(await page.locator('.chips57 button').count(),7)
 for(let i=0;i<6;i++){
  await page.locator('.chips57 button').nth(i).click()
  assert.equal(await page.locator('.chips57 button').count(),8)
  await page.click('.more60')
 }
 for(const [msg,expected] of [['¿Cuánto tiempo me esperan en el aeropuerto IAH?','$2.50'],['¿Cuántos pasajeros caben?', '1 a 6'],['cuánto cuesta cancelar','35 %'],['¿Cómo pago?', 'Stripe'],['qué es una galaxia','No tengo una respuesta']]){
  await send(page,msg)
  await page.waitForSelector('.writing58',{state:'hidden'})
  assert((await page.locator('.log57 p').last().innerText()).includes(expected),msg)
  if(expected==='35 %')await snap(page,'policy')
 }
 await page.click('.handoff60')
 assert(await page.locator('#help57').evaluate(el=>el.classList.contains('human58')))
 await page.keyboard.press('Escape')
 await page.goto(base+'driver.html')
 await page.click('#openDemo51')
 await page.waitForSelector('#list .tripChat60')
 for(const i of [0,1,2,3,4,0]){
  await page.locator('#nav button').nth(i).click()
  await page.waitForSelector('#app[data-desk="'+i+'"] #motion60 svg')
  await snap(page,'desk'+i)
 }
 const trips=await page.locator('#list .tripChat60').evaluateAll(bs=>bs.map(b=>b.dataset.chat))
 assert(trips.length>1)
 const clients=[]
 for(let n=0;n<2;n++){
  const id=trips[n]
  await page.click('#list [data-chat="'+id+'"]')
  assert.equal(await page.inputValue('#help57 select'),'t:'+id)
  assert.equal(await page.locator('.log57 p').count(),0)
  await send(page,'driver'+n)
  const c=await context.newPage()
  clients.push(c)
  await c.goto(await page.locator('#help57 .chips57 a').evaluate(a=>a.href))
  await c.waitForSelector('.log57 p:has-text("driver'+n+'")')
  await send(c,'passenger'+n)
  await page.waitForSelector('.log57 p:has-text("passenger'+n+'")')
  await snap(page,'chat'+n)
  await page.keyboard.press('Escape')
 }
 assert(!(await clients[0].innerText('.log57')).includes('driver1'))
 await page.locator('#list .row').first().click()
 await page.click('#content .tripChat60')
 assert.equal(await page.inputValue('#help57 select'),'t:'+trips[0])
 assert(!(await page.innerText('.log57')).includes('passenger1'))
 assert((await page.innerText('.log57')).includes('passenger0'))
 assert.deepEqual(errors,[])
 await context.close()
 console.log(engine,width,'OK')
}
}finally{await browser.close()}
