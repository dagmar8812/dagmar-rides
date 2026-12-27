// Loaded in the driver's private screen only.
let currentCard=null
function simulatedMember(r){
 const old=samples.find(x=>x.id===r.id)||r
 return old.club||=( {member:r.id,verified:true,balance:4,rides:4,rating:4.75,passengerScore:r.stage==='done'?5:null,comment:r.stage==='done'?'Excelente viaje, gracias.':'',blocked:false} )
}
async function blocking(m,b){
 const block=!m.blocked
 if(!confirm((block?'Bloquear nuevas solicitudes de ':'Permitir solicitudes de ')+m.member.slice(0,8)+'? Los viajes existentes se mantienen.'))return
 try{
 if(!demo)await api('block',{member:m.member,blocked:block})
 m.blocked=block;b.textContent=block?'Desbloquear':'Bloquear'
 toast(block?'Nuevas solicitudes bloqueadas':'Cliente habilitado')
 }catch(e){toast(e.message)}
}
async function directory44(offset=0){
 const dlg=$('members44'),box=$('directory44')
 if(!dlg.open)dlg.showModal()
 box.replaceChildren()
 const heading=el(box,'div',null,'bar');el(heading,'h2','Clientes');btn(heading,'Cerrar',()=>dlg.close())
 try{
 const all=demo?samples.map(r=>{const c=simulatedMember(r);return {...c,id:r.id,name:JSON.parse(r.body).name,demoRider65:JSON.parse(r.body).demoRider65}}):await api('directory',{offset})
 if(demo&&typeof matchMedia==='function')for(const [id,name] of [['alex','Alex Morgan'],['ana','Ana Díaz']]){
  if(!all.some(x=>x.demoRider65===id)&&RideSuite.demoFace65(id))all.unshift({id,name,demoRider65:id,rides:0,balance:0,example65:true})
 }
 if(!all.length)el(box,'p','Sin clientes en esta página.')
 for(const item of all){
 const c=demo&&!item.example65?simulatedMember({id:item.id}):{...item,member:item.id}
 const card=el(box,'div',null,'room44')
 const identity65=el(card,'b',item.name||'Cliente '+item.id.slice(0,8))
 if(typeof matchMedia==='function'){identity65.classList.add('name65');identity65.prepend(RideSuite.tripFace65(item,demo))}
 if(item.example65){el(card,'small','Demo · 0 viajes');continue}
 el(card,'small',item.id.slice(0,8)+' · '+item.rides+' viajes · '+item.balance+' puntos · '+(item.rating?Number(item.rating).toFixed(1)+' ★':'Sin valorar'))
 const b=btn(card,c.blocked?'Desbloquear':'Bloquear',()=>blocking(c,b))
 }
 if(offset)btn(box,'Anterior',()=>directory44(offset-50))
 if(all.length===50)btn(box,'Más clientes',()=>directory44(offset+50))
 }catch(e){toast(e.message)}
}
document.getElementById('clients44').onclick=()=>directory44()
const ruleText=p=>p.overlap?'Se solapan los horarios':p.slack==null?'Faltan coordenadas. Verifica el traslado.':p.slack<0?'Llegarías '+Math.abs(p.slack)+' min tarde':'Margen de '+p.slack+' min'
async function checkSchedule(r){
 if(demo)return r.status==='pending'?[{first:'DR-00002',next:r.id,warning:true,minutes:45,stops:0,travel:28,buffer:15,slack:-8,source:'model',pickup:RideModel.instant(r.d.pickup),arrival:RideModel.instant(r.d.pickup)+480000}]:[]
 return (await api('schedule',{id:r.id})).pairs
}
async function renderSchedule(c){
 c.checked=Date.now()
 const box=c.schedule
 try{
 const pairs=await checkSchedule(c.r)
 if(currentCard!==c)return
 box.replaceChildren()
 const risks=pairs.filter(p=>p.warning),summary=c.slot.children[0]
 summary.textContent=risks.length?'⚠ '+ruleText(risks[0])+(risks.length>1?' · +'+(risks.length-1):''):pairs.length?'Agenda · '+ruleText(pairs.reduce((a,b)=>a.slack<b.slack?a:b)):'Agenda · Sin viajes cercanos'
 summary.className=risks.length?'risk44':''
 el(box,'b','Disponibilidad entre viajes')
 if(!pairs.length)el(box,'small','Sin viajes cercanos en la agenda de reservas aprobadas.')
 for(const p of pairs){
 el(box,'small',p.first+' → '+p.next+(p.provisional?' · incluye oferta sin pagar':''))
 el(box,'p',ruleText(p),p.warning?'risk44':'')
 el(box,'small',p.minutes+' min de viaje + '+p.buffer+' de espera y margen + '+p.stops+' de paradas + '+(p.travel??'¿?')+' de traslado')
 if(p.arrival)el(box,'small','Llegada '+central(p.arrival).slice(11)+' · Recogida '+central(p.pickup).slice(11)+' CT')
 el(box,'small',(sources[p.source]||'Estimación')+(p.uncertain?' · Revisa los tramos sin tráfico verificado.':''))
 }
 btn(box,'Recalcular disponibilidad',()=>renderSchedule(c))
 }catch{c.slot.children[0].textContent='⚠ Verifica tu agenda';c.slot.children[0].className='risk44';box.textContent='Revisa la agenda. No se pudo calcular el tiempo entre viajes.'}
}
async function approve44(r,cents:number){
 try{
 const list=await checkSchedule(r)
 const warnings=list.filter(x=>x.warning)
 if(warnings.length&&!confirm(warnings.map(p=>p.first+' → '+p.next+' · '+ruleText(p)).join('\n')+'\n¿Revisaste los horarios y quieres continuar?'))return
 const m=demo?simulatedMember(r):(await api('club',{id:r.id})).club
 if(m.blocked)return toast('Cliente bloqueado. Verifica su ficha.')
 const discount=!demo&&m.verified&&m.balance>=5&&cents>=500+Math.max(r.pricing?.floor||0,100)?500:0
 const decision=driverLabel50('¿Aprobar esta tarifa y solicitar el pago?|Approve this fare and request payment?|Approuver ce tarif et demander le paiement ?|Aprovar esta tarifa e solicitar pagamento?|Preis bestätigen und Zahlung anfordern?')
 const item=driverLabel50('Tarifa|Fare|Tarif|Tarifa|Fahrpreis')+' · '+usd(cents-discount)+(discount?' (−$5)':'')
 const tip=driverLabel50('Propina|Tip|Pourboire|Gorjeta|Trinkgeld')+' · '+usd(r.tipCents||0)
 if(confirm([decision,item,tip].join('\n')))act('approve',r,{cents,version:r.pricing?.at,override:!!warnings.length})
 }catch(e){toast(e.message)}
}
function showComfort(guest,d){
 const p=d.preferences
 if(!p)return
 const x=p.guest
 if(x){
 el(guest,'b','Viaja '+x.name+(x.senior?' · Persona mayor':''))
 const phone=el(guest,'a',x.phone);phone.href='tel:'+x.phone.replace(/[^0-9+]/g,'')
 }
 const choices={cold:'Fría',ambient:'Ambiente',warm:'Cálida',off:'Sin música',low:'Volumen bajo',medium:'Volumen medio',high:'Volumen alto',quiet:'Silencio',talk:'Conversar',any:'Sin preferencia',none:'Sin equipaje'}
 el(guest,'small',[p.air,p.music,p.chat,p.size].map(v=>choices[v]||v).join(' · '))
}
function prepareRoom(p,r,end,timeline){
 RideRoom.stop()
 const pin=el(p,'div',null,'room44'),slot=DagmarCompact.fold(timeline,'Comprobando disponibilidad…'),club=DagmarCompact.fold(end,'Dagmar Club',true)
 club.className='fold45 clubPanel45'
 slot.children[0].setAttribute('aria-live','polite')
 slot.hidden=r.status==='cancelled'||r.stage==='done'
 const c=currentCard={r,pin,slot,club,schedule:el(slot,'div',null,'room44'),card:el(club,'div',null,'room44')}
 if(!['cancelled'].includes(r.status)&&r.stage!=='done')renderSchedule(c)
 refreshRoom(true)
}
async function refreshRoom(first=false){
 const c=currentCard
 if(!c||!first&&(!c.card.isConnected||view>2||c.r.id!==selected))return
 const r=c.r,box=c.card
 if(!first&&r.stage!=='done'&&r.status!=='cancelled'&&Date.now()-c.checked>120000)renderSchedule(c)
 try{
 const {club:m,pin,gifts}=demo?{club:simulatedMember(r),pin:{allowed:r.stage!=='done',list:[],leg:Number(!!returning(r)),phase:r.stage},gifts:[]}:await api('club',{id:r.id})
 if(currentCard!==c)return
 RideRoom.location(c.pin,{lang:locale48(),side:'driver',demo,id:r.id,api:x=>api('near',{id:r.id,...x})},r.stage!=='done'&&r.status==='confirmed'?pin:null)
 c.club.hidden=!m.member
 if(!m.member)return
 c.club.children[0].textContent='Dagmar Club'+(m.blocked?' · Bloqueado':m.rating?' · '+Number(m.rating).toFixed(1)+' ★':'')+(r.stage==='done'?' · Valorar':'')+(r.additional||r.tipCents&&(r.tipKind==='after'?r.tipPayment==='paid':['paid','partial'].includes(r.payment))?' · Agradecer':'')
 if(!first&&c.score===m.passengerScore&&c.comment===m.comment&&c.blocked===m.blocked)return
 c.blocked=m.blocked
 c.score=m.passengerScore;c.comment=m.comment
 box.replaceChildren()
 el(box,'b','Dagmar Club · '+m.member.slice(0,8).toUpperCase())
 el(box,'small',m.rides+' viajes · '+Math.max(0,m.balance)+' puntos · '+(m.rating?Number(m.rating).toFixed(1)+' ★':'Sin valoración'))
 if(!m.verified)el(box,'small','Código personal pendiente. Los puntos se conservan.')
 if(m.discount)el(box,'small','Descuento aplicado · '+usd(m.discount))
 if(m.passengerScore)el(box,'p','Tu valoración · '+m.passengerScore+' ★  '+(m.comment||''))
 if(r.stage==='done'&&r.status==='confirmed')RideRoom.rating(el(box,'div'),'es',true,m,async x=>{
 if(!demo)await api('review',{id:r.id,...x})
 Object.assign(m,{driverScore:x.stars,behavior:x.text})
 })
 const b=btn(box,m.blocked?'Desbloquear':'Bloquear',()=>blocking(m,b))
 if(gifts.length)el(box,'small','Aportes extra · '+gifts.map(g=>usd(g.cents)+' ('+g.payment+')').join(' / '))
 if(r.additional||r.tipCents&&(r.tipKind==='after'?r.tipPayment==='paid':['paid','partial'].includes(r.payment))){
 const note=el(box,'textarea');note.rows=3;note.maxLength=320
 note.value=m.dedication||'¡Gracias por tu propina, '+r.d.name.trim().split(' ')[0]+'! Aprecio tu confianza. Espero volver a llevarte pronto. — Dagmar'
 const send=btn(box,'♥  Dejar agradecimiento',async()=>{
 if(!note.value.trim())return note.focus()
 send.disabled=true
 try{if(!demo)await api('thanks',{id:r.id,text:note.value})
 m.dedication=note.value;send.classList.add('sent44');send.textContent='♥  Guardado para el cliente'
 }catch(e){toast(e.message)}finally{send.disabled=false}
 },'primary')
 }
 }catch(e){if(first)box.textContent='No se pudo abrir la ficha del cliente.'}
}
