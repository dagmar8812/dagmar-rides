// Add a release at the end of src/releases.json before building.
// Each category has five translations, in es|en|fr|pt|de order.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=p=>readFileSync(p,'utf8')
const entries=JSON.parse(read('src/releases.json'))
let previous=''
for(const {version,...notes} of entries){
 assert.match(version,/^\d+\.\d+(?:\.\d+)?$/)
 assert(version.localeCompare(previous,'en',{numeric:true})>0,'Append releases in ascending order')
 assert(Object.keys(notes).length,'Missing release notes')
 for(const [key,line] of Object.entries(notes)){
  assert(['new','improved','fix'].includes(key))
  assert(line.split('|').length===5&&line.split('|').every(t=>t.trim()),'Missing translation for '+version)
 }
 previous=version
}
const saved=read('src/web/suite.ts').split('/* releases:start */')[1].split('/* releases:end */')[0]
const before=JSON.parse(saved)
assert(before.every(({version},i)=>entries[i]?.version===version),'Retain previous versions and append the new release')
if(existsSync('package.json')){
const pkg=JSON.parse(read('package.json'))
assert.equal(previous.split('.').length===2?previous+'.0':previous,pkg.version,'Add a matching release to src/releases.json')
}
function update(path,pattern,content){
 const input=read(path)
 assert(pattern.test(input),path)
 const output=input.replace(pattern,()=>content)
 if(output!==input)writeFileSync(path,output)
}
update('src/web/suite.ts',/\/\* releases:start \*\/[\s\S]*?\/\* releases:end \*\//,'/* releases:start */'+JSON.stringify(entries).replaceAll('<','\\u003c')+'/* releases:end */')
update('src/web/sw.ts',/const cacheName=prefix\+'[^']+'/, "const cacheName=prefix+'v"+previous+"-shell'")
