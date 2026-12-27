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
 context.setDefaultTimeout(8500)
 await context.route('**/*',async route=>{
  const url=route.request().url()
  if(!url.startsWith(base))return route.abort()
  const file=url.slice(base.length).split('?')[0]
  if(!/^[a-zA-Z0-9_\-.]+$/.test(file))return route.abort()
  try{return await route.fulfill({path:'docs/'+file})}catch{return route.abort()}
 })
 const page=await context.newPage()
 const snap=async(id,p=page)=>{
  if(process.env.SNAPS&&width===390){await p.waitForTimeout(375);await p.screenshot({path:process.env.SNAPS+id+'.png'})}
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id)
 }
 await page.goto(base+'home.html')
 await page.click('#shortcuts button:first-child')
 await page.waitForSelector('.terminals61')
 await snap('IAH')
 assert.equal(await page.locator('.stops61 [data-code]').count(),5)
 await page.click('.stops61 [data-code=C]')
 await page.waitForSelector('#ride:not([hidden])')
 const inputs=page.locator('#addresses input')
 assert.match(await inputs.last().inputValue(),/Terminal C/)
 const buttons=page.locator('#addresses .choose61')
 await buttons.first().click()
 await page.click('.stops61 [data-code=D]')
 assert.match(await inputs.first().inputValue(),/Terminal D → E/)
 await buttons.last().click()
 await page.click('[data-hub="2"]')
 assert.equal(await page.locator('.stops61 [data-code]').count(),4)
 await snap('Port')
 await page.click('[data-code="16"]')
 assert.match(await inputs.last().inputValue(),/Terminal 16.*1602/)
 await snap('route')
 const planned=await page.evaluate(()=>({route:points.map(p=>p.value),gps:points.map(p=>p.xy)}))
 assert(planned.gps.every(x=>Array.isArray(x)))
 assert.notDeepEqual(planned.gps[0],planned.gps[1])
 await page.click('#add')
 await buttons.nth(1).click()
 await page.click('[data-hub="1"]')
 await page.click('[data-code="HOU"]')
 assert.match(await inputs.nth(1).inputValue(),/HOU/)
 await buttons.first().click()
 await page.click('[data-hub="1"]')
 await page.click('[data-code="HOU"]')
 assert.match(await inputs.first().inputValue(),/Nivel 1/)
 await page.goto(base+'home.html')
 await page.selectOption('#to55','hub-2-3')
 await page.click('#use55')
 await page.waitForSelector('#ride:not([hidden])')
 assert.match(await inputs.last().inputValue(),/Terminal 28/)
 console.log(engine,width,'terminals OK')
 const driver=await context.newPage()
 await driver.goto(base+'driver.html')
 await driver.click('#openDemo51')
 await driver.locator('#list .tripChat60[data-status=confirmed]').first().click()
 await page.goto(await driver.locator('#help57 .chips57 a').evaluate(e=>e.href))
 await page.waitForSelector('.more61')
 for(const p of [page,driver]){
  assert.equal(await p.locator('.phrases61 button').count(),13)
  await p.click('.more61')
  await snap(p===page?'client':'driver',p)
  await p.locator('.phrases61 button').nth(p===page?9:0).click()
  const phrase=await p.inputValue('#help57 input')
  assert.match(phrase,p===page?/equipaje/:/Llegué/)
  assert.equal(await p.locator('.log57 .own57').count(),0)
  await p.click('#help57 form button[type=submit]')
  await (p===page?driver:page).locator('.log57 p').filter({hasText:phrase}).first().waitFor()
 }
 assert.deepEqual(errors,[])
 console.log(engine,width,'chat OK')
 await context.close()
}
}finally{await browser.close()}
