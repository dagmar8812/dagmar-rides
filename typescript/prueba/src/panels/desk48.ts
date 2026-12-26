const driverText48={
 nav:['Viajes|Agenda|Cobros|Eventos|Balance','Rides|Schedule|Payments|Events|Balance','Trajets|Agenda|Paiements|Événements|Bilan','Viagens|Agenda|Pagamentos|Eventos|Saldo','Fahrten|Plan|Zahlungen|Events|Bilanz'],
 stats:['Solicitudes|Para hoy|Cobrado total','Requests|Today|Collected','Demandes|Aujourd’hui|Encaissé','Pedidos|Hoje|Recebido','Anfragen|Heute|Einnahmen'],
 top:['Clientes|Mis costos|Actualizar','Clients|My costs|Refresh','Clients|Mes frais|Actualiser','Clientes|Meus custos|Atualizar','Kunden|Kosten|Aktualisieren'],
 title:['Tus viajes|Agenda de viajes|Control de cobros|Eventos cercanos|Balance diario','Your rides|Schedule|Payments|Local events|Daily balance','Vos trajets|Agenda|Paiements|Événements|Bilan quotidien','Suas viagens|Agenda|Pagamentos|Eventos locais|Saldo diário','Deine Fahrten|Fahrplan|Zahlungen|Events|Tagesbilanz'],
 day:['Confirmadas hoy|Sin recogidas pendientes|Recogidas pendientes','Confirmed today|No pickups left|Pickups left','Confirmées ce jour|Aucune prise en charge|Départs à venir','Confirmadas hoje|Sem embarques|Embarques pendentes','Heute bestätigt|Keine Abholungen|Offene Abholungen'],
 tab:['Todos|Solicitudes|Confirmados|Historial|Por pagar','All|Requests|Confirmed|History|Unpaid','Tous|Demandes|Confirmés|Passés|À payer','Todos|Pedidos|Confirmados|Histórico|A pagar','Alle|Anfragen|Bestätigt|Verlauf|Offen'],
 inner:['Viaje|Cobro|Cliente','Ride|Payment|Rider','Trajet|Paiement|Client','Viagem|Pagamento|Cliente','Fahrt|Zahlung|Kunde']
}
const locale48=()=>$('driverLang48')?.value||'es'
const desk48=(key,i)=>driverText48[key][Math.max(0,RideSuite.langs.indexOf(locale48()))].split('|')[i]
function today48(){
 const p=$('today48');p.hidden=view!==0
 if(p.hidden)return
 const legs=rows.flatMap(Ledger.legs).filter(x=>x.active&&x.date===central().slice(0,10)).sort((a,b)=>a.time.localeCompare(b.time))
 const stamp=JSON.stringify([locale48(),legs.map(x=>[x.r.id,x.time,x.r.stage,x.route])])
 if(p.dataset.stamp===stamp)return
 p.dataset.stamp=stamp;p.replaceChildren()
 const left=el(p,'div',null,'todayHero48')
 el(left,'small','HOUSTON   /   CT')
 el(left,'h2',desk48('day',0))
 el(left,'strong',legs.length+'  ·  '+desk48('day',legs.length?2:1))
 const list=el(p,'div',null,'timeline48')
 if(!legs.length)list.hidden=true
 for(const s of legs){
 const b=btn(list,'',()=>{resetFilters();openRide46(s.r)})
 el(b,'strong',s.time);const info=el(b,'div')
 el(info,'b',s.r.d.name+(s.i?' · ↩':''))
 el(info,'small',s.route[0]+' → '+s.route.at(-1));el(b,'span','›')
 }
}
const marks48=r=>[r.viewedAt&&driverLabel50('Vista|Viewed|Consulté|Vista|Gesehen'),r.acceptedAt&&driverLabel50('Aceptada|Accepted|Accepté|Aceita|Akzeptiert'),r.payment==='paid'&&driverLabel50('Pagada|Paid|Payé|Paga|Bezahlt'),r.payment==='held'&&driverLabel50('Autorizada|Authorized|Autorisé|Autorizada|Autorisiert'),r.changeAt&&driverLabel50('Cambio solicitado|Change requested|Modification demandée|Alteração solicitada|Änderung angefragt')].filter(Boolean)
function alert48(old,items){
 if(firstLoad50)return
 const before=new Map<string,Record<string,unknown>>(old.map(r=>[r.id,r]))
 const now=new Map(items.map(r=>[r.id,r.status]))
 RideAlerts.prune(e=>now.get(e.id)===(e.kind==='request'?'pending':'awaiting_payment'))
 for(const r of items){
 const was=before.get(r.id)
 const ref=r.id.slice(0,8).toUpperCase()
 if(!was&&r.status==='pending'){
  RideAlerts.post({kind:'request',id:r.id,ref})
  continue
 }
 if(was?.status==='pending'&&r.status==='awaiting_payment'){
  RideAlerts.post({kind:'approved',id:r.id,ref,cents:r.cents})
  continue
 }
 const added=was?marks48(r).filter(x=>!marks48(was).includes(x)):['Nueva reserva']
 if(added.length||was?.changeAt!==r.changeAt)toast(r.id.slice(0,8)+' · '+(added.join(' · ')||driverLabel50('Cambio solicitado|Change requested|Modification demandée|Alteração solicitada|Änderung angefragt')))
 }
}
function actions48(p,r){
 if(demo&&r.demo){
 const a=el(p,'a',['Ver como cliente','View as rider','Vue client','Ver como cliente','Fahrgastansicht'][Math.max(0,RideSuite.langs.indexOf(locale48()))]+' →','green')
 a.classList.add('client50');a.href=RidePreview.path(r)
 }
 const marks=marks48(r)
 if(marks.length)el(p,'small',marks.join('  ·  '),'green')
 if(r.changeRequest)el(p,'p',driverLabel50('Cambio solicitado · |Change requested · |Modification demandée · |Alteração solicitada · |Änderung angefragt · ')+r.changeRequest,'amber')
 if(demo&&r.id==='DR-00004'&&r.status==='awaiting_payment'){
 const a=el(p,'a','Abrir pago de ejemplo ↗','green');a.href=(location.pathname?.endsWith('driver-demo.html')?'docs/':'./')+'payment.html?preview=4';a.target='_blank';a.rel='noopener'
 }
 if(r.newDestination0||r.newDestination1){
 el(p,'p','Destino actualizado · '+(r.newDestination1||r.newDestination0)+' · '+(r.changedMinutes1||r.changedMinutes0)+' min · Tarifa ajustada '+usd(r.cents-(r.routeCredit||0))+(r.routeCredit?' · Crédito '+usd(r.routeCredit)+' · '+(r.creditState||'al cierre'):''))
 }
 if(!active(r)||!['riding','return_riding'].includes(r.stage)||!['paid','held'].includes(r.payment))return
 const group=el(p,'div',null,'actions48')
 if(!r[returning(r)?'changedMinutes1':'changedMinutes0'])btn(group,'Modificar destino',()=>edit48(r))
 btn(group,'Cancelar viaje en curso',()=>edit48(r,true),'warn')
}
function edit48(r,stop=false){
 const dlg=$('edit48');dlg.replaceChildren()
 const bar=el(dlg,'div',null,'head48')
 el(bar,'strong',stop?'Interrumpir viaje':'Modificar destino')
 btn(bar,'×',()=>dlg.close()).ariaLabel='Cerrar'
 dlg.showModal()
 if(stop){
 const info=r.interruption||{maximum:r.cents,refund:r.cents,minimum:0,elapsed:0,mins:r.d.minutes}
 el(dlg,'p',info.elapsed+' de '+info.mins+' min estimados · Se cancela el resto del viaje. Se conservan las esperas registradas. Se devuelven las propinas anticipadas.')
 el(dlg,'small',(r.holdMax?'Reducir captura':'Devolver')+' · '+usd(info.minimum)+' – '+usd(info.maximum))
 const value=el(dlg,'input');value.type='number';value.step='.01';value.min=String(info.minimum/100);value.max=String(info.maximum/100);value.required=true;value.value=(info.refund/100).toFixed(2);value.ariaLabel='Reembolso USD'
 btn(dlg,'Aplicar el máximo',()=>value.value=(info.maximum/100).toFixed(2),'item48')
 btn(dlg,'Revisar y cancelar',()=>{
 if(!value.reportValidity())return
 const refund=Math.round(Number(value.value)*100)
 if(confirm('¿Detener el servicio y descontar '+usd(refund)+' del pago? La operación se enviará a Stripe.')){dlg.close();act('interrupt',r,{stage:r.stage,refund,cents:r.cents,confirmed:true})}
 },'action48');return
 }
 el(dlg,'small','Busca una dirección o pega las coordenadas de Google Maps. Solo un cambio por tramo. Los trayectos más caros conservan el precio acordado.')
 const address=el(dlg,'input');address.placeholder='Nuevo destino';address.maxLength=250
 const find=btn(dlg,'Buscar',search,'item48')
 const matches=el(dlg,'div')
 const raw=el(dlg,'input');raw.placeholder='Latitud, longitud · o enlace de Maps'
 const status=el(dlg,'p'),out=el(dlg,'div')
 function clear(){status.textContent='';out.replaceChildren()}
 address.oninput=()=>{clear();raw.value='';matches.replaceChildren()};raw.oninput=clear
 async function search(){
 if(address.value.trim().length<3)return
 clear();matches.replaceChildren();find.disabled=true
 try{
 const query=address.value
 const results=demo?[{name:'Hobby Airport',area:'Houston, TX',xy:[-95.2789,29.654]},{name:'IAH',area:'Houston, TX',xy:[-95.3414,29.987]}]:(await api('driverSearch',{query})).items
 if(query!==address.value)return
 if(!results.length)throw Error()
 results.slice(0,5).forEach(m=>btn(matches,[m.name,m.area].filter(Boolean).join(', '),()=>{address.value=[m.name,m.area].filter(Boolean).join(', ');raw.value=RideMaps.coord(m.xy);matches.replaceChildren();clear()},'item48'))
 }catch{status.textContent='Sin coincidencias verificadas. Puedes usar coordenadas.'}finally{find.disabled=false}
 }
 const preview=btn(dlg,'Recalcular trayecto',async()=>{
 clear();const xy=RideMaps.point(raw.value)
 if(!xy||!address.value.trim()){status.textContent='Confirma el destino y su punto en el mapa.';return}
 const v={stage:r.stage,xy,address:address.value.trim(),cents:r.cents}
 preview.disabled=true
 try{
 const q=demo?{total:r.cents-500,credit:500,minutes:22,miles:12.5,amount:r.cents,proposed:r.cents-500,source:'Demo'}:await api('redirect',{id:r.id,...v})
 if(!dlg.open||v.address!==address.value.trim()||RideMaps.coord(xy)!==RideMaps.coord(RideMaps.point(raw.value)))return
 status.textContent=q.source+' · '+q.miles+' mi · '+q.minutes+' min · Total '+usd(q.total)+(q.credit?' · Devolución al finalizar '+usd(q.credit):' · Sin cobro adicional')+(q.proposed>q.amount?' · Diferencia que asumes '+usd(q.proposed-q.amount):'')
 btn(out,'Confirmar destino',()=>{if(confirm('¿El pasajero aceptó este destino y el total de '+usd(q.total)+'?')){dlg.close();act('redirect',r,{...v,minutes:q.minutes,miles:q.miles,proposed:q.proposed,commit:true})}},'item48')
 }catch{status.textContent='Sin ruta verificable. Conservamos el trayecto inicial.'}finally{preview.disabled=false}
 },'action48')
}
function driverLabel50(line){
 const labels=line.split('|')
 return labels[RideSuite.langs.indexOf(locale48())]||labels[0]
}
function paymentLabel50(key){
 const label={
 held:'Autorizado|Authorized|Autorisé|Autorizado|Autorisiert',
 none:'Sin tarifa|No offer|Sans tarif|Sem tarifa|Kein Preis',
 open:'Pago abierto|Checkout open|Paiement ouvert|Pagamento aberto|Zahlung offen',
 due:'Por cobrar|Unpaid|À payer|A receber|Ausstehend',
 paid:'Pagado|Paid|Payé|Pago|Bezahlt',
 creating:'Preparando pago|Preparing checkout|Préparation du paiement|Preparando pagamento|Zahlung in Vorbereitung',
 review:'Revisar|Review|Vérifier|Verificar|Prüfen',
 refunded:'Reembolsado|Refunded|Remboursé|Reembolsado|Erstattet',
 released:'Liberado|Released|Libéré|Liberado|Freigegeben',
 partial:'Reembolso parcial|Partial refund|Remboursement partiel|Reembolso parcial|Teilerstattung',
 disputed:'En revisión|In dispute|Litige|Em análise|Strittig'}[key]
 return label?driverLabel50(label):''
}
