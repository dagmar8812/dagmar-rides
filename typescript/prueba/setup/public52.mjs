import {readFileSync,writeFileSync,copyFileSync} from 'node:fs'
const out=process.argv[2]
if(!out||out==='docs')throw Error('Use a separate copy of the existing Pages demo')
for(const file of ['driver-192.png','driver-512.png','driver-preview.css','driver-preview.js','driver.html','driver.webmanifest','collections.html','earnings.html','localevents.html','schedule.html','booking-preview.css','booking-preview.js','account52.js','suite.css','suite.js','sw.js','manifest.webmanifest'])copyFileSync('docs/'+file,out+'/'+file)
const read=file=>readFileSync('docs/'+file,'utf8')
const mount=`
for(const target of document.querySelectorAll('#home .homeFinder, #identity48 .identityGrid48')){
 if(target.previousElementSibling?.hasAttribute('data-account52'))continue
 const button=document.createElement('button')
 button.type='button'
 button.setAttribute('data-account52','')
 target.before(button)
}
for(const note of document.querySelectorAll('#contact small'))if(note.textContent.startsWith('Dagmar Rides 5.1'))note.textContent=note.textContent.replace('5.1','5.3')
`
const app=read('app.js').replace('globalThis.riderUI52=globalThis.initRider52',mount+'globalThis.riderUI52=globalThis.initRider52')
if(!app.includes(mount))throw Error('Missing account initialization')
writeFileSync(out+'/app.js',read('account52.js')+'\n;\n'+app)
