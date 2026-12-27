import {chromium} from 'playwright-core'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']})
try{
const base='https://test.example/prueba/'
for(const width of [390,1366]){
 const context=await browser.newContext({viewport:{width,height:844},locale:'es-US',serviceWorkers:'block',colorScheme:width===390?'light':'dark'})
 const page=await context.newPage(),errors=[]
 page.setDefaultTimeout(5000)
 page.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,130))})
 await page.route('**/*',async route=>{
  const url=route.request().url()
  if(!url.startsWith(base))return route.abort()
  const file=url.slice(base.length).split('?')[0]
  if(!/^[a-zA-Z0-9_\-.]+$/.test(file))return route.abort()
  try{return await route.fulfill({path:'docs/'+file})}catch{return route.abort()}
 })
 await page.goto(base+'home.html')
 await page.waitForSelector('#weather .sky')
 for(const [phase,ms] of [['day53','2027-06-01T18:00:00Z'],['night53','2027-06-02T04:00:00Z']]){
  await page.clock.setFixedTime(new Date(ms))
  await page.evaluate(()=>weather())
  await page.waitForSelector('#weather .'+phase)
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
  await page.locator('#weather').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
  await page.waitForTimeout(350)
  await page.locator('#weather').screenshot({path:'../'+phase+'-'+width+'.png'})
 }
 await page.click('#home [data-account52]')
 const panel=page.locator('#account52')
 await panel.getByText(/Entrar con passkey/).click()
 await panel.getByText('Ana Díaz').click()
 await panel.locator('.tripSky53 .night53').waitFor()
 await panel.getByText(/Crear passkey/).click()
 await panel.getByText(/Simulación completada/).waitFor()
 assert.deepEqual(errors,[])
 console.log('OK · demo passkey and sky',width)
 await context.close()
}
}finally{await browser.close()}
