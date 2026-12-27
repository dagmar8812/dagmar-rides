// The private application retains capabilities only for the current browser tab.
const flow50=(()=>{
 const el=RideSuite.el,L=lx48
 const names={
 pending:'Solicitud pendiente de aprobación|Awaiting approval|En attente d’approbation|Aguardando aprovação|Freigabe ausstehend',
 awaiting_payment:'Pendiente de pago|Payment pending|En attente de paiement|Aguardando pagamento|Zahlung ausstehend',
 confirmed:'Mis reservas|My reservations|Mes réservations|Minhas reservas|Meine Buchungen',
 cancelled:'Viaje cancelado|Ride cancelled|Trajet annulé|Viagem cancelada|Fahrt storniert'}
 const paths={pending:'pending',awaiting_payment:'payment',confirmed:'myreservations',cancelled:'myreservations'}
 const titles={pending:'Pending Requests',payment:'Payment',myreservations:'My Reservations'}
 const msg='Prueba · Sin envíos ni cobros|Demo · No messages or charges|Démo · Aucun envoi ni débit|Teste · Sem envios nem cobranças|Demo · Kein Versand oder Einzug'
 const remove='Retirar y eliminar solicitud|Withdraw and delete request|Retirer et supprimer|Retirar e excluir pedido|Anfrage zurückziehen und löschen'
 const saved=()=>{try{return JSON.parse(sessionStorage.getItem('rides.private.v1')||'[]')}catch{return []}}
 function remember(d){
  if(demoTrip||!access)return
  const a=saved().filter(r=>r.access!==access)
  if(d)a.unshift({access,reference:d.reference,pickup:d.pickup,status:d.status})
  try{sessionStorage.setItem('rides.private.v1',JSON.stringify(a.slice(0,30)))
   if(!d){sessionStorage.removeItem('trip');sessionStorage.removeItem('lang')}
  }catch{}
 }
 const listing=()=>demoTrip?RidePreview.list().map(r=>({...r,reference:r.id.slice(0,8),pickup:JSON.parse(r.body).pickup})):saved()
 const url=r=>demoTrip?RidePreview.path(r):paths[r.status]+'.html?lang='+$('lang').value+'#'+r.access
 // Load only visible portraits. Keep private data out of browser storage.
 const portraits65=new Map<string,Promise<string>>()
 const visible65=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   const link=entry.target as HTMLAnchorElement
   visible65.unobserve(link)
   const token=link.hash.slice(1)
   if(!token)continue
   if(!portraits65.has(token))portraits65.set(token,fetch('/track',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({access:token,avatarOnly65:true}),signal:AbortSignal.timeout(8000)})
    .then(async res=>res.ok?(await res.json()).value:'').catch(()=>'')) 
   portraits65.get(token)?.then(value=>{if(link.isConnected&&value)link.prepend(RideSuite.face65(value,'',''))})
  }
 }):null
 function items(box,list){
  for(const r of list){
   const a=el(box,'a',L(names[r.status])+' · '+r.pickup.replace('T',' ')+' CT · '+r.reference.toUpperCase()+'  ↗')
   if(typeof matchMedia==='function'&&demoTrip)a.prepend(RideSuite.tripFace65({...r,d:JSON.parse(r.body)},true))
   a.href=url(r);a.rel='noreferrer'
   if(!demoTrip)visible65?.observe(a)
   if(!demoTrip)a.onclick=e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();sessionStorage.setItem('trip',r.access);sessionStorage.setItem('lang',$('lang').value);location.assign(paths[r.status]+'.html?return=1')}}
  }
 }
 function goToOffer(ref){
  const target=listing().find(r=>r.reference===ref&&r.status==='awaiting_payment')
  if(target)location.assign(url(target))
 }
 function directory(change?:{status?:string,id?:string,cents?:number}){
  if(demoTrip&&change?.status==='awaiting_payment'){
   const ref=change.id.slice(0,8)
   RideAlerts.post({kind:'offer',id:ref,ref,cents:change.cents})
  }
  const current=listing()
  RideAlerts.prune(e=>current.some(r=>r.reference===e.ref&&r.status==='awaiting_payment'))
  const box=$('journey50'),pending=location.pathname.endsWith('/pending.html'),pay=location.pathname.endsWith('/payment.html')
  const kind=pending?'pending':pay?'awaiting_payment':'confirmed'
  document.title=titles[paths[kind]]+' · Dagmar Rides'
  document.querySelector('main').hidden=true;box.replaceChildren()
  el(box,'small',demoTrip?L(msg):'DAGMAR RIDES')
  el(box,'h2',L(names[kind]))
  const available=listing().filter(r=>pending?['pending','awaiting_payment'].includes(r.status):r.status===kind)
  if(!available.length)el(box,'p',L('No hay viajes aquí en esta pestaña. Abre tu enlace privado o solicita un viaje.|No rides here in this tab. Open your private link or request a ride.|Aucun trajet ici. Ouvrez votre lien privé ou réservez.|Nenhuma viagem aqui. Abra seu link privado ou reserve.|Keine Fahrten in diesem Tab. Öffne deinen privaten Link oder buche eine Fahrt.'))
  items(box,available)
  const home=demoTrip?'./':'__RIDES_HOME__'
  el(box,'a',L('Reservar viaje|Book a ride|Réserver|Reservar viagem|Fahrt buchen')+'  →').href=home+'bookaride.html'
  if(!pending)el(box,'a',L('Ver solicitudes|View requests|Voir les demandes|Ver pedidos|Anfragen anzeigen')+'  →').href='pending.html'
  else el(box,'a',L(names.confirmed)+'  →').href='myreservations.html'
  $('refresh').onclick=()=>location.reload()
  $('privacy').textContent=demoTrip?'':t('private')
 }
 let last='',timer,mapKey='',offset=0
 function clock(d){
  const now=Date.now()+offset
  const remain=Math.max(0,Math.ceil(((d.approvedAt||0)+1800000-now)/1000))
  if(d.status==='pending')return now-d.created>900000?L('La revisión tarda más de lo previsto. Te avisaremos aquí.|Review is taking longer. We’ll update you here.|L’examen se prolonge. Suivez les mises à jour ici.|A análise está demorando. Avisaremos aqui.|Die Prüfung dauert länger. Hier folgen Updates.'):L('Revisión estimada en 5–15 min|Estimated review in 5–15 min|Avis sous 5 à 15 min environ|Análise estimada em 5–15 min|Prüfung in etwa 5–15 Min.')
  if(d.status==='awaiting_payment')return remain?L('Tiempo sugerido para pagar|Suggested time to pay|Délai indicatif de paiement|Prazo sugerido para pagar|Empfohlene Zahlungszeit')+' · '+Math.floor(remain/60)+':'+String(remain%60).padStart(2,'0'):L('La tarifa sigue pendiente de pago.|Your fare is still awaiting payment.|Paiement toujours attendu.|O pagamento continua pendente.|Zahlung weiterhin offen.')
  return d.status==='confirmed'?t(d.payment)+' · '+d.pickup.replace('T',' ')+' CT':''
 }
 function details(d){
  const target=$('detail50'),key=JSON.stringify([d.reference,d.route,d.gps,d.status,d.newDestination,d.changeAt,d.stage,d.shared?.[0]?.revision,d.shared?.[1]?.revision,$('lang').value])
  if(key===mapKey)return
  const oldMap=target.querySelector?.('.mapWrap')
  const displayBack=oldMap&&oldMap.rideId===d.reference&&oldMap.rideStage===d.stage?oldMap.displayBack:undefined
  mapKey=key;target.replaceChildren()
  if(!d.route?.length)return
  const ul=el(target,'ul')
  d.route.forEach((name,i)=>{const li=el(ul,'li');el(li,'b',!i?'A':i===d.route.length-1?'B':String(i));el(li,'div',name)})
  if(d.status==='confirmed'&&(d.gps?.some(Boolean)||d.shared?.[0]?.points)){
   rideMap(target,{id:d.reference,stage:d.stage,d,passenger:true,displayBack})
  }
  const detail=el(target,'details')
  el(detail,'summary',L('Detalles del viaje|Ride details|Détails du trajet|Detalhes da viagem|Fahrtdetails'))
  el(detail,'small',[d.miles&&d.miles+' mi',d.minutes&&d.minutes+' min',d.passengers&&'👤 '+d.passengers,Number.isFinite(d.bags)&&'🧳 '+d.bags,d.flight,d.notes].filter(Boolean).join(' · '))
  if(d.status==='confirmed'&&!d.gps?.some(Boolean))el(detail,'small',L('Sin coordenadas. Consulta la ruta por dirección.|No coordinates. Look up the route by address.|Sans coordonnées. Consultez le trajet par adresse.|Sem coordenadas. Consulte a rota pelo endereço.|Keine Koordinaten. Route per Adresse öffnen.'))
  if(!demoTrip||d.route){
   const route=[...d.route]
   if(d.newDestination)route[route.length-1]=d.newDestination
   const link=el(detail,'a',L('Abrir ruta|Open route|Ouvrir le trajet|Abrir rota|Route öffnen')+' ↗')
   const q=new URLSearchParams({api:'1',origin:route[0],destination:route.at(-1),travelmode:'driving'})
   if(route.length>2)q.set('waypoints',route.slice(1,-1).join('|'))
   link.href='https://www.google.com/maps/dir/?'+q;link.target='_blank';link.rel='noreferrer noopener'
  }
  if(d.proposed)el(target,'small',L('Cambios en revisión|Changes under review|Modifications en attente|Alterações em análise|Änderungen in Prüfung')+' · '+d.proposed)
 }
 function paint(d){
  const box=$('journey50'),path=paths[d.status]||'myreservations',k=path+d.status+$('lang').value+d.stage+d.payment+(d.avatar65||'')
  if(d.clock)offset=d.clock-Date.now()
  remember(d)
  if(!demoTrip||params.has('request')){
   const ref=d.reference
   RideAlerts.prune(e=>e.ref===ref&&d.status===(e.kind==='sent'?'pending':'awaiting_payment'))
   if(d.status==='pending')RideAlerts.post({kind:'sent',id:ref,ref})
   else if(d.status==='awaiting_payment')RideAlerts.post({kind:'offer',id:ref,ref,cents:d.cents})
  }
  if(last!==k){
   last=k;document.title=titles[path]+' · Dagmar Rides'
   if(location.protocol!=='file:'&&(!demoTrip||params.has('request'))){
    const query=demoTrip?location.search:''
    history.replaceState({resume48:true},'',path+'.html'+query)
   }
   box.replaceChildren();el(box,'small','DAGMAR   /   '+d.reference.toUpperCase())
   const title65=el(box,'h2',L(names[d.status]||names.confirmed))
   if(typeof matchMedia==='function'&&(demoTrip||d.avatar65)){
    title65.classList.add('name65');title65.prepend(RideSuite.tripFace65({...d,id:d.reference},demoTrip))
   }
   const text=el(box,'p',clock(d));clearInterval(timer)
   if(['pending','awaiting_payment'].includes(d.status))timer=setInterval(()=>{text.textContent=clock(d)},1000)
   if(d.status!=='cancelled'){
    const list=el(box,'ol')
    const n=['pending','awaiting_payment','confirmed'].indexOf(d.status)
    ;['Solicitud|Request|Demande|Pedido|Anfrage','Pago|Payment|Paiement|Pagamento|Zahlung','Reserva|Booking|Réservation|Reserva|Buchung'].forEach((v,i)=>{const li=el(list,'li',(i<n?'✓ ':i+1+' · ')+L(v),null,i<=n?'on50':'');if(i===n)li.setAttribute('aria-current','step')})
   }
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)box.animate?.([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:360})
   const test=$('test50');test.replaceChildren()
   if(demoTrip&&params.has('request')){
    el(test,'b',L(msg))
    el(test,'a',L('Revisar como conductor|Review as driver|Voir côté chauffeur|Ver como motorista|Als Fahrer prüfen')+' ↗').href='driver.html?ref='+encodeURIComponent(params.get('request'))
   }
   const nav=$('flowLinks50');nav.replaceChildren()
   el(nav,'a',L(names.confirmed)).href='myreservations.html?lang='+$('lang').value
   if(!demoTrip&&access){
    const caption=L('Copiar enlace privado|Copy private link|Copier le lien privé|Copiar link privado|Privatlink kopieren')
    const copy=el(nav,'button',caption,async()=>{
     const link=location.origin+'/'+path+'.html?lang='+$('lang').value+'#'+access
     try{await navigator.clipboard.writeText(link);copy.textContent='✓ '+caption}catch{prompt(caption,link)}
    })
   }
   const others=$('stored50');others.replaceChildren()
   items(others,listing().filter(r=>r.reference!==d.reference&&r.status==='confirmed'))
  }
  details(d)
  const unpaid=['pending','awaiting_payment'].includes(d.status)
  $('withdraw50').hidden=!unpaid
  $('withdraw50').textContent=L(remove);$('withdraw50').onclick=withdraw
  if(unpaid)$('cancelPanel').hidden=true
  $('ref').hidden=true
  if(d.status==='pending'){
   $('pendingNote50').textContent=L('Aquí verás la tarifa cuando el conductor la apruebe. Todavía no hay ningún cargo.|Your fare will appear here after driver approval. You haven’t been charged.|Le prix s’affichera ici après approbation. Aucun débit.|A tarifa aparecerá aqui após a aprovação. Nenhuma cobrança.|Nach Freigabe erscheint hier der Preis. Es wurde noch nichts abgebucht.')+' '+({sms:' · SMS',email:' · Email'}[d.comm]||'')
   for(const id of ['wallet44','rules','terms48','state','hint','tripOutlook','loyal45'])$(id).hidden=true
  }else{
   $('pendingNote50').textContent=''
   for(const id of ['wallet44','state','hint'])$(id).hidden=false
   if(d.status==='awaiting_payment')$('state').hidden=true
  }
  if(demoTrip){
   $('privacy').textContent=L(msg)
   $('demoBar').querySelector('b').textContent=L(msg)
   $('restart').textContent=L('1 · Al reservar|1 · Booking|1 · Réserver|1 · Reserva|1 · Buchung')
   $('finish').textContent=L('2 · Viaje finalizado|2 · Completed ride|2 · Trajet terminé|2 · Viagem concluída|2 · Fahrt beendet')
  }
 }
 async function withdraw(){
  const dialog=$('change48');dialog.replaceChildren()
  const top=el(dialog,'div','',null,'head48');el(top,'strong',L(remove));el(top,'button','×',()=>dialog.close())
  const hint=el(dialog,'p',L('Se eliminará la solicitud sin pagar. No puedes deshacerlo.|The unpaid request will be deleted permanently.|Cette demande non payée sera supprimée définitivement.|O pedido não pago será excluído permanentemente.|Die unbezahlte Anfrage wird endgültig gelöscht.'))
  let email
  if(!demoTrip){email=el(dialog,'input');email.type='email';email.placeholder='Email';email.required=true;email.autocomplete='email'}
  const send=el(dialog,'button',L(remove),async()=>{
   if(email&&!email.reportValidity())return
   send.disabled=true
   try{
    if(!['pending','awaiting_payment'].includes(data.status))throw Error()
    if(demoTrip){if(params.get('request'))RidePreview.forget(params.get('request'))}
    else{const result=await roomPost('withdraw',{email:email.value,confirm:true});if(!result.deleted)throw Error();remember(null)}
    location.replace('pending.html')
   }catch{send.disabled=false;hint.textContent=L('No se pudo retirar. Revisa el correo y el estado del pago.|Check your email and payment status before retrying.|Vérifiez l’e-mail et le paiement.|Confira o e-mail e o pagamento.|E-Mail und Zahlung prüfen.')}
  },'action48')
  dialog.showModal()
 }
 // When the rider is viewing the list, update only entries with a known private token.
 let polling=false
 async function refreshList(){
  if(polling||access||document.hidden)return
  polling=true
  try{
   let changed=false
   const rows=saved()
   for(const r of rows.filter(x=>['pending','awaiting_payment'].includes(x.status)).slice(0,6)){
    const response=await fetch('/track',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({access:r.access}),signal:AbortSignal.timeout(8000)})
    if(response.status===404){rows.splice(rows.indexOf(r),1);changed=true;continue}
    if(!response.ok)continue
    const d=await response.json()
    if(r.status!==d.status){
     if(d.status==='awaiting_payment')RideAlerts.post({kind:'offer',id:r.reference,ref:r.reference,cents:d.cents})
     r.status=d.status;changed=true
    }
   }
   if(changed){sessionStorage.setItem('rides.private.v1',JSON.stringify(rows));directory()}
  }catch{}finally{polling=false}
 }
 return {paint,directory,remember,refreshList,goToOffer}
})()
