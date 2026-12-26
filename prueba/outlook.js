// The travel bulletin is independent from displayed and locked financial amounts.
globalThis.RideOutlook=(()=>{
 const min=60000
 const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago',dateStyle:'short',timeStyle:'short',hourCycle:'h23'})
 const ct=ms=>fmt.format(ms).replace(' ','T')
 const parse=s=>[5,6].map(h=>Date.parse(s+'Z')+h*3600000).find(n=>Number.isFinite(n)&&ct(n)===s)
 const site=(s,p)=>{
 const near=(x,y,km)=>p&&Math.hypot((x-p[0])*96,(y-p[1])*111)<km
 if(/\bIAH\b|bush intercontinental/i.test(s)||near(-95.3414,29.987,3))return 'IAH'
 if(/\bHOU\b|\bhobby airport\b/i.test(s)||near(-95.2789,29.654,1.8))return 'HOU'
 if(/(port of galveston|galveston.*cruise|puerto de galveston|galveston.*terminal)/i.test(s)||near(-94.7963,29.308,0.7))return 'GLS'
 }
 function mergeShips(local,port){
 const days=port?.days||[]
 const map=new Map                                       ((local||[]).filter(x=>!port?.start||x.fecha<port.start||x.fecha>=port.end).map(x=>[x.fecha,x]))
 for(const row of days)map.set(row.fecha,row)
 return Array.from(map.values()).sort((a,b)=>a.fecha.localeCompare(b.fecha))
 }
 // Shortest distance to the sampled route, with an approximate time along the segment.
 function match(point,path){
 let best=1.5,fraction
 for(let i=1;i<path.length;i++){
 const a=path[i-1],b=path[i];if(!a||!b)continue
 const dx=(b[0]-a[0])*96,dy=(b[1]-a[1])*111,px=(point[0]-a[0])*96,py=(point[1]-a[1])*111
 const t=Math.max(0,Math.min(1,(px*dx+py*dy)/(dx*dx+dy*dy||1)))
 const d=Math.hypot(px-dx*t,py-dy*t)
 if(d<best){best=d;fraction=(i-1+t)/(path.length-1)}
 }
 return fraction
 }
 function make(d,models,events,ships,ops         ={},now=Date.now()){
 const legs=[]
 for(const [i,time] of [d.pickup,d.back].filter(Boolean).entries()){
 const start=parse(time)
 if(!start)continue
 const route=[...d.route],gps=[...(d.gps||[])],path=[...(d.routePath||[])]
 if(i){route.reverse();gps.reverse();path.reverse()}
 const travel=models?.[i]?.travel||{},minutes=Math.max(1,Math.round(travel.minutes||d.minutes||1))
 const end=start+minutes*min,seen=new Set(),hubs=[],nearby=[]
 for(const [j,name] of route.entries()){
 const hub=site(name,gps[j])
 if(!hub||seen.has(hub))continue
 seen.add(hub)
 const at=start+minutes*min*j/(route.length-1),local=ct(at),hour=+local.slice(11,13)
 if(hub==='GLS'){
 const day=ships.find(s=>s.fecha===local.slice(0,10))
 hubs.push({hub,ships:day?.buques||[],peak:!!day&&hour>=7&&hour<15,at:ops.port?.fresh,stale:ops.port?.stale})
 }else{
 const faa=ops.faa,applicable=at-now<3*60*min&&at-now>=-2*60*min
 const valid=applicable&&faa&&!faa.stale&&now-faa.at<15*min
 hubs.push({hub,peak:hour>=6&&hour<9||hour>=16&&hour<20,at:valid?faa.at:null,alerts:valid?faa.alerts[hub]:null,applicable})
 }
 }
 for(const e of events){
 if(!e.hora_inicio||!e.recinto||e.oculto||!e.nombre)continue
 const at=parse(e.fecha+'T'+e.hora_inicio)
 if(!at||start>at+4*60*min||end<at-150*min)continue
 const idx=route.findIndex((n,k)=>n.toLowerCase().includes(e.recinto.toLowerCase())||e.gps&&gps[k]&&Math.hypot((e.gps[0]-gps[k][0])*96,(e.gps[1]-gps[k][1])*111)<1.5)
 const f=idx>=0?idx/(route.length-1):e.gps&&path.length>=2?match(e.gps,path):undefined
 if(f===undefined)continue
 const pass=start+minutes*min*f
 if(pass<at-150*min||pass>at+240*min)continue
 if(!nearby.some(x=>x.name===e.nombre&&x.at===at))nearby.push({name:e.nombre,venue:e.recinto,at,source:e.origen})
 }
 const kind=travel.source==='live'&&now-(travel.checked||ops.trafficAt||0)<10*min?'live':['historical','tomtom'].includes(travel.source)?'history':'model'
 const delay=kind!=='model'&&Number.isFinite(travel.delay)?Math.max(0,Math.round(travel.delay)):null
 legs.push({i,start,end,minutes,kind,delay,trafficAt:travel.checked||ops.trafficAt,hubs,nearby:nearby.slice(0,3),busy:nearby.length>0||hubs.some(h=>h.peak||h.alerts?.length)||delay>=10})
 }
 return {legs,checked:now,tm:ops.tm}
 }
 const msg={
 title:'Previsión del trayecto|Trip outlook|Prévisions de trajet|Previsão do trajeto|Streckenprognose',
 go:'Ida|Outbound|Aller|Ida|Hinfahrt',back:'Regreso|Return|Retour|Volta|Rückfahrt',
 eta:'Llegada estimada|Estimated arrival|Arrivée estimée|Chegada prevista|Geplante Ankunft',
 live:'Tráfico actual|Live traffic|Trafic actuel|Trânsito atual|Live-Verkehr',
 history:'Tráfico previsto|Predicted traffic|Trafic prévu|Trânsito previsto|Verkehrsprognose',
 model:'Estimación sin tráfico en vivo|Estimate without live traffic|Estimation sans trafic en direct|Estimativa sem trânsito ao vivo|Schätzung ohne Live-Verkehr',
 free:'frente a vía libre|vs free flow|par rapport au trafic fluide|sobre via livre|ggü. freier Fahrt',
 risk:'Prevé más tiempo|Allow extra time|Prévoyez plus de temps|Reserve mais tempo|Mehr Zeit einplanen',
 hours:'Horas de mayor actividad estimada|Estimated busy hours|Heures de pointe estimées|Horários de pico estimados|Geschätzte Stoßzeiten',
 port:'Puerto de Galveston|Port of Galveston|Port de Galveston|Porto de Galveston|Hafen Galveston',
 ship:'Escalas previstas, sin hora de atraque confirmada|Scheduled calls, docking time unconfirmed|Escales prévues, heure à confirmer|Escalas previstas, hora a confirmar|Geplante Anläufe, Zeit unbestätigt',
 empty:'Sin escala verificada|No verified call|Aucune escale vérifiée|Sem escala verificada|Kein bestätigter Anlauf',
 faa:'Aviso general del aeropuerto|Airport-wide advisory|Avis général de l’aéroport|Aviso geral do aeroporto|Flughafenhinweis',
 clear:'Sin aviso general de la FAA. Verifica tu vuelo.|No general FAA advisory. Check your flight.|Pas d’avis général FAA. Vérifiez le vol.|Sem alerta geral FAA. Confira o voo.|Keine allgemeine FAA-Warnung. Flug prüfen.',
 none:'Sin datos actuales de la FAA|No current FAA data|Données FAA indisponibles|Sem dados atuais da FAA|Keine aktuellen FAA-Daten',
 later:'Confirma el vuelo el día del viaje|Check the flight on travel day|Vérifiez le vol le jour du voyage|Confira o voo no dia da viagem|Flug am Reisetag prüfen',
 event:'Evento cerca de la ruta|Event near route|Événement sur le trajet|Evento perto da rota|Veranstaltung an der Route',
 old:'Última copia|Last saved|Dernière copie|Última cópia|Letzter Stand',
 note:'Hora de Houston. Esta previsión no cambia tu reserva ni el total acordado.|Houston time. This forecast does not change your booking or agreed fare.|Heure de Houston. Prévision sans effet sur le prix convenu ou la réservation.|Hora de Houston. A previsão não altera a reserva nem o preço combinado.|Houston-Zeit. Prognose ohne Änderung von Buchung oder vereinbartem Preis.'
 }
 function render(el,info,lang='es'){
 const i=['es','en','fr','pt','de'].indexOf(lang),t=k=>msg[k].split('|')[i<0?0:i]
 if(!el)return
 const old=el.querySelector?.('details'),wasOpen=!!old?.open,restore=old&&document.activeElement===old.querySelector('summary')
 const key=JSON.stringify([lang,info?.legs,info?.tm])
 if(el._outlook45===key)return
 el._outlook45=key
 el.replaceChildren();el.hidden=!info?.legs?.length
 if(el.hidden)return
 const fold=document.createElement('details'),summary=document.createElement('summary'),eta=document.createElement('span'),infoBox=document.createElement('div')
 fold.className='fold45';fold.open=wasOpen;eta.className='eta45';infoBox.className='info45'
 el.append(fold);fold.append(summary);summary.append(eta);fold.append(infoBox)
 if(restore)summary.focus({preventScroll:true})
 const put=(type,s,css='')=>{const n=document.createElement(type);n.textContent=s;n.className=css
 const main=type==='strong'||css==='caution'&&type==='b'
 ;(main?eta:infoBox).append(n)}
 const stamp=n=>n?' · '+ct(n).replace('T',' ')+' CT':''
 put('b',t('title'),'outTitle')
 for(const leg of info.legs){
 put('strong',(leg.i?t('back'):t('go'))+' · '+leg.minutes+' min · '+t('eta')+' '+ct(leg.end).slice(11)+(ct(leg.start).slice(0,10)!==ct(leg.end).slice(0,10)?' ('+ct(leg.end).slice(0,10)+')':''))
 if(leg.busy)put('b',t('risk')+(leg.delay>=10?' · +'+leg.delay+' min':'')+(leg.hubs.some(h=>h.alerts?.length)?' · FAA':''),'caution')
 put('span',t(leg.kind)+(leg.delay!=null?' · +'+leg.delay+' min '+t('free'):'')+(leg.kind==='model'?'':' · TomTom'+stamp(leg.trafficAt)))
 for(const h of leg.hubs){
 const port=h.hub==='GLS'
 put('span',(port?t('port'):h.hub)+' · '+t('hours')+' '+(port?'07:00–15:00':'06:00–09:00 / 16:00–20:00'),h.peak?'caution':'')
 if(port)put('small',(h.ships.length?t('ship')+' · '+h.ships.join(' / '):t('empty'))+(h.stale?' · '+t('old'):'')+stamp(h.at))
 else put('small',(!h.applicable?t('later'):!h.alerts?t('none'):h.alerts.length?'FAA · '+t('faa')+' · '+h.alerts.join(' / '):t('clear'))+stamp(h.at))
 }
 for(const n of leg.nearby)put('span',t('event')+' · '+n.name+' · '+n.venue+stamp(n.at)+(n.source?' · '+n.source:''))
 }
 if(info.tm)put('small','Ticketmaster'+stamp(info.tm))
 put('small',t('note'))
 }
 return {make,render,mergeShips,site,match}
})()
