// All trip tools use the authenticated, same-origin API. No third-party JS is loaded.
globalThis.RideRoom=(()=>{
 const msg:Record<string,string>={
 share:'Compartir mi ubicación|Share my location|Partager ma position|Compartilhar localização|Standort teilen',
 stop:'Dejar de compartir|Stop sharing|Arrêter le partage|Parar de compartilhar|Freigabe beenden',
 where:'Ubicación en el mapa|Location on map|Position sur la carte|Localização no mapa|Standort auf der Karte',
 prompt:'El conductor y el pasajero podrán ver tu ubicación en esta reserva mientras la pantalla esté abierta. Caduca en 45 s. ¿Compartir?|Your driver and rider can see your position while this screen is open. It expires in 45 s. Share?|Position visible dans cette course sur cet écran. Expiration après 45 s. Partager ?|A posição fica visível nesta viagem enquanto a tela estiver aberta. Expira em 45 s. Compartilhar?|Standort bei geöffnetem Bildschirm für diese Fahrt teilen? Er verfällt nach 45 s.',
 live:'Ubicación compartida · en esta pantalla|Sharing while this screen is open|Partage actif sur cet écran|Compartilhando nesta tela|Standortfreigabe aktiv',
 window:'Disponible desde una hora antes de la recogida hasta 90 min después y durante el viaje.|Available from 1 hour before to 90 min after pickup time and during the ride.|Disponible de 1 h avant à 90 min après le départ prévu et pendant la course.|Disponível de 1 h antes a 90 min após a hora marcada e durante a viagem.|Ab 1 Stunde vor bis 90 Min. nach Abholzeit und während der Fahrt verfügbar.',
 offline:'Sin ubicación reciente|No recent location|Aucune position récente|Sem localização recente|Kein aktueller Standort',
 gps:'Revisa el permiso de ubicación y la conexión.|Check location access and connectivity.|Vérifiez les autorisations et le réseau.|Verifique a permissão e a conexão.|Standortfreigabe und Netzwerk prüfen.',
 driver:'Conductor|Driver|Chauffeur|Motorista|Fahrer',
 passenger:'Pasajero|Passenger|Passager|Passageiro|Fahrgast',
 stars:'Valora tu viaje|Rate your trip|Évaluer le trajet|Avalie a viagem|Fahrt bewerten',
 advice:'Comentarios o recomendaciones para Dagmar|Comments or suggestions for Dagmar|Conseils ou commentaires pour Dagmar|Comentários ou sugestões para Dagmar|Feedback für Dagmar',
 save:'Guardar valoración|Save rating|Enregistrer|Salvar avaliação|Bewertung speichern',
 saved:'Valoración guardada|Rating saved|Avis enregistré|Avaliação salva|Bewertung gespeichert',
 failure:'No se guardó. Inténtalo de nuevo.|Could not save. Please retry.|Échec de sauvegarde. Réessayez.|Não foi salvo. Tente novamente.|Speichern fehlgeschlagen. Erneut versuchen.',
 points:'puntos|points|points|pontos|Punkte',
 deal:'Descuento de lealtad|Loyalty discount|Remise fidélité|Desconto de fidelidade|Treuerabatt',
 goal:'5 puntos · $5 en tarifas elegibles|5 points · $5 on eligible fares|5 points · 5 $ sur les tarifs éligibles|5 pontos · US$ 5 nas tarifas elegíveis|5 Punkte · 5 $ bei passenden Tarifen',
 demo:'Solo en este dispositivo · No se comparte con otra persona|On this device only · Not shared with others|Sur cet appareil uniquement · Non partagée|Apenas neste dispositivo · Não compartilhada|Nur auf diesem Gerät · Nicht geteilt',
 wallet:'Tarjeta, Apple Pay o Google Pay si están disponibles en Stripe Checkout.|Card, Apple Pay or Google Pay when available at Stripe Checkout.|Carte, Apple Pay ou Google Pay si disponibles sur Stripe Checkout.|Cartão, Apple Pay ou Google Pay quando disponíveis no Stripe Checkout.|Karte, Apple Pay oder Google Pay je nach Verfügbarkeit bei Stripe Checkout.',
 gifts:'Propinas adicionales|Additional tips|Pourboires supplémentaires|Gorjetas adicionais|Weitere Trinkgelder',
 warning:'Si cancelas, las propinas anticipadas no se devuelven, incluso con tarifa de cancelación de $0. Si cancela el conductor se devuelven.|Prepaid tips are nonrefundable if you cancel, even with a $0 fee. Driver cancellations refund tips.|Si vous annulez, les pourboires ne sont pas remboursés, même sans frais. Remboursés si le chauffeur annule.|Se você cancelar, gorjetas não são reembolsadas, mesmo sem taxa. São devolvidas se o motorista cancelar.|Bei eigener Stornierung keine Trinkgelderstattung, auch ohne Gebühr. Bei Absage durch den Fahrer erfolgt die Erstattung.',
 repeat:'Puedes volver a dejar propina antes y después del viaje.|You may tip again before and after the ride.|Vous pouvez laisser plusieurs pourboires avant et après la course.|Pode dar gorjetas antes e depois da viagem.|Weitere Trinkgelder vor und nach der Fahrt möglich.'
 }
 const tr=(lang,k)=>msg[k]?.split('|')[Math.max(0,['es','en','fr','pt','de'].indexOf(lang))]||k
 function node(parent:HTMLElement,tag:string,title?:string,cls?:string){
 const e=document.createElement(tag) as Control
 if(title!=null)e.textContent=title
 if(cls)e.className=cls
 if(tag==='button')e.type='button'
 parent.append(e);return e
 }
 msg.local='Ver mi ubicación|Show my location|Voir ma position|Ver minha localização|Standort anzeigen'
 msg.hide='Ocultar ubicación|Hide my location|Masquer ma position|Ocultar localização|Standort ausblenden'
 let session=null
 function publish(root,id,rows){
  root.ridePins={id,rows}
  for(const m of document.querySelectorAll?.('.mapWrap')||[])if(m.rideId===id)m.drawPins?.(rows)
 }
 function stop(){
 if(!session)return
 const s=session;session=null;clearInterval(s.timer)
 if(s.watch!=null)navigator.geolocation.clearWatch(s.watch)
 if(!s.demo)s.work.catch(()=>{}).then(()=>s.api({stop:true})).catch(()=>{})
 s.clear?.();s.button.textContent=s.t(s.demo?'local':'share');s.note.textContent=s.demo?s.t('demo'):'';s.button.setAttribute('aria-pressed','false')
 }
 globalThis.addEventListener?.('pagehide',stop)
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden)stop()})
 function location(root,config,db){
 const {lang,api,side,demo,id}=config,t=k=>tr(lang,k)
 if(!db?.allowed){if(session?.id===id)stop();publish(root,id,[]);root.replaceChildren();root.room=null;root.hidden=!db;if(db)node(root,'small',t('window'));return}
 const sid=id+'/'+db.leg+'/'+db.phase
 if(session&&session.sid!==sid)stop()
 root.hidden=false
 if(!root.room||root.room.key!==sid+lang){
 root.replaceChildren()
 node(root,'b',t('where'))
 const note=node(root,'small',demo?t('demo'):'')
 const button=node(root,'button',t(demo?'local':'share'),'share44')
 const targets=node(root,'div')
 const room={clear:undefined as (()=>void)|undefined,watch:undefined as number|undefined,timer:undefined as ReturnType<typeof setInterval>|undefined,sid,id,button,note,t,api,demo,work:Promise.resolve(),key:sid+lang,targets}
 root.room=room;room.clear=()=>{if(root.room===room)show([])}
 button.onclick=()=>{
 if(session?.sid===sid){stop();return}
 if(!demo&&!confirm(t('prompt')))return
 stop();session=room
 button.textContent=t(demo?'hide':'stop');button.setAttribute('aria-pressed','true')
 if(!navigator.geolocation){stop();note.textContent=t('gps');return}
 const fail=()=>{if(session===room){stop();note.textContent=t('gps')}}
 let latest=null,last=0,sending=false
 const tick=()=>{
 if(session!==room||!root.isConnected||document.hidden){if(session===room)stop();return}
 if(!latest||sending||Date.now()-last<4900)return
 if(Date.now()-latest.timestamp>30000){fail();return}
 last=Date.now();sending=true
 const {longitude,latitude,accuracy}=latest.coords
 if(demo){sending=false;show([{x:longitude,y:latitude,side,seen:Date.now(),accuracy:Math.ceil(accuracy)}]);return}
 room.work=api({share:true,phase:db.phase,leg:db.leg,xy:[longitude,latitude],accuracy}).then(x=>{
 if(session!==room)return
 if(!x.allowed)return stop()
 note.textContent=t('live');show(x.list||[],x.now)
 }).catch(fail).finally(()=>{sending=false})
 }
 room.watch=navigator.geolocation.watchPosition(p=>{latest=p;tick()},fail,{enableHighAccuracy:true,maximumAge:5000,timeout:25000})
 room.timer=setInterval(tick,5000)
 }
 if(session?.sid===sid&&session!==room)stop()
 }
 function show(rows,now=Date.now()){
 const current=root.room
 if(!current||current.sid!==sid)return
 const box=current.targets
 clearTimeout(current.expiry)
 const valid=(rows||[]).filter(p=>p.seen>now-45000)
 const key=valid.map(p=>p.side+p.seen).join()
 if(box.dataset.key!==key){
  box.dataset.key=key;box.replaceChildren()
  publish(root,id,valid)
  if(!key)node(box,'small',t('offline'))
  for(const p of valid){
   const label=t(p.side)+' · ±'+p.accuracy+' m'
   if(demo){node(box,'small',label);continue}
   const a=node(box,'a',label+' ↗');a.href=RideMaps.query([p.x,p.y]);a.target='_blank';a.rel='noopener noreferrer'
  }
 }
 if(!key)return
 const ttl=Math.max(50,45000+Math.min(...valid.map(p=>p.seen))-now)
 current.expiry=setTimeout(()=>{if(root.isConnected&&root.room===current)show(valid,now+ttl)},ttl)
 }
 if(!demo||session!==root.room)show(db.list,db.now)
 }
 function rating(root,lang,driver,record,save){
 const t=k=>tr(lang,k)
 if(root.dataset.lang===lang)return
 root.dataset.lang=lang;root.replaceChildren()
 node(root,'b',driver?'Valorar al pasajero · privado':t('stars'))
 const line=node(root,'div',null,'rating44'),buttons=[]
 let score=(driver?record.driverScore:record.passengerScore)||0
 const pick=n=>{score=n;buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i<score)));saveButton.disabled=!score}
 for(let i=1;i<=5;i++){const b=node(line,'button','★');b.setAttribute('aria-label',i+' / 5');b.onclick=()=>pick(i);buttons.push(b)}
 const area=node(root,'textarea');area.maxLength=450;area.rows=3;area.placeholder=driver?'Comportamiento y notas privadas':t('advice')
 area.value=(driver?record.behavior:record.comment)||''
 const saveButton=node(root,'button',t('save')),note=node(root,'small')
 pick(score)
 saveButton.onclick=async()=>{saveButton.disabled=true;try{await save({stars:score,text:area.value});note.textContent=t('saved')}catch{note.textContent=t('failure')}finally{saveButton.disabled=false}}
 }
 return {location,stop,rating,tr}
})()
