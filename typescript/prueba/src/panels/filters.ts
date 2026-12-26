let reportItems=[],waitTimer,selectedWindow='Todo'
const dateCT=()=>central().slice(0,10)
const moveDate=(date,n)=>new Date(Date.parse(date+'T12:00Z')+86400000*n).toISOString().slice(0,10)
function dateWindow(from:string,to:string,name=''){
 $('exact43').value=from===to?from:'';$('dateFrom').value=from;$('dateTo').value=to;selectedWindow=name
 for(const b of $('periods43').children){b.className=b.textContent===name?'on':'';b.setAttribute('aria-pressed',String(b.textContent===name))}
}
function initialFilters(){
 const toggle=$('filterToggle45')
 toggle.onclick=()=>{
 const zone=$('advanced45')
 zone.hidden=!zone.hidden;toggle.setAttribute('aria-expanded',String(!zone.hidden))
 }
 $('apply45').onclick=()=>{toggle.click();toggle.focus()}
 $('more45').onclick=()=>{
 const box=$('balance43'),more=$('more45'),all=box.dataset.more!=='yes'
 box.dataset.more=all?'yes':'no';more.textContent=all?'Menos métricas':'Más métricas'
 more.setAttribute('aria-expanded',String(all))
 }
 const periods=['Todo','Ayer','Hoy','Mañana','7 días','Esta semana','Este mes']
 for(const n of periods)btn($('periods43'),n,()=>{
 const a=dateCT(),weekday=(new Date(a+'T12:00Z').getUTCDay()+6)%7
 const first=a.slice(0,8)+'01',lastDay=new Date(Date.UTC(+a.slice(0,4),+a.slice(5,7),0)).toISOString().slice(0,10)
 const span=[['',''],[-1,-1],[0,0],[1,1],[-6,0],[-weekday,6-weekday],[first,lastDay]][periods.indexOf(n)]
 dateWindow(...span.map(x=>typeof x==='number'?moveDate(a,x):x) as [string,string],n)
 filter=0;selected=null;renderList()
 })
 for(const k of ['dateFrom','dateTo','phase','cash43','type43','sort43'])$(k).onchange=()=>{
 if(k.startsWith('date'))dateWindow($('dateFrom').value,$('dateTo').value)
 filter=0;selected=null;renderList()
 }
 $('exact43').onchange=()=>{dateWindow($('exact43').value,$('exact43').value);filter=0;selected=null;renderList()}
 $('clear43').onclick=()=>{resetFilters();renderList()}
 $('dailyCSV').onclick=()=>download43(false);$('tripCSV').onclick=()=>download43(true)
 resetFilters()
}
function resetFilters(){
 dateWindow('','','Todo');filter=0
 for(const k of ['phase','type43','cash43','search'])$(k).value=''
 $('sort43').value='auto';$('personalCSV').checked=false
}
function matches43(x){
 const r=x.r,a=$('dateFrom').value,b=$('dateTo').value,ph=$('phase').value,kind=$('type43').value,cash=$('cash43').value
 if(a&&x.date<a||b&&x.date>b)return false
 if(ph&&!(ph==='active'?x.active:ph==='done'?x.ended:ph==='cancelled'?x.cancelled:ph==='arrived'?['arrived','return_arrived'].includes(r.stage)&&r.status==='confirmed':r.status===ph))return false
 const z=RideModel.zones(r.d.route.join(' '))
 if(kind&&!({air:z.airport,port:z.port,back:!!r.d.back,stops:r.d.route.length>2})[kind])return false
 if(cash&&!({held:r.payment==='held',paid:r.payment==='paid',due:x.due>0,tip:x.tip>0,wait:x.wait>0,waitDue:x.waitDue>0,refund:!!x.refund||x.missing})[cash])return false
 const q=$('search').value.trim().toLowerCase()
 if(q&&![r.id,r.d.name,r.d.flight,r.d.phone,r.d.email,r.d.preferences?.guest?.name,r.d.preferences?.guest?.phone,...r.d.route].join(' ').toLowerCase().includes(q))return false
 if(view===0)return [true,x.pending,x.active,x.ended||x.cancelled,x.awaiting][filter]
 if(view===1)return [x.active,x.active&&x.date===dateCT(),x.ended][filter]
 if(view===2)return !!r.cents&&[true,r.payment==='paid',x.due>0,x.missing||!!x.refund][filter]
 return true
}
function byFilters(){
 const mode=$('sort43').value
 const rank=x=>x.r.stage==='arrived'||x.r.stage==='return_arrived'?0:x.pending?1:x.active?2:x.awaiting?3:4
 reportItems=rows.flatMap(Ledger.legs).filter(matches43).sort((a,b)=>{
 const chron=(a.date+a.time).localeCompare(b.date+b.time)
 return mode==='asc'?chron:mode==='desc'?-chron:mode==='amount'?b.collected-a.collected:mode==='income'?b.net-a.net:rank(a)-rank(b)||chron
 })
 const unique=[...new Map(reportItems.map(x=>[x.r.id,x.r])).values()]
 const s=Ledger.totals(reportItems),recap=$('summary43');recap.replaceChildren()
 const from=$('dateFrom').value,to=$('dateTo').value
 const count=['phase','type43','cash43'].filter(k=>$(k).value).length+Number(mode!=='auto')+Number(!selectedWindow&&!!(from||to))
 $('nFilters45').textContent='Filtros'+(count?' · '+count:'')
 $('clear43').hidden=!(count||from||to||$('search').value||filter)
 const bad=from>to&&to,summary=$('totals45')
 summary.textContent=bad?'Revisa las fechas':s.bookings+(s.bookings===1?' reserva':' reservas')+' · '+usd(s.collected)+' cobrado'
 summary.className=bad?'warn':''
 if(!selectedWindow&&(from||to)&&!bad)summary.textContent+=' · '+(from===to?from:(from||'…')+' – '+(to||'…'))
 if(selectedWindow&&selectedWindow!=='Todo'&&innerWidth<600)summary.textContent+=' · '+selectedWindow
 for(const t of [s.bookings+' reservas',s.count+' tramos','Cobrado '+usd(s.collected),'Propinas '+usd(s.tip),'Pendiente '+usd(s.due)])el(recap,'small',t)
 if(view!==4)btn(recap,'Ver balance →',()=>{const prev=$('search').value;show(4);$('search').value=prev;renderList()})
 if(view===4)balance43(s)
 return unique
}
function balance43(s){
 const root=$('kpis43');root.replaceChildren()
 const clock=Math.floor(s.minutes/60)+' h '+s.minutes%60+' min'
 for(const [name,value] of [['Neto estimado · cerrados',usd(s.net)],['Cobrado · tras devoluciones',usd(s.collected)],['Propinas cobradas',usd(s.tip)],['Espera cobrada',usd(s.waitCollected)],['Gastos del viaje',usd(s.expense)],['Stripe estimado',usd(s.fee)],['Costo total con Stripe',usd(s.expense+s.fee)],['Neto por hora',s.hour===null?'—':usd(s.hour)],['Tiempo de trabajo',clock],['Millas con pasajero',s.trip.toFixed(1)],['Millas sin pasajero',s.empty.toFixed(1)],['Devoluciones',usd(s.refund)],['Pendiente por espera',usd(s.waitDue)]]){
 const k=el(root,'div',null,'kpi');el(k,'small',name);el(k,'b',value)
 }
 const table=$('daily43');table.replaceChildren()
 if(s.missing)el(table,'p','Revisa '+s.missing+' tramos con datos incompletos, pagos en revisión o gastos sin estimar.','warn')
 const days=Ledger.daily(reportItems),peak=Math.max(1,...days.map(x=>x.collected))
 if(!days.length)el(table,'p','No hay viajes para estos filtros.')
 $('dailyCSV').disabled=$('tripCSV').disabled=!days.length
 for(const x of days){
 const card=btn(table,'',()=>{dateWindow(x.date,x.date);show(0)},'day43')
 const a=el(card,'div',null,'bar')
 el(a,'b',new Intl.DateTimeFormat('es-US',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short',year:'numeric'}).format(new Date(x.date+'T12:00Z')))
 el(a,'b','Neto '+usd(x.net)+'  ›','green')
 const bar=el(card,'div',null,'rail43');el(bar,'div').style.width=(x.collected/peak*100)+'%'
 el(card,'small',x.bookings+' reservas · '+usd(x.collected)+' cobrado · '+usd(x.due)+' pendiente','dailyBrief45')
 el(card,'small',x.bookings+' reservas · '+x.ended+' tramos terminados · '+x.active+' en agenda · '+x.awaiting+' pendientes de pago · '+x.cancelled+' cancelados')
 el(card,'small','Cobrado '+usd(x.collected)+' · Propinas '+usd(x.tip)+' · Espera '+usd(x.waitCollected)+' · Por cobrar '+usd(x.due))
 el(card,'small','Gasto y comisiones '+usd(x.expense+x.fee)+' · '+(x.trip+x.empty).toFixed(1)+' mi · '+x.minutes+' min'+(x.hour==null?'':' · '+usd(x.hour)+'/h'))
 }
}
function download43(detail){
 const personal=detail&&$('personalCSV').checked
 if(!reportItems.length)return
 if(personal&&!confirm('El archivo incluirá datos personales de pasajeros. Guárdalo en un lugar privado. ¿Continuar?'))return
 const href=URL.createObjectURL(new Blob([Ledger.exportData(reportItems,detail,personal)],{type:'text/csv;charset=utf-8'}))
 const a=el(document.body,'a')
 a.href=href;a.download='Dagmar-'+(detail?'viajes':'diario')+'-'+($('dateFrom').value||'inicio')+'-'+($('dateTo').value||dateCT())+'.csv'
 a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),2000)
 $('personalCSV').checked=false
}
function waitDialog47(id:string){
 const current=()=>rows.find(x=>x.id===id&&x.id===selected)
 const r=current()
 if(demo&&r)Object.assign(r,demoCancellation47(r))
 if(!r||!r.cancellation||!RideWait.canCancel(r,waitNow47(r)))return toast('Actualiza el viaje y revisa el tiempo de espera.')
 const dialog=$('waiting47'),refund=r.cancellation.refund,absent=r.absence
 const hold=r.payment==='held',back=returning(r)
 $('waitName47').textContent=r.d.name+' · '+(back?'Regreso':'Ida')+' · '+r.d.grace[back?1:0]+' min de cortesía'
 $('waitTitle47').textContent=back?'¿Cancelar el regreso?':'¿Cancelar la reserva?'
 const effect=hold?'Se descontarán '+usd(refund)+' del importe a capturar.':'Se solicitará devolver '+usd(refund)+'.'
 $('waitNote47').textContent=(demo?'Simulación. ':'')+'Si cancelas como conductor no habrá penalización ni cargo de espera por esta recogida. '+effect+(back?' Se conserva la ida realizada.':r.d.back?' Se cancela también el regreso.':'')+' Avisa al pasajero.'
 $('stay47').onclick=()=>dialog.close()
 $('absent47').hidden=!absent
 const check=$('attest47'),mark=$('noShow47')
 mark.disabled=true;check.checked=false
 check.onchange=()=>{mark.disabled=!check.checked}
 if(absent)mark.textContent='Registrar ausencia · Retener '+usd(absent.fee)
 function submit(noShow){
 if(!dialog.open||noShow&&(!check.checked||!absent))return
 const latest=current()
 if(!latest||latest.stage!==r.stage||latest.payment!==r.payment||!RideWait.canCancel(latest,waitNow47(latest))||latest.cancellation?.refund!==refund||noShow&&(latest.absence?.fee!==absent.fee||latest.absence?.refund!==absent.refund)){
 dialog.close();return toast('Cambió la reserva. Revisa los importes antes de continuar.')
 }
 if(noShow&&!confirm('¿Registrar ausencia y retener '+usd(absent.fee)+' por esta recogida? No se cobra la espera.'))return
 dialog.close()
 if(noShow)act('absence',latest,{attested:true,fee:absent.fee,refund:absent.refund})
 else act('cancelWait',latest,{stage:r.stage,confirmed:true,fee:0,refund})
 }
 $('confirmWait47').onclick=()=>submit(false)
 mark.onclick=()=>submit(true)
 dialog.showModal()
}
function waitNow47(r){return Date.now()+(r.clock&&r.received?r.clock-r.received:0)}
function showWait(p,r){
 clearInterval(waitTimer)
 const latest=()=>rows.find(item=>item.id===r.id)||r
 const read=()=>RideWait.current(latest(),waitNow47(latest()))
 if(!read()||read().stopped)return
 const box=el(p,'div',null,'wait43')
 el(box,'small','ESPERANDO AL PASAJERO · MIN : SEG')
 const watch=el(box,'b'),sub=el(box,'small'),price=el(box,'strong')
 const end=btn(box,returning(r)?'Cancelar regreso':'Cancelar reserva',()=>waitDialog47(r.id),'end47')
 end.type='button';end.hidden=true;end.setAttribute('aria-haspopup','dialog')
 const tick=()=>{
 const row=latest(),w=read()
 end.hidden=!w||!row.cancellation||!RideWait.canCancel(row,waitNow47(row))
 if(!w||w.stopped)return
 watch.textContent=RideWait.span(w.elapsed)
 sub.textContent=w.early?'Llegaste antes · El conteo comienza en '+RideWait.span(Math.ceil(w.early/1000)*1000):w.left?'Tiempo gratis restante · '+RideWait.span(Math.ceil(w.left/1000)*1000):w.mins===30?'Máximo alcanzado':w.mins?w.mins+' min facturables':'Cortesía terminada'
 price.textContent=money42(w.cents)+' · $0.50/min · máximo $15'
 }
 tick();waitTimer=setInterval(tick,1000)
}
function receipt43(money,r){
 const s=Ledger.totals(Ledger.legs(r))
 if(r.additional)settingLine(money,'Propinas adicionales',usd(r.additional))
 if(r.discount)settingLine(money,'Descuento de lealtad',usd(r.discount))
 if(r.tipCents)settingLine(money,'Propina · '+(r.tipKind==='after'?'al finalizar':'al reservar'),usd(r.tipCents)+' · '+(s.tip?'Cobrada':r.status==='cancelled'?'Cancelada':'Sin cobrar'))
 if(r.waitCents)settingLine(money,'Espera · '+((r.waitCents||0)/50)+' min facturados',usd(r.waitCents)+' · '+(payments[r.waitPayment]||'Pendiente'))
 if(r.holdMax)settingLine(money,'Autorización máxima',usd(r.holdMax))
 if(r.holdMax&&r.holdTarget!=null&&r.holdSettled)settingLine(money,'Liberado de la retención',usd(r.holdMax-r.holdTarget))
 if(r.captureBefore)el(money,'small','Vence · '+central(r.captureBefore).replace('T',' ')+' CT')
 if(r.cents){
 settingLine(money,'Total cobrado tras devoluciones',usd(s.collected))
 if(s.due)settingLine(money,'Saldo pendiente',usd(s.due))
 if(s.ended)settingLine(money,'Neto estimado de tramos cerrados',usd(s.net))
 }
 for(const i of [0,1]){
 const w=RideWait.current(r,Date.now(),i)
 if(w?.stopped)settingLine(money,'Espera registrada · '+(i?'Vuelta':'Ida'),RideWait.span(w.elapsed)+' · '+w.mins+' min facturados')
 }
 if(r.d.waitPolicy)el(money,'small','Espera gratis · '+r.d.grace.join(' / ')+' min · después $0.50/min hasta $15 por recogida.')
}
