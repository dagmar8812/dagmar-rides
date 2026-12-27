import {chromium,firefox,webkit} from 'playwright-core'
import assert from 'node:assert/strict'
const engine=process.env.ENGINE||'chromium'
const browser=await ({firefox,webkit}[engine]||chromium).launch(['opera','chromium'].includes(engine)?{executablePath:engine==='opera'?process.env.OPERA:process.env.CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage','--no-first-run','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'] }:{})
try{
const base='https://test.example/prueba/'
for(const width of [320,390,1366]){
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
 const d=await context.newPage()
 const start=async(driver)=>{
  await driver.goto(base+'driver.html')
  await driver.click('#openDemo51')
  await driver.waitForSelector('#list .tripChat60')
 }
 await start(d)
 for(let i of [0,1,2,3,4,0]){
  await d.locator('#nav button').nth(i).click()
  await d.waitForSelector('#app[data-desk="'+i+'"] .intro #motion60 svg')
  if(process.env.SNAPS&&width!==1366&&i===0)await d.screenshot({path:process.env.SNAPS+width+'.png'})
  const bad=await d.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1?null:[document.documentElement.scrollWidth,...Array.from(document.querySelectorAll('body *')).filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,6).map(e=>e.id||e.className)])
  assert(!bad,JSON.stringify(bad))
 }
 const pending='#list [data-status=pending]', confirmed='#list [data-status=confirmed]',pay='#list [data-status=awaiting_payment]'
 const send=async(p,msg)=>{await p.fill('#help57 input',msg);await p.click('#help57 [type=submit]')}
 const open=async(sel,p)=>{
  await d.locator(sel).first().click()
  await p.goto(await d.locator('#help57 .chips57 a').evaluate(a=>a.href))
  await p.waitForSelector('#help57[open]')
 }
 await open(pending,page)
 for(const p of [page,d])assert(await p.locator('.replies61').isHidden())
 await d.keyboard.press('Escape')
 const c=await context.newPage()
 await open(confirmed,c)
 for(const p of [c,d])await p.waitForSelector('.more61')
 await send(page,'Puerta 4')
 await d.waitForSelector(pending+'[data-alert]')
 assert.equal(await d.locator('#ask57 b').count(),0)
 assert(!(await d.innerText('.log57')).includes('Puerta 4'))
 await c.evaluate(()=>{const s=document.getElementById('language');s.value='en';s.dispatchEvent(new Event('change'))})
 await send(c,'Thank you!')
 await d.waitForSelector('.log57 p span:has-text("¡Gracias!")')
 if(engine==='chromium'&&width===390){
  c.on('dialog',dialog=>dialog.accept())
  await c.click('.mic62')
  await c.waitForSelector('.voice62 span:has-text("0:00")')
  await c.waitForTimeout(800)
  await c.click('.mic62')
  await c.waitForSelector('.voice62 audio')
  await send(c,'Got it.')
  await d.waitForSelector('.log57 p:has-text("Entendido") audio')
  await d.locator('.log57 audio').last().evaluate(a=>a.play())
  console.log('mic playback OK')
 }
 await d.keyboard.press('Escape')
 await d.locator(pending).first().click()
 await d.waitForSelector('.log57 p:has-text("Puerta 4")')
 assert.equal(await d.locator(pending+'[data-alert]').count(),0)
 await d.keyboard.press('Escape')
 const general=await context.newPage()
 await general.goto(base+'home.html')
 await general.click('#ask57')
 await general.click('.switch57 button:last-child')
 assert(await general.locator('.replies61').isHidden())
 await send(general,'Duda general')
 await d.waitForSelector('#ask57 .peek62:has-text("Duda general")')
 await d.click('#ask57')
 assert.equal(await d.locator('.log57 p').count(),1)
 assert(await d.locator('.replies61').isHidden())
 await d.close()
 await send(page,'Regreso')
 await page.waitForTimeout(250)
 const back=await context.newPage()
 await start(back)
 await back.waitForSelector(pending+'[data-alert]')
 assert.equal(await back.locator('#ask57 b').count(),0)
 if(await back.locator(pay).count()){
  await back.locator(pay).first().click()
  assert(await back.locator('.replies61').isHidden())
 }
 assert.deepEqual(errors,[])
 console.log(engine,width,'OK')
 await context.close()
}
}finally{await browser.close()}
