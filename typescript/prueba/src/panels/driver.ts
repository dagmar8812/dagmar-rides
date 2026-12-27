
'use strict'
/*PRICING*/
/*AUTH*/
const demo=false
const $=(id:string)=>document.getElementById(id) as Control
DagmarDevice.theme('theme',$('driverTheme'))
const el=(p:HTMLElement,tag:string,text?:string|number,cls?:string)=>{const e=document.createElement(tag) as Control;if(text!=null)e.textContent=String(text);if(cls)e.className=cls;p.append(e);return e}
const btn=(p:HTMLElement,text:string,fn:()=>unknown,cls?:string)=>{const b=el(p,'button',text,cls);b.type='button';b.onclick=fn;return b}
const link=(p:HTMLElement,text:string,url:string,cls?:string)=>{const a=el(p,'a',text,cls);a.href=demo?'#':url;a.rel='noreferrer noopener';if(url.startsWith('https:')&&!demo)a.target='_blank';if(demo)a.onclick=e=>{e.preventDefault();toast('Enlace desactivado en la demo')};return a}
const usd=c=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:c%100?2:0}).format(c/100)
function central(ms=Date.now()){return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago',dateStyle:'short',timeStyle:'short'}).format(ms).replace(' ','T')}
const day=s=>s.slice(0,10)===central().slice(0,10)?'Hoy':new Date(s.slice(0,10)+'T12:00:00Z').toLocaleDateString('es-US',{day:'numeric',month:'short',timeZone:'America/Chicago'})
const when=s=>day(s)+' · '+s.slice(11,16)
const stages={waiting:'Confirmado',enroute:'En camino',arrived:'En la recogida',riding:'En viaje',return_wait:'Regreso pendiente',return_enroute:'En camino · vuelta',return_arrived:'En la recogida · vuelta',return_riding:'En viaje · vuelta',done:'Finalizado'}
const actions={waiting:'Salir a recoger',enroute:'Llegué al punto',arrived:'Iniciar viaje',riding:'Finalizar viaje',return_wait:'Salir para el regreso',return_enroute:'Llegué al punto',return_arrived:'Iniciar regreso',return_riding:'Finalizar regreso'}
const payments={held:'Autorizado',review:'Revisar',released:'Liberado',none:'Sin tarifa',due:'Por cobrar',creating:'Preparando pago',open:'Pago abierto',paid:'Pagado',partial:'Reembolso parcial',refunded:'Reembolsado',disputed:'En revisión'}
const state=r=>r.status==='awaiting_payment'?driverLabel50('Pendiente de pago|Payment pending|En attente de paiement|Pagamento pendente|Zahlung ausstehend'):r.payment==='review'?'Revisar cobro':r.status==='pending'?driverLabel50('Solicitud|Request|Demande|Pedido|Anfrage'):r.status==='cancelled'?'Cancelado':r.stage==='waiting'?driverLabel50('Confirmado|Confirmed|Confirmé|Confirmado|Bestätigt'):stages[r.stage||'waiting']
const navItems=['Viajes','Agenda','Cobros','Eventos','Balance']
const paths=['M3 17h18v-6l-3-6H6l-3 6zM3 11h18M5 17v3m14-3v3M6 14h2m8 0h2','M3 5h18v16H3zM3 10h18M7 3v4m10-4v4M8 15h1m5 0h1','M2 5h20v14H2zM2 10h20M6 15h4','M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4ZM14 6v2m0 3v2m0 3v2']
paths.push('M3 20h18M5 16V9h3v7zm6 0V4h3v12zm6 0v-5h3v5z')
const deskPaths50=['driver','schedule','collections','localevents','earnings']
const deskPage50=()=>typeof globalThis.matchMedia==='function'?Math.max(0,deskPaths50.indexOf(location.pathname.split('/').pop().replace('.html',''))):0
let firstLoad50=true
let loggedIn=false,rows=[],view=deskPage50(),filter=0,selected,settings:{stripe?:boolean}={},events=[],busy=false,last=Date.now(),flash,loading=false,revision=0
Object.assign(globalThis,{tripStatus62:(id:string)=>rows.find(r=>r.id===id)?.status})
function toast(text){$('notice').onclick=$('notice').onkeydown=null;$('notice').textContent=text;clearTimeout(flash);flash=setTimeout(()=>$('notice').textContent='',4600)}
async function out(){
 RideSuite.clearPhotos65();loggedIn=false;revision++;RideRoom.stop();rows=[]
 $('app').hidden=true;$('app').replaceChildren()
 document.querySelectorAll('dialog[open]').forEach(d=>(d as HTMLDialogElement).close())
 try{await DriverAuth.logout()}finally{location.reload()}
}
$('logout').onclick=()=>void out()
if(!demo){
 DriverAuth.init(()=>{loggedIn=true;last=Date.now();$('security51').hidden=false;load()},()=>void out())
}
async function api(action:string,data:Record<string,unknown>={}){
 if(demo)return simulate(action,data)
 const r=await fetch('/manage',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:action==='near'&&!!data.stop,body:JSON.stringify({action,...data}),signal:AbortSignal.timeout(32000)})
 if(r.status===401){loggedIn=false;if(!$('app').hidden)out();throw Error('Vuelve a iniciar sesión.')}
 const j=await r.json()
 if(!r.ok)throw Error(({schedule:'Cambió la disponibilidad. Revisa los horarios antes de aceptar.',reprice:'Recalcula con los datos del viaje antes de aceptar.',review:'Revisa el cobro y cualquier devolución en Stripe antes de cancelar.',stripe_error:'Comprueba la sesión en Stripe y vuelve a actualizar.',stripe_off:'Configura Stripe en el servidor.'})[j.error]||'No se pudo guardar. Actualiza para revisar el estado.')
 return j
}
async function load(quiet=false){
 if(loading||busy||(!demo&&!loggedIn))return
 loading=true
 const v=revision
 try{
 if(!quiet)settings=await api('settings')
 const data=[]
 for(let offset=0;;offset+=60){const chunk=await api('list',{offset});data.push(...chunk);if(chunk.length<60)break}
 if(v!==revision)return
 alert48(rows,data)
 rows=Array.from(new Map(data.map(a=>[a.id,{...a,received:Date.now(),d:JSON.parse(a.body)}])).values())
 $('app').hidden=false;$('login').hidden=true;$('logout').hidden=demo
 $('sync').textContent=demo?driverLabel50('Reservas de ejemplo · sin cobros ni envíos|Demo rides · No charges or messages|Exemples · Aucun débit ni envoi|Exemplos · Sem cobranças nem envios|Beispiele · Keine Zahlung oder Nachricht'):'Actualizado a las '+central().slice(11)+' CT · cada 5 s'
 draw(quiet)
 if(firstLoad50&&typeof globalThis.matchMedia==='function'){
 firstLoad50=false
 const ref=new URLSearchParams(location.search).get('ref')
 const linked=rows.find(r=>r.id===ref)
 if(linked){resetFilters();openRide46(linked)}
 if(view===3)feed(false)
 }
 }catch(e){if(quiet)$('sync').textContent='Sin conexión · datos anteriores';else toast(e.message)}
 finally{loading=false}
}
const returning=r=>r.stage?.startsWith('return_')
const start=r=>returning(r)?r.d.back:r.d.pickup
const active=r=>r.status==='confirmed'&&r.stage!=='done'
let previous46=null,tab46=0,open46=false
function openRide46(r){
 previous46={top:globalThis.scrollY||0,list:$('list').scrollTop||0,id:r.id}
 if(globalThis.history?.pushState)history.pushState({dagmar46:true},'')
 selected=r.id;open46=true;tab46=0
 document.body.classList.add('focus');renderList()
 scrollTo(0,0);$('close').focus({preventScroll:true})
}
function leaveRide46(){
 if($('waiting47').open)$('waiting47').close()
 if(!open46)return
 open46=false
 const prev=previous46
 selected=null;RideRoom.stop();currentCard=null;clearInterval(waitTimer)
 DagmarCompact.close()
 document.body.classList.remove('focus')
 $('content').replaceChildren();$('detail').hidden=true
 renderList()
 if(prev){
 $('list').scrollTop=prev.list
 const b=(Array.from($('list').querySelectorAll('.row')) as HTMLElement[]).find(x=>x.dataset.ride===prev.id)
 ;(b||$('search')).focus({preventScroll:true})
 scrollTo(0,prev.top)
 }
}
function goBack46(){
 if(!open46)return
 if(globalThis.history?.state?.dagmar46)history.back()
 else leaveRide46()
}
addEventListener('popstate',e=>{
 if(!e.state?.dagmar46){leaveRide46();if(view!==deskPage50())show(deskPage50(),false);return}
 const r=rows.find(x=>x.id===previous46?.id)
 if(!open46&&view<=2&&r){
 selected=r.id;open46=true;document.body.classList.add('focus');renderList();scrollTo(0,0);$('close').focus({preventScroll:true})
 }
})
addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!e.defaultPrevented&&open46&&!document.querySelector('dialog[open]'))goBack46()
})
function show(i,push=true){
 if(push&&view!==i&&typeof globalThis.matchMedia==='function'&&location.protocol!=='file:')history.pushState(null,'',deskPaths50[i]+'.html')
 if(open46)leaveRide46()
 if(view!==i)RideRoom.stop()
 view=i;filter=0;selected=null;clearInterval(waitTimer);document.body.classList.remove('focus');draw();scrollTo(0,0)
 if(view===3)feed(false)
}
function chatButton60(parent:HTMLElement,r,compact=false){
 const control=btn(parent,'',()=>window.dispatchEvent(new CustomEvent('trip-chat60',{detail:{id:r.id,label:r.d.name}})),compact?'tripChat60 compact60':'tripChat60')
 control.setAttribute('aria-label','Chat · '+r.d.name+' · '+r.id.slice(0,8))
 control.dataset.chat=r.id;control.dataset.status=r.status
 control.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17a9 9 0 1 1 5 3l-6 1Z"/><path d="M8 10h8M8 14h5"/></svg>'+(compact?'':'Chat')
 return control
}
function motion60(){
 const app=$('app')
 if(app.dataset.desk===String(view))return
 app.dataset.desk=String(view)
 let scene=$('motion60')
 if(!scene){scene=el(app,'div',null,'motion60');scene.id='motion60';scene.setAttribute('aria-hidden','true');app.querySelector('.intro').prepend(scene)}
 const art=[
 '<path d="M8 32Q44 5 95 25T196 20T299 17" stroke-dasharray="4 5"/><circle cx="8" cy="32" r="4"/><circle cx="299" cy="17" r="5"/><g class="dash60"><circle cx="41" cy="20" r="11" fill="#43e8c5" stroke="none"/><path d="M36 16l12 4-12 5 3-5Z" fill="#082838" stroke="none"/></g>',
 '<path d="M14 25H306" stroke-opacity=".35"/>'+Array.from({length:12},(_,i)=>'<path d="M'+(20+i*25)+' 20v10"/>').join('')+'<g class="time60"><circle cx="119" cy="25" r="18" fill="#133f53" stroke="#8afae4"/><path d="M119 15v10l8 4" stroke="#fff"/></g>',
 '<g transform="translate(110 3)"><rect width="62" height="41" rx="8" fill="#15646d"/><path d="M0 11H62M9 29h10m6 0h8"/><g class="coin60"><circle cx="81" cy="21" r="16" fill="#ffd487" stroke="none"/><path d="M86 15h-7a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6h-7m5-15v18" stroke="#77451c"/></g></g>',
 Array.from({length:31},(_,i)=>'<path class="audio60" style="animation-delay:-'+(i*7%19)/10+'s" d="M'+(14+i*9.4)+' 38v-'+(7+(i*17%29))+'" stroke="'+(i%4?'#56f5d4':'#e0c7ff')+'" stroke-width="4"/>').join(''),
 '<path stroke-opacity=".22" d="M16 12H300M16 25H300M16 38H300"/><path class="profit60" d="M17 37L66 26L94 34L145 14L180 23L217 12L247 22L299 6" stroke-width="3"/><circle cx="299" cy="6" r="4" fill="#88fbe1"/>'
 ]
 scene.innerHTML='<svg viewBox="0 0 320 48" fill="none" stroke="#68f3d9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+art[view]+'</svg>'
}
function draw(quiet=false){
 if(typeof globalThis.matchMedia==='function')document.title=['Driver','Schedule','Collections','Local Events','Earnings'][view]+' · Dagmar Driver'+(demo?' · Demo':'')
 if(!$('searchGuide45').dataset.ready){DagmarCompact.refresh('es');$('searchGuide45').dataset.ready='1'}
 if(typeof globalThis.matchMedia==='function'){
 tools54();motion60()
 if($('tools54'))$('tools54').firstElementChild.toggleAttribute('hidden',view===3)
 today48()
 ;['clients44','costs','reload'].forEach((k,i)=>$(k).textContent=(i===2?'↻ ':'')+desk48('top',i))
 }
 $('date').textContent=new Intl.DateTimeFormat(locale48(),{timeZone:'America/Chicago',weekday:'long',day:'numeric',month:'long'}).format(new Date())+' · Houston'
 $('title').textContent=desk48('title',view)
 $('stats').replaceChildren();$('nav').replaceChildren();$('integrations').replaceChildren()
 const pending=rows.filter(r=>r.status==='pending').length
 const today=rows.flatMap(Ledger.legs).filter(x=>x.active&&x.date===central().slice(0,10)).length
 const paid=Ledger.totals(rows.flatMap(Ledger.legs)).collected
 for(const [i,label,value] of [[0,'Solicitudes',pending],[1,'Para hoy',today],[4,'Cobrado total',usd(paid)]] as [number,string,number|string][]){
 const b=btn($('stats'),'',()=>{resetFilters();show(i);filter=i===4?0:1;renderList()});el(b,'small',desk48('stats',[0,1,4].indexOf(i)));el(b,'b',value)}
 navItems.forEach((n,i)=>{const b=btn($('nav'),'',()=>show(i),i===view?'active':'');b.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'+desk48('nav',i)})
 for(const [k,label] of Object.entries({stripe:'Stripe',calendar:'Calendar',push:'iPhone',ticketmaster:'Ticketmaster',traffic:'TomTom'}))el($('integrations'),'span',label+' · '+(demo?'demo':settings[k]?'configurado':'sin activar'),'badge '+(settings[k]?'good':''))
 $('events').hidden=view!==3;$('filters43').hidden=view===3;$('balance43').hidden=view!==4;$('rides').hidden=$('stats').hidden=view>=3
 if(view!==3)renderList(quiet)
}
function renderList(quiet=false){
 if(typeof matchMedia==='function'&&$('tools54'))$('tools54').firstElementChild.classList.toggle('filtered54',['dateFrom','dateTo','phase','type43','cash43','search'].some(id=>!!$(id).value)||$('sort43').value!=='auto')
 if(view===4){byFilters();return}
 const tab=[['Todos','Solicitudes','Confirmados','Historial','Por pagar'],['Próximos','Hoy','Finalizados'],['Todos','Pagados','Por cobrar','Revisar']][view]
 if(!tab)return
 $('tabs').replaceChildren()
 tab.forEach((x,i)=>{
 if(view===0)x=desk48('tab',i)
 const item=btn($('tabs'),x,()=>{selected=null;filter=i;renderList()},filter===i?'active':'')
 item.setAttribute('aria-pressed',String(filter===i))
 if(view===0&&[1,2].includes(i)){
 item.title=x;item.setAttribute('aria-label',x)
 item.textContent=''
 el(item,'span',x,'full45');el(item,'span',locale48()==='es'?(i===1?'Nuevas':'Activos'):x,'short45')
 }
 })
 const subset=byFilters()
 if(open46&&!rows.some(x=>x.id===selected)){goBack46();return}
 $('list').replaceChildren()
 if(!subset.length&&!open46){clearInterval(waitTimer);el($('list'),'div',driverLabel50('No hay viajes en esta vista.|No rides here.|Aucun trajet ici.|Nenhuma viagem aqui.|Keine Fahrten in dieser Ansicht.'),'empty');document.body.classList.remove('focus')}
 for(const r of subset){
 const wrap=typeof globalThis.matchMedia==='function'?el($('list'),'div',null,'wrap60'):$('list')
 const b=btn(wrap,'',()=>openRide46(r),'row')
 if(wrap!==$('list'))chatButton60(wrap,r,true)
 b.dataset.ride=r.id
 const slice=reportItems.find(x=>x.r.id===r.id)
 const time=el(b,'div',slice.time,'when');el(time,'small',day(slice.date+'T'+slice.time))
 if(slice.i)el(time,'small','Vuelta')
 const who=el(b,'div',null,'who');const name65=el(who,'b',r.d.name);if(typeof matchMedia==='function'){name65.classList.add('name65');name65.prepend(RideSuite.tripFace65(r,demo))}el(who,'small',slice.route.join(' → '))
 el(who,'span',state(r),'badge '+(active(r)?'good':r.status==='pending'?'amber':''))
 if(r.changeRequest)el(who,'small',driverLabel50('Cambio solicitado|Change requested|Modification|Alteração|Änderung'))
 if(r.tipCents)el(who,'small','Propina '+usd(r.tipCents))
 if(r.waitCents)el(who,'small','Espera '+usd(r.waitCents))
 const amt=el(b,'div',r.cents?usd(r.cents):r.d.miles+' mi','fare')
 el(amt,'small',paymentLabel50(r.payment)||'Sin tarifa',r.payment==='paid'?'green':'')
 }
 if(typeof globalThis.matchMedia==='function')window.dispatchEvent(new Event('chat-list60'))
 const r=open46&&rows.find(r=>r.id===selected)
 $('detail').hidden=!r
 if(r&&(!quiet||$('content').dataset.id!==r.id||$('content').dataset.status!==[r.status,r.stage,r.payment,r.waitPayment,r.tipPayment,r.cents,r.tipCents,r.waitCents,r.additional,r.giftCount,r.cancellation?.refund,r.viewedAt,r.acceptedAt,r.changeAt,r.newDestination0,r.newDestination1,r.creditState].join('/')))detail(r)
}
async function act(action:string,r,extra:Record<string,unknown>={}){
 if(busy||loading)return toast('Espera a que termine la actualización.')
 busy=true;revision++
 try{const result=await api(action,{id:r.id,...extra})
 if(action==='approve'){
 // Only a successful response from the authenticated endpoint may acknowledge approval.
 RideAlerts.post({kind:'approved',id:r.id,ref:r.id.slice(0,8).toUpperCase(),cents:result.cents??extra.cents})
 }else toast(result.sync==='error'?'Guardado. Revisa Calendar.':demo?driverLabel50('Cambio simulado|Simulated change|Modification simulée|Alteração simulada|Simulierte Änderung'):driverLabel50('Estado actualizado|Status updated|Statut mis à jour|Status atualizado|Status aktualisiert'))
 }catch(e){toast(e.message)}
 finally{busy=false;await load()}
}
const money42=value=>'$'+(value/100).toFixed(2)
const areas={morning:'Zona de mañana · 77082',downtown:'Zona de día · Downtown',previous:'Fin del viaje anterior',gps:'Ubicación reciente',manual:'Trayecto manual',allowance:'Reserva de millas sin GPS',standby:'Espera en el destino'}
const sources={live:'TomTom · actual',historical:'TomTom · histórico',tomtom:'TomTom · previsto',model:'Modelo horario',geometry:'Aproximación geográfica',osrm:'OSRM + horario',allowance:'Sin ruta',same:'En el punto',manual:'Manual',standby:'En el destino'}
const warnings={geometry:'Millas de aproximación estimadas en línea recta con factor vial',route:'Trayecto basado en los datos de la solicitud',pin:'Faltan puntos GPS. Revisa dirección y terminal',short:'Puede faltar tiempo para llegar',previous:'Poco margen desde el viaje anterior',overlap:'Posible cruce de horarios',forecast:'Sin pronóstico verificado',base:'Recogida sin coordenadas',target:'Costo superior al objetivo UberXL',toll:'Ruta con peaje sin importe',severe:'Tiempo adverso · revisar antes de aceptar'}
const costFields=[
 ['Tu Grand Highlander',{gas:'Gasolina · $/galón',mpg:'Rendimiento · MPG',maintenance:'Mantenimiento · $/mi',tires:'Neumáticos · $/mi',depreciation:'Depreciación · $/mi',insurance:'Seguro · $/mes',fixed:'Otros gastos fijos · $/mes',monthlyMiles:'Millas totales al mes'}],
 ['Tiempo y desplazamientos',{change:'Cambio a Downtown · hora CT',minimumHourly:'Mínimo neto · $/hora',hourly:'Objetivo neto · $/hora',startup:'Gasto inicial · $',prep:'Preparación · min',boarding:'Embarque · min',stop:'Por parada · min',airport:'Extra aeropuerto · min',port:'Extra puerto · min',standby:'Espera entre viajes hasta · min',emptyAfter:'Retorno sin cliente · %',fallbackMiles:'Sin GPS · mi de recogida',fallbackMins:'Sin GPS · min de recogida'}],
 ['Precio y procesamiento',{minimum:'Mínimo por tramo · $',base:'Salida comercial · $',mileRate:'Tarifa por milla · $',minuteRate:'Tarifa por minuto · $',discount:'Descuento XL deseado · %',cardPct:'Stripe · %',cardFixed:'Stripe por cobro · $'}]]
function field(parent,title,value,min,max,step='any'){
 const input=el(el(parent,'label',title),'input')
 input.type='number';input.inputMode='decimal';input.min=min;input.max=max;input.step=step;input.value=value;input.required=true
 return input
}
function settingLine(p,k,v){
 const a=el(p,'div',null,'bar split');el(a,'span',k);el(a,'b',v)
}
let profile
async function openCosts(){
 try{
 const saved=await api('profile')
 profile=saved.profile
 const p=$('costBody');p.replaceChildren()
 const form=el(p,'form'),fields={}
 const readBack=()=>{
 const updated={...profile,mode:'itemized',useGPS:opt.checked}
 for(const k in fields)updated[k]=Number(fields[k].value)
 return RideModel.config(updated)
 }
 const bill=el(form,'div',null,'quoteStrip')
 const guide=DagmarCompact.fold(form,'Cómo ajustar los costos')
 el(guide,'p','La mañana empieza en la zona 77082. A partir de la hora de cambio se usa Downtown. Introduce 10.5 para las 10:30. El GPS reciente o una reserva previa pueden sustituir estas zonas.')
 for(const [name,keys] of costFields){
 const group=DagmarCompact.fold(form,name)
 const grid=el(group,'div',null,'inputs42')
 for(const [k,title] of Object.entries(keys)){
 const [min,max]=RideModel.bounds[k]
 fields[k]=field(grid,title,profile[k],min,max)
 }}
 el(guide,'small','El precio de gasolina, las millas y los gastos iniciales son referencias. Introduce tus valores reales. Incluye solo gastos adicionales en otros gastos fijos. No sumes la depreciación ni el seguro dos veces.')
 const txt=el(form,'label',null,'check42'),opt=el(txt,'input')
 opt.type='checkbox';opt.checked=profile.useGPS
 el(txt,'span','Permitir una ubicación puntual durante 15 minutos para recogidas próximas. Se envía al servidor de reservas y al proveedor de rutas.')
 const sandbox=el(form,'details',null,'practice')
 const title=el(sandbox,'summary','Simular el costo de un viaje')
 sandbox.className='practice fold45';sandbox.open=false;form.insertBefore(sandbox,bill.nextSibling)
 el(sandbox,'small','Los valores de ejemplo son ficticios. Escribe los precios de ambas apps para el mismo viaje y horario. Incluye el tráfico en los minutos.')
 const grid=el(sandbox,'div',null,'inputs42')
 const when=el(el(grid,'label','Recogida · hora de Houston'),'input')
 when.type='datetime-local';when.value=central(Date.now()+2*86400000).slice(0,10)+'T13:00'
 const miles=field(grid,'Con pasajero · mi',20,.5,500)
 const ride=field(grid,'Con pasajero · min',30,1,1440)
 const empty=field(grid,'Sin pasajero · mi',3,0,500)
 const roadTime=field(grid,'Sin pasajero · min',9,0,1440)
 const toll=field(grid,'Peajes y acceso · $',0,0,1000)
 const uber=field(grid,'UberXL · $ opcional',demo?48:'',0,99999)
 const lyft=field(grid,'Lyft XL · $ opcional',demo?44:'',0,99999)
 uber.required=lyft.required=false
 const samples=el(sandbox,'div',null,'flex')
 btn(samples,'Ejemplo XL · $48 y $44',()=>{uber.value='48';lyft.value='44';update()})
 btn(samples,'Limpiar precios XL',()=>{uber.value=lyft.value='';update()})
 const compare=el(sandbox,'div',null,'quoteStrip')
 function simulateTrip(){
 const profile=readBack(),pickup=when.value
 if(!RideModel.instant(pickup)){compare.textContent='Revisa la fecha y hora.';return}
 const sample=RideModel.fare({pickup,market:{uber:Math.round(+uber.value*100),lyft:Math.round(+lyft.value*100)},route:['A','B'],miles:+miles.value,minutes:+ride.value},[{
 travel:{miles:+miles.value,minutes:+ride.value},approach:{miles:+empty.value,minutes:+roadTime.value},fees:{tolls:+toll.value,parking:0,access:0}
 }],profile)
 const morning=Number(pickup.slice(11,13))+Number(pickup.slice(14))/60<profile.change
 compare.replaceChildren()
 settingLine(compare,'Zona habitual',morning?'77082':'Downtown')
 showBalance(compare,sample)
 const amount=sample.viable?sample.cents:sample.ceiling
 const fee=Math.round(amount*sample.pct/100+100*sample.fixed)
 settingLine(compare,sample.viable?'Neto del viaje antes de impuestos':'Neto al tope competitivo',money42(amount-fee-sample.operating))
 settingLine(compare,'Comisión estimada',money42(fee))
 settingLine(compare,'Tiempo de operación',sample.minutes+' min')
 settingLine(compare,'Costo del vehículo',money42(sample.legs[0].vehicle))
 settingLine(compare,'Gasto inicial',money42(sample.legs[0].startup))
 }
 for(const [text,h,mi,mins] of [['Cerca · 3 mi · 9 min','13:00',3,9],['Lejos · 18 mi · 40 min','08:00',18,40]] as [string,string,number,number][]){
 btn(samples,text,()=>{when.value=(when.value||central()).slice(0,10)+'T'+h;empty.value=String(mi);roadTime.value=String(mins);update()})
 }
 const update=()=>{try{simulateTrip();const p=readBack(),u=RideModel.costs(p);bill.textContent='Costo del vehículo · $'+u.unit.toFixed(3)+'/mi · Gasolina $'+u.fuel.toFixed(3)+'/mi · Fijos $'+u.fixed.toFixed(3)+'/mi · Stripe '+p.cardPct+'% + $'+p.cardFixed.toFixed(2)+' por cobro'}catch{bill.textContent='Revisa los valores introducidos.'}}
 form.oninput=update;update()
 el(form,'p','Los cambios se aplican a las cotizaciones nuevas y al recalcular las pendientes. Las tarifas aceptadas permanecen fijas.')
 const save=el(form,'button','Guardar configuración','primary');save.type='submit'
 form.onsubmit=async e=>{
 e.preventDefault()
 try{
 const updated=readBack();await api('saveProfile',{profile:updated});profile=updated
 $('costDialog').close();toast('Guardado. Recalcula las solicitudes pendientes para aplicar los cambios.');await load()
 }catch{toast('Revisa los valores o la conexión.')}
 }
 const gps=el(p,'div',null,'flex')
 if(saved.until)el(p,'small','Ubicación disponible hasta '+central(saved.until).slice(11)+' CT')
 btn(gps,'Actualizar GPS',()=>{
 if(demo)return toast('La ubicación real está desactivada en la demo.')
 if(!profile.useGPS)return toast('Guarda primero la opción de ubicación.')
 if(!navigator.geolocation)return toast('GPS no disponible.')
 navigator.geolocation.getCurrentPosition(async pos=>{
 try{await api('gps',{point:[pos.coords.longitude,pos.coords.latitude]});$('costDialog').close();toast('GPS actualizado durante 15 minutos.')}catch{toast('Error de conexión.')}
 },()=>toast('No se pudo leer la ubicación.'),{maximumAge:15000,timeout:12000})
 })
 btn(gps,'Borrar GPS',async()=>{try{await api('gps',{point:null});$('costDialog').close();toast('GPS borrado.')}catch{toast('No se pudo borrar el GPS.')}})
 $('costDialog').showModal()
 }catch(e){toast(e.message)}
}
$('costs').onclick=openCosts
$('dismissCosts').onclick=()=>$('costDialog').close()
function expenses48(p,q,n){
 if(!q.v||!n)return
 const stripe=RideModel.fee(q,n)
 settingLine(p,'Vehículo, salida y extras',money42(q.operating))
 settingLine(p,'Stripe estimado · '+q.pct+'% + '+money42(Math.round(q.fixed*100)),money42(stripe))
 settingLine(p,'Costo total estimado',money42(q.operating+stripe))
 settingLine(p,'Neto del viaje antes de impuestos',money42(n-q.operating-stripe))
}
function showBalance(p,q){
 const proceeds=q.viable?q.cents:q.ceiling
 const banner=el(p,'div',null,'status42')
 el(banner,'small',q.viable?(q.benchmark?'OFERTA COMPETITIVA':'TARIFA ESTIMADA'):'REVISAR RECOGIDA',q.viable?'green':'warn')
 el(banner,'strong',q.viable?money42(q.cents):'Sin oferta automática')
 expenses48(p,q,proceeds)
 const rate=RideModel.hourAt(q,proceeds)
 settingLine(p,q.viable?'Te quedan por hora':'Neto por hora al tope','$'+rate.toFixed(2))
 settingLine(p,'Mínimo para $'+q.minimumHourly+'/h',money42(q.floor))
 settingLine(p,'Meta de $'+q.hourly+'/h',money42(q.aim))
 if(q.benchmark){
 settingLine(p,q.historical?'Promedio UberXL':'Menor cotización XL',money42(q.benchmark))
 if(q.viable)settingLine(p,'Ahorro frente a referencia',money42(q.benchmark-q.cents)+' · '+((1-q.cents/q.benchmark)*100).toFixed(1)+'%')
 }
 if(!q.viable){
 settingLine(p,'Tope competitivo',money42(q.ceiling))
 settingLine(p,'Faltan para cubrir el mínimo',money42(q.gap))
 const empty=q.legs.reduce((v,l)=>v+l.approach.minutes+l.reposition.minutes,0)
 el(p,'small',q.trim<=empty?'Intenta reducir el desplazamiento vacío unos '+q.trim+' min a 25 mph o enlaza otra reserva y recalcula.':'Prueba otro horario, revisa los gastos o rechaza el viaje. Acercarte puede no ser suficiente.','warn')
 }
}
function renderPlan(p,r){
 const q=r.pricing
 if(q?.v!==42)return
 const value=r.cents||q.cents
 const summary='Costos y tarifa · '+(!r.cents&&!q.viable?'Revisar recogida':money42(value)+' · $'+RideModel.hourAt(q,value).toFixed(2)+'/h netos')
 const plan=DagmarCompact.fold(p,summary)
 if(!r.cents&&!q.viable)plan.children[0].className='warn'
 const section=el(plan,'section',null,'break42')
 const head=el(section,'div',null,'bar')
 el(head,'b','Operación · '+q.miles.toFixed(1)+' mi')
 el(head,'small',q.minutes+' min · '+central(q.at).slice(11)+' CT')
 const cost=el(section,'div',null,'quoteStrip')
 if(!r.cents)showBalance(cost,q)
 else{
 expenses48(cost,q,r.cents)
 settingLine(cost,'Precio confirmado',money42(r.cents))
 settingLine(cost,'Neto estimado por hora','$'+RideModel.hourAt(q,r.cents).toFixed(2))
 }
 el(section,'small','Después de costos y procesamiento, antes de impuestos. Verifica las referencias XL del mismo recorrido y horario.')
 for(const [index,l] of q.legs.entries()){
 const box=el(section,'details')
 el(box,'summary',(index?'Vuelta':'Ida')+' · '+money42(l.cents)+' · '+l.totalMins+' min')
 const label=(k,v)=>settingLine(box,k,v)
 const line=a=>a.miles.toFixed(1)+' mi · '+a.minutes+' min'
 label('Inicio de preparación',central(l.depart).replace('T',' ')+' CT')
 label('Origen',areas[l.origin]);label('Hasta el cliente',line(l.approach));label('Tráfico de recogida',sources[l.approach.source])
 label('Con pasajero',line(l.travel));label('Tráfico del viaje',sources[l.travel.source])
 if(l.travel.free)label('Sin congestión',l.travel.free+' min')
 if(l.travel.historic)label('Duración histórica',l.travel.historic+' min')
 if(l.travel.live)label('Duración actual',l.travel.live+' min')
 label('Preparación y embarque',(l.prep+l.load)+' min')
 label('Espera y paradas',(l.stopMinutes+l.wait)+' min')
 if(l.reposition.miles)label('Regreso vacío',line(l.reposition))
 label('Tiempo total',l.totalMins+' min')
 label('Clima',({clear:'Normal',rain:'Lluvia',unknown:'Sin datos',severe:'Adverso'})[l.weather])
 for(const [i,a] of (l.weatherData||[]).entries())if(a.summary)el(box,'small',(i?'Destino':'Recogida')+' · '+(a.source==='station'?'Estación':a.source)+' · '+RideWeather.summary(a.summary,'es'))
 if(l.event)el(box,'small','Evento · '+l.event)
 label('Ajustes sobre la ruta','+'+l.percent+'%')
 const names={night:'Noche',weekend:'Fin de semana',holiday:'Festivo',urgent:'Poca antelación',event:'Evento',weather:'Clima'}
 for(const [k,v] of Object.entries(l.factors))if(v)el(box,'small',names[k]+' +'+v+'%')
 label('Vehículo',money42(l.vehicle))
 const n={fuel:'Gasolina',maintenance:'Mantenimiento',tires:'Neumáticos',depreciation:'Depreciación',insurance:'Seguro',fixed:'Otros fijos'}
 for(const [k,v] of Object.entries(l.components||{}))label(n[k],money42(v))
 label('Tiempo de trabajo',money42(l.labor));label('Gasto inicial',money42(l.startup));label('Peajes y otros',money42(l.extras))
 label('Stripe estimado',money42(l.processing))
 if(l.ref)label('UberXL histórico',money42(l.ref[3]))
 for(const warning of [...new Set<string>(l.flags)])el(['previous','short','pin'].includes(warning)?p:section,'small',(index?'Vuelta':'Ida')+' · '+warnings[warning],'warn')
 }
}
function editRoute(p,r){
 if(r.status!=='pending')return
 const box=el(p,'details',null,'overrides')
 el(box,'summary','Peajes, gastos y desplazamiento')
 const fields=[]
 const xl=el(box,'div',null,'inputs42')
 const uber=field(xl,'UberXL total · $',r.pricing?.market?.uber/100||'',0,99999)
 const lyft=field(xl,'Lyft XL total · $',r.pricing?.market?.lyft/100||'',0,99999)
 uber.required=lyft.required=false
 el(box,'small','Anota ofertas actuales que incluyan las mismas paradas y ambos tramos. En blanco si no están disponibles.')
 for(const [i,time] of [r.d.pickup,r.d.back].filter(Boolean).entries()){
 const l=r.pricing?.legs?.[i],f=l?.fees||{}
 el(box,'b',i?'Vuelta':'Ida')
 const group=el(box,'div',null,'inputs42')
 const tolls=field(group,'Peajes · $',f.tolls||0,0,1000)
 const parking=field(group,'Estacionamiento · $',f.parking||0,0,1000)
 const access=field(group,'Otros cargos · $',f.access||0,0,1000)
 const check=el(box,'label',null,'check42'),manual=el(check,'input');manual.type='checkbox';manual.checked=l?.origin==='manual'
 el(check,'span','Introducir el desplazamiento hasta el cliente')
 const approach=el(box,'div',null,'inputs42')
 const miles=field(approach,'Millas',l?.approach?.miles||0,0,500)
 const minutes=field(approach,'Minutos',l?.approach?.minutes||0,0,1440)
 manual.onchange=()=>approach.hidden=!manual.checked;manual.onchange(new Event('change'))
 fields.push({tolls,parking,access,manual,miles,minutes})
 }
 btn(box,'Recalcular con estos datos',()=>{
 const overrides:Record<string,unknown>[]=fields.map(o=>Object.fromEntries(Object.entries<Control>(o).map(([k,x])=>[k,k==='manual'?x.checked:Number(x.value)])))
 overrides[0].market={uber:Math.round(+uber.value*100),lyft:Math.round(+lyft.value*100)}
 act('reprice',r,{overrides})
 },'primary')
}

let eventsChecked=0,lastOutlook=0,outlookRef='',outlookResult
function refreshOutlook(){
 const dest=$('rideOutlook'),r=rows.find(a=>a.id===selected)
 if(!r||!dest||view>2||r.status==='cancelled'||r.stage==='done')return
 if(demo){RideOutlook.render(dest,RideOutlook.make(r.d,r.pricing?.legs,[],[]));return}
 if(r.id===outlookRef&&Date.now()-lastOutlook<30000){RideOutlook.render(dest,outlookResult);return}
 if(outlookRef!==r.id)outlookResult=null
 lastOutlook=Date.now();outlookRef=r.id
 api('outlook',{id:r.id}).then(result=>{
 if(outlookRef!==r.id)return
 outlookResult=result.outlook
 if(selected===r.id)RideOutlook.render($('rideOutlook'),outlookResult)
 }).catch(()=>{if(selected===r.id&&$('rideOutlook')){$('rideOutlook').hidden=false;$('rideOutlook').textContent='Previsión no disponible.'}})
}
function detail(r){
 if($('waiting47').open)$('waiting47').close()
 let p=$('content');const root=p,d=r.d
 p.dataset.id=r.id;p.dataset.status=[r.status,r.stage,r.payment,r.waitPayment,r.tipPayment,r.cents,r.tipCents,r.waitCents,r.additional,r.giftCount,r.cancellation?.refund,r.viewedAt,r.acceptedAt,r.changeAt,r.newDestination0,r.newDestination1,r.creditState].join('/')
 p.replaceChildren()
 $('close').textContent='← '+driverLabel50('Volver a viajes|Back to rides|Retour aux trajets|Voltar às viagens|Zurück zu den Fahrten')
 $('ref46').textContent='Ref. '+r.id.slice(0,8)
 const bar=el(root,'div',null,'bar head46'),summary46=el(bar,'div')
 el(summary46,'span',state(r),'badge '+(active(r)?'good':'amber'))
 const person65=el(summary46,'h2',d.name)
 if(typeof matchMedia==='function'){person65.classList.add('name65');person65.prepend(RideSuite.tripFace65(r,demo))}
 if(typeof globalThis.matchMedia==='function'){chatButton60(summary46,r);window.dispatchEvent(new Event('chat-list60'))}
 const sum46=el(bar,'div',null,'fare46')
 el(sum46,'b',r.cents?usd(r.cents):d.estimate)
 el(sum46,'small',r.cents?paymentLabel50(r.payment):driverLabel50('Estimado|Estimate|Estimation|Estimativa|Schätzung'))
 el(p,'small',d.pickup.replace('T',' ')+' CT'+(d.back?' · Vuelta '+d.back.replace('T',' '):''))
 el(p,'small',d.miles+' mi · '+d.minutes+' min por trayecto'+(d.back?' · Ida y vuelta':''))
 if(r.payment==='review')el(p,'p','Pago en revisión. Comprueba el cobro antes de salir.','warn')
 actions48(p,r)
 showWait(p,r)
 if(['arrived','return_arrived'].includes(r.stage)&&active(r)&&r.payment!=='review')btn(p,actions[r.stage],()=>{if(confirm('¿Iniciar el viaje y detener la espera?'))act('advance',r,{stage:r.stage})},'primary')
 if(active(r)){
 const a=actions[r.stage||'waiting']
 if(r.stage&&a&&r.payment!=='review'&&!['arrived','return_arrived'].includes(r.stage))btn(p,r.stage==='riding'&&d.back?'Terminar ida':a,()=>{if(confirm('¿Actualizar el viaje? '+a))act('advance',r,{stage:r.stage})},'primary')
 }
 const outlook=el(p,'div',null,'outlook');outlook.id='rideOutlook';outlook.hidden=true;refreshOutlook()
 const timeline=el(root,'div',null,'schedule46')
 const tabs=el(root,'div',null,'tabs46')
 tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Secciones de la reserva')
 const panels=['Viaje','Cobro','Cliente'].map((name,i)=>{
 name=desk48('inner',i)
 const panel=el(root,'section',null,'pane46')
 panel.id='section46-'+i;panel.setAttribute('aria-label',name)
 const control=btn(tabs,name,()=>{tab46=i;select46();tabs.scrollIntoView?.({block:'nearest'})})
 control.setAttribute('aria-controls',panel.id)
 return panel
 })
 function select46(){
 panels.forEach((x,i)=>{x.hidden=i!==tab46;tabs.children[i].setAttribute('aria-pressed',String(i===tab46))})
 }
 select46()
 p=panels[0]
 const guest=el(p,'div',null,'guest43')
 const stops=Math.max(0,d.route.length-2)
 el(guest,'b',(d.passengers??'—')+(+d.passengers===1?' pasajero':' pasajeros')+' · '+(d.bags??'—')+(+d.bags===1?' maleta':' maletas')+(stops?' · '+stops+(stops===1?' parada':' paradas'):''))
 if(d.flight)el(guest,'p','Vuelo / crucero · '+d.flight)
 if(d.notes)el(guest,'p',d.notes)
 showComfort(guest,d)

 const route=el(p,'section',null,'route journey47')
 const heading=el(route,'div',null,'tripBar47')
 el(heading,'b','Google Maps')
 const titles=el(heading,'div',null,'switch47'),path=el(route,'div',null,'pathList47')
 const controls=el(route,'div',null,'tripButtons47')
 const actionsRow=el(p,'div',null,'flex nav45')
 const phone=d.phone.replace(/[^0-9+]/g,'')
 link(actionsRow,'Llamar','tel:'+phone)
 link(actionsRow,'SMS','sms:'+phone)
 const mapFold=DagmarCompact.fold(p,driverLabel50('Ruta y tráfico|Route and traffic|Trajet et trafic|Rota e trânsito|Route und Verkehr'),r.status==='confirmed'&&r.stage!=='done')
 const gps=DagmarCompact.fold(mapFold,'Coordenadas')
 function drawDirections(reverse){
 const way=d.route.map((name,i)=>({name,xy:d.gps?.[i]}))
 if(reverse)way.reverse()
 toggles.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(reverse))))
 path.replaceChildren();controls.replaceChildren()
 gps.hidden=!way.some(x=>RideMaps.valid(x.xy))
 for(const n of Array.from(gps.children).slice(1))n.remove()
 way.forEach(({name,xy},i)=>{
 const point=el(path,'div',null,'stop')
 const label=!i?'Recogida':i===way.length-1?'Destino':'Parada '+i
 const text=el(point,'div')
 el(text,'small',label)
 el(text,'b',name)
 if(i>0&&i<way.length-1){
 const go=RideMaps.anchor(point,'Ir',RideMaps.directions([way[i]],true),'leg47')
 go?.setAttribute('aria-label','Navegar a la parada '+i+' en Google Maps')
 }
 if(RideMaps.valid(xy))el(gps,'small',name+' · '+RideMaps.coord(xy))
 })
 const riding=!!r.stage?.endsWith('riding')&&reverse===!!returning(r)
 const pickup=RideMaps.anchor(controls,'Ir a recoger',RideMaps.directions([way[0]],true),riding?'':'primary')
 pickup?.setAttribute('aria-label','Navegar hasta la recogida en Google Maps')
 const dest=RideMaps.anchor(controls,'Ir al destino',RideMaps.directions([way.at(-1)],true),riding&&way.length===2?'primary':'')
 dest?.setAttribute('aria-label','Navegar directamente al destino en Google Maps')
 const parts=RideMaps.sections(way)
 parts.forEach(({url},i)=>RideMaps.anchor(controls,parts.length>1?'Tramo '+(i+1):'Ver ruta',url,'preview47'))
 if(!parts.length)el(controls,'small','Revisa la dirección antes de salir.')
 }
 const toggles=d.back?['Ida','Regreso'].map((label,i)=>btn(titles,label,()=>changeMap(!!i))):[]
 drawDirections(!!returning(r))
 const changeMap=rideMap(mapFold,r,drawDirections)
 if(mapFold.lastElementChild)mapFold.append(gps)
 if(demo&&r.id==='DR-00003'){
 const preview=el(mapFold,'a',driverLabel50('Vista del pasajero ↗|Rider view ↗|Vue passager ↗|Visão do passageiro ↗|Fahrgastansicht ↗'),'green')
 preview.href='myreservations.html?preview=3';preview.target='_blank';preview.rel='noopener'
 }
 prepareRoom(p,r,panels[2],timeline)
 if(r.status==='pending'||r.status==='awaiting_payment'||r.waitPayment==='due'){
 const quick=btn(p,r.status==='pending'?driverLabel50('Revisar tarifa y aprobar →|Review fare and approve →|Vérifier et approuver →|Revisar e aprovar →|Preis prüfen und bestätigen →'):r.status==='awaiting_payment'?driverLabel50('Ver enlace de pago →|View payment link →|Voir le lien de paiement →|Ver link de pagamento →|Zahlungslink anzeigen →'):driverLabel50('Revisar saldo →|Check balance →|Vérifier le solde →|Ver saldo →|Saldo prüfen →'),()=>{tab46=1;select46();(tabs.children[1] as HTMLElement).focus();tabs.scrollIntoView?.({block:'nearest'})},'primary')
 quick.className='primary quick46'
 }
 p=panels[1]
 renderPlan(p,r)
 const money=el(p,'section',null,'money'),line=el(money,'div',null,'bar')
 el(line,'strong',r.cents?usd(r.cents):d.estimate)
 el(line,'span',r.cents?paymentLabel50(r.payment):driverLabel50('Estimación del cliente|Rider estimate|Estimation du client|Estimativa do cliente|Schätzung für den Fahrgast'),'badge '+(r.payment==='paid'?'good':'amber'))
 const due45=Ledger.totals(Ledger.legs(r)).due
 if(!r.cents&&r.tipCents)el(money,'small','Propina · '+usd(r.tipCents))
 const receipt=DagmarCompact.fold(money,(r.status==='pending'?'Desglose y recálculo':'Desglose')+(r.cents&&due45?' · Pendiente '+usd(due45):''))
 receipt43(receipt,r)
 if(r.status!=='cancelled'&&!r.cents){
 if(r.status==='pending')btn(receipt,'Actualizar ruta y costos',()=>act('reprice',r,{overrides:!r.pricing.v?[]:r.pricing.legs.map(l=>({...l.fees,market:r.pricing.market,manual:l.origin==='manual',minutes:l.approach.minutes,miles:l.approach.miles}))}))
 const plan=r.pricing
 if(plan){
 if(!plan.v)el(money,'small','Estimación anterior · '+usd(plan.cents)+'. Recalcula para actualizar.')
 const ref=plan.v?null:plan.legs[0].ref
 if(ref)el(money,'small','UberXL histórico · '+ref[0]+' · '+usd(ref[3]))
 }
 const form=el(money,'div',null,'flex'),lbl=el(form,'label','Tarifa sin propina · USD ')
 const amount=el(lbl,'input');amount.dataset.id=r.id;amount.id='amount';amount.inputMode='decimal';amount.placeholder='0.00';amount.maxLength=9;const previewRate=el(money,'small','')
 amount.oninput=()=>{
 if(!plan?.v)return
 const cents=Math.round(100*Number(amount.value.replace(',','.')))
 previewRate.textContent=cents?'Neto estimado · $'+RideModel.hourAt(plan,cents).toFixed(2)+'/h'+' · Stripe '+money42(RideModel.fee(plan,cents))+(cents<plan.floor?' · No cubre el mínimo':cents>plan.ceiling?' · Supera el tope competitivo':''):''
 }
 if(plan?.viable)btn(form,driverLabel50('Usar sugerido|Use suggested fare|Utiliser le tarif conseillé|Usar valor sugerido|Vorschlag verwenden'),()=>{amount.value=(plan.cents/100).toFixed(2);amount.oninput(new Event('input'))})
 btn(form,r.status==='pending'?driverLabel50('Aprobar y solicitar pago|Approve and request payment|Approuver et demander le paiement|Aprovar e solicitar pagamento|Bestätigen und Zahlung anfordern'):driverLabel50('Fijar total|Set total|Fixer le total|Definir total|Gesamtbetrag festlegen'),()=>{
 const val=amount.value.trim().replace(',','.'),cents=Math.round(Number(val)*100)
 if(!/^\d{1,6}(\.\d{1,2})?$/.test(val)||cents<50||cents>99999999)return toast(driverLabel50('Indica un total válido en USD.|Enter a valid total in USD.|Saisissez un montant valide en USD.|Digite um valor válido em USD.|Gültigen Betrag in USD eingeben.'))
 if(plan&&cents<plan.floor)return toast(driverLabel50('Total mínimo |Minimum total |Montant minimum |Total mínimo |Mindestbetrag ')+usd(plan.floor))
 if(plan?.v&&cents>plan.ceiling&&!confirm('Este precio supera el tope competitivo. ¿Quieres enviar una oferta manual para revisión del pasajero?'))return
 approve44(r,cents)
 },'primary')
 el(money,'small',driverLabel50('Verifica disponibilidad, ruta, regreso y total antes de aceptar.|Check availability, route, return and fare before approving.|Vérifiez la disponibilité, le trajet, le retour et le total.|Confira disponibilidade, trajeto, volta e total antes de aprovar.|Verfügbarkeit, Strecke, Rückfahrt und Preis prüfen.'))
 }else if(['confirmed','awaiting_payment'].includes(r.status)||r.waitCents){
 if(r.status==='awaiting_payment'){
 el(money,'p',['Pendiente de pago · 30 min sugeridos','Payment pending · 30 min suggested','En attente du paiement · 30 min conseillées','Pagamento pendente · 30 min sugeridos','Zahlung offen · 30 Min. empfohlen'][Math.max(0,RideSuite.langs.indexOf(locale48()))]+' · '+({sms:'App + SMS',email:'App + email'}[r.d.comm]||'App'),'warn')
 if(demo&&!r.demo)btn(money,'Simular pago verificado',()=>act('simulatePaid',r),'primary')
 }
 const group=el(money,'div',null,'flex')
 if(r.access){
 const url=location.origin+(r.status==='awaiting_payment'?'/payment.html#':'/myreservations.html#')+r.access
 btn(group,driverLabel50('Copiar enlace privado|Copy private link|Copier le lien privé|Copiar link privado|Privatlink kopieren'),async()=>{if(demo)return toast('Enlace simulado');try{await navigator.clipboard.writeText(url);toast('Enlace copiado')}catch{prompt('Enlace para tu pasajero',url)}})
 const openBalance=!r.holdMax&&r.waitCents&&r.waitPayment==='due'&&['done','return_wait'].includes(r.stage)
 const body=encodeURIComponent('Dagmar Rides · '+(openBalance?'Saldo de espera / Waiting time '+usd(r.waitCents):'Reserva / Booking '+usd(r.cents+(r.tipKind==='booking'?r.tipCents:0)))+' USD · '+url)
 link(group,openBalance?'Enviar saldo por SMS':'Enviar por SMS','sms:'+phone+(/iPhone|iPad/.test(navigator.userAgent)?'&':'?')+'body='+body)
 }
 if(r.payment==='review'&&r.holdMax&&!r.authAt&&r.status==='awaiting_payment')btn(group,'Reabrir pago tras liberación',()=>{if(confirm('Se verificará en Stripe que la autorización quedó cancelada sin cobro. ¿Reabrir el pago?'))act('retryPrepay',r)})
 if(r.payment==='review')el(money,'p','Verifica el pago y la autorización en Stripe antes de salir.','warn')
 if(r.session||r.tipSession||r.waitSession)btn(group,'Verificar Stripe',()=>act('check',r))
 if(r.payment==='paid')el(receipt,'small','El total es bruto, antes de las comisiones de Stripe.')
 if(!settings.stripe&&!demo)el(money,'small','La pasarela de pago aún no está configurada.')
 }
 editRoute(p,r)
 p=panels[2]
 const details=DagmarCompact.fold(p,'Contacto, tarifa y sincronización')
 link(el(details,'p'),d.email,'mailto:'+encodeURIComponent(d.email));el(details,'p',d.phone)
 el(details,'pre',[d.details,'Solicitud · '+central(r.created).replace('T',' '),'ID · '+r.id,'Calendar · '+r.sync+' / Aviso · '+r.push,r.session?'Stripe · '+r.session:'',r.intent?'Pago · '+r.intent:''].filter(Boolean).join('\n'))
 if(['confirmed','cancelled'].includes(r.status))btn(details,'Sincronizar Calendar',()=>act('sync',r))
 p=panels[1]
 if(r.who){el(p,'p','Canceló '+(r.who==='driver'?'el conductor':r.who==='absence'?'por ausencia registrada':'el pasajero')+' · Retención '+usd(r.fee)+(r.holdMax?' · Importe sin capturar ':' · Devolución ')+usd(r.holdMax&&r.holdTarget!=null?r.holdMax-r.holdTarget:r.refund)+' · '+({none:'Sin pago',requested:'Solicitada',release:'Liberación en trámite',succeeded:'Procesada',review:'Revisar en Stripe',pending:'Pendiente'}[r.refundState]))
 if(r.refundState==='requested'||r.refundState==='pending')btn(p,'Revisar devolución',()=>act('refund',r))
 if(r.refund_id)el(p,'small',r.refund_id)}
 if(r.arrived)el(p,'small','Llegada registrada · '+central(r.arrived).replace('T',' ')+' CT')
 if(r.absence)btn(p,'Registrar ausencia',()=>{
 const latest=rows.find(x=>x.id===r.id)
 if(!latest?.absence)return toast('Actualiza el viaje antes de continuar.')
 if(confirm('Confirmo que llegué al punto, esperé al menos '+Math.max(10,latest.d.grace?.[returning(latest)?1:0]||0)+' minutos desde la hora prevista o mi llegada (la posterior), intenté contactar al pasajero y no se presentó. Se retendrán '+usd(latest.absence.fee)+' y se devolverán '+usd(latest.absence.refund)+'. ¿Continuar?'))act('absence',latest,{attested:true,fee:latest.absence.fee,refund:latest.absence.refund})
 },'warn')
 p=panels[0]
 const ops=el(p,'div',null,'flex ops46')
 if(r.status!=='cancelled'&&r.stage!=='done'&&r.payment!=='review'){
 if(RideWait.current(r)?.stopped===false&&['arrived','return_arrived'].includes(r.stage))return
 if(!demo&&!r.cancellation&&r.access)el(p,'small','Viaje iniciado o pago en revisión. Comprueba el caso antes de modificarlo.')
 else btn(ops,r.status==='pending'?'Rechazar solicitud':'Cancelar viaje',()=>{const refund=r.cancellation?.refund||0;if(confirm('¿Cancelar la reserva? Se devolverán '+usd(refund)+' al pasajero por los tramos no iniciados. Avisa al pasajero.'))act('cancelled',r,{fee:0,refund})},'warn')
 }else if(r.status==='cancelled')btn(ops,'Eliminar datos',()=>{if(confirm('¿Eliminar definitivamente esta reserva?'))act('delete',r)},'warn')
}
async function feed(manual){
 eventsChecked=Date.now()
 $('feedSummary45').textContent=$('feedInfo').textContent='Consultando agenda…'
 try{
 const fallback={feeds:[],ops:{port:globalThis.portSnapshot}}
 const additional=async()=>demo?fallback:manual?await api('refresh'):await (await fetch('/events',{cache:'no-store'})).json()
 const [data]=await Promise.all([additional().catch(()=>({...fallback,error:true})),RideAgenda.load(manual,null,!demo)])
 const stamp=RideAgenda.stamp(central,'actualización pendiente')
 RideAgenda.links($('sources47'))
 $('feedInfo').textContent=stamp+(data.error?' · Conexión pendiente':data.configured?' · Ticketmaster · '+data.feeds.map(f=>f.city+' '+(f.fresh?central(f.fresh).replace('T',' '):'sin datos')+(f.stale?' · revisar conexión':'')).join(' / '):'')
 const today=central().slice(0,10)
 events=RideAgenda.rows([...(globalThis.baseEvents47||[]),...data.feeds.flatMap(f=>f.events)].filter(e=>!e.oculto&&e.fecha>=today),today)
 {
 const ops=data.ops||{}
 const port=ops.port
 if(port)for(const row of port.days)if(row.fecha>=central().slice(0,10))events.push({...row,nombre:row.buques.join(' / '),hora_inicio:'',ciudad:'Galveston',recinto:'Port of Galveston'})
 events.sort((a,b)=>(a.fecha+a.hora_inicio).localeCompare(b.fecha+b.hora_inicio))
 $('feedInfo').textContent+=' · Picos estimados CT · IAH y HOU 06–09 / 16–20 · Puerto 07–15'
 if(port)$('feedInfo').textContent+=' · Puerto '+central(port.fresh).replace('T',' ')+(port.stale?' (anterior)':'')
 if(ops.faa&&!ops.faa.stale)for(const name of ['IAH','HOU'])$('feedInfo').textContent+=' · FAA '+name+' '+central(ops.faa.at).slice(11)+' · '+(ops.faa.alerts[name].join(' / ')||'sin aviso general')
 }
 const alerts=['IAH','HOU'].filter(k=>data.ops?.faa?.alerts?.[k]?.length)
 $('feedSummary45').textContent=alerts.length?'Avisos FAA · '+alerts.join(' y '):!data.configured?'Calendarios municipales y puerto':data.feeds.some(f=>f.stale)?'Hay datos anteriores':'Horarios y sincronización'
 renderEvents()
 }catch{$('feedSummary45').textContent=$('feedInfo').textContent='No se pudo actualizar.'}
}
let cap45=6
function renderEvents(){
 const box=$('shows'),q=$('find').value.toLowerCase();box.replaceChildren()
 const result=events.filter(e=>[e.ciudad,e.recinto,e.nombre,e.fecha].join(' ').toLowerCase().includes(q))
 for(const e of result.slice(0,cap45)){
 const a=el(box,'div',null,'row'),d=el(a,'div')
 el(d,'small',e.fecha+' · '+(e.hora_inicio||'Hora por confirmar')+' CT','green');el(d,'b',e.nombre);el(d,'small',[e.recinto,e.ciudad,e.origen].filter(Boolean).join(' · '))
 RideMaps.anchor(a,'Google Maps',RideMaps.query(e.recinto+', '+e.ciudad+', TX'))
 }
 if(result.length>cap45)btn(box,'Ver más ('+(result.length-cap45)+')',()=>{cap45+=6;renderEvents()})
 if(!box.children.length)el(box,'p','Sin eventos disponibles para esta búsqueda.')
}
$('find').oninput=()=>{cap45=6;renderEvents()};$('refresh').onclick=()=>feed(true)
$('close').onclick=goBack46
$('search').oninput=()=>renderList()
$('reload').onclick=()=>view===3?feed(false):load()
for(const evt of ['pointerdown','keydown','touchstart'])addEventListener(evt,()=>{last=Date.now()},{passive:true})
function update(){if(demo||!loggedIn)return;if(Date.now()-last>=900000)return out();if(!document.hidden){load(true);if(view===3&&Date.now()-eventsChecked>120000)feed(false);refreshOutlook();refreshRoom()}}
if(typeof globalThis.matchMedia==='function'){
 const lang48=$('driverLang48')
 try{lang48.value=localStorage.getItem('driverLang48')||DagmarDevice.language()}catch{}
 document.documentElement.lang=lang48.value
 RideSuite.init(lang48,'driver',demo?'':location.origin)
 RideAlerts.init({role:'driver',selector:lang48,demo,
 current:()=>{
  const ride=open46&&rows.find(x=>x.id===selected)
  return ride?.status==='awaiting_payment'?{reference:ride.id.slice(0,8)}:null
 },
 open:ev=>{
  const row=rows.find(item=>item.id===ev.id)
  if(!row)return
  if(view!==0)show(0)
  resetFilters()
  if(open46){selected=row.id;tab46=0;renderList();scrollTo(0,0)}
  else openRide46(row)
 }})
 lang48.onchange=()=>{document.documentElement.lang=lang48.value;try{localStorage.setItem('driverLang48',lang48.value)}catch{}if(!$('app').hidden)draw()}
 if(demo&&typeof BroadcastChannel==='function'){
 const ch=new BroadcastChannel('rides-preview-48')
 ch.onmessage=({data})=>{
 const r=samples.find(a=>a.id==='DR-00004')
 if(!r||!['seen','accepted','paid','held','change'].includes(data?.kind))return
 if(data.kind==='seen')r.viewedAt=Date.now()
 if(data.kind==='accepted')r.acceptedAt=Date.now()
 if(data.kind==='change'){r.changeAt=Date.now();r.changeRequest='Cambio de ejemplo'}
 if(['paid','held'].includes(data.kind)){r.payment=data.kind;r.status='confirmed';r.paid=Date.now()}
 load()
 }
 }
}
initialFilters()
if(!demo){setInterval(update,5000);window.addEventListener('online',update);document.addEventListener('visibilitychange',update);if('serviceWorker' in navigator)navigator.serviceWorker.register('/driver-sw.js',{scope:'/'}).catch(()=>{})}
else{
 $('mode').textContent='DEMO'
 const gate=typeof globalThis.matchMedia==='function'&&location.pathname.endsWith('/driver.html')&&!location.search
 if(gate)$('openDemo51').onclick=()=>load()
 else load()
 if(typeof globalThis.matchMedia==='function')RidePreview.watch.add(()=>{if(!$('app').hidden)load(true)})
}
