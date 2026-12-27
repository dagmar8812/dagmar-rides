import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const source=readFileSync('docs/suite.js','utf8')
const {answers,find60}=runInNewContext(source.slice(source.indexOf(' const answers=['),source.indexOf(' const topics60='))+';({answers,find60})')
assert.equal(answers.length,36)
for(const [id,[titles,keys,body]] of answers.entries()){
 const phrases=titles.split('|'),replies=body.split('|')
 assert.equal(phrases.length,5)
 assert.equal(replies.length,5)
 for(const [i,phrase] of phrases.entries()){
  assert.equal(find60(phrase),id,phrase)
  assert(replies[i].length>35,phrase)
 }
}
for(const [q,id] of Object.entries({'¿Cuánto cuesta de IAH al puerto?':1,'¿Cuánto tiempo me esperan en Hobby?':27,'Se retrasó mi vuelo':13,'¿Qué pasa si llega tarde el conductor?':28,'¿Puedo llevar 3 maletas?':7,'¿Qué pasa si cancelo?':25,'Quiero hablar con Dagmar':35,'I need a child seat':10,'How do I pay?':18,'Quel prix ?':1,'Wie viel kostet es?':1,'Posso levar malas?':7,'Tengo otra duda sobre Marte':-1})){
 assert.equal(find60(q),id,q)
}
console.log('36 x 5 FAQ entries verified')
