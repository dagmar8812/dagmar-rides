// Booking sounds are synthesized locally. Notifications never carry a private link.
globalThis.RideAlerts=(()=>{
 const copy={
  title:'Avisos de viaje|Ride alerts|Alertes de trajet|Alertas de viagem|Fahrtmeldungen',
  request:'Nueva solicitud|New ride request|Nouvelle demande|Nova solicitação|Neue Fahrtanfrage',
  sent:'Solicitud enviada|Request sent|Demande envoyée|Solicitação enviada|Anfrage gesendet',
  approved:'Solicitud aprobada|Request approved|Demande approuvée|Solicitação aprovada|Anfrage genehmigt',
  offer:'Tu tarifa está lista|Your fare is ready|Votre tarif est prêt|Sua tarifa está pronta|Dein Fahrpreis ist da',
  review:'Revisar solicitud|Review request|Voir la demande|Revisar solicitação|Anfrage prüfen',
  details:'Ver detalles|View details|Voir les détails|Ver detalhes|Details anzeigen',
  pending:'En revisión|Under review|En cours d’examen|Em análise|In Prüfung',
  due:'Pendiente de pago|Payment pending|Paiement en attente|Pagamento pendente|Zahlung ausstehend',
  view:'Revisar tarifa|Review fare|Voir le tarif|Ver tarifa|Preis ansehen',
  close:'Cerrar|Close|Fermer|Fechar|Schließen',
  sound:'Sonido|Sound|Son|Som|Ton',
  on:'Activado|On|Activé|Ativado|Ein',
  off:'Silenciado|Muted|En sourdine|Silenciado|Stumm',
  activate:'Activar sonido|Enable sound|Activer le son|Ativar som|Ton aktivieren',
  mute:'Silenciar|Mute|Couper le son|Silenciar|Stummschalten',
  unlock:'Toca para activar el sonido|Tap to enable sound|Touchez pour activer le son|Toque para ativar o som|Tippen für Ton',
  blocked:'Audio no disponible. Los avisos visuales siguen activos.|Sound unavailable. Visual alerts are still on.|Son indisponible. Les alertes visuelles restent actives.|Som indisponível. Os alertas visuais continuam ativos.|Ton nicht verfügbar. Hinweise bleiben sichtbar.',
  tests:'Probar avisos|Test alerts|Tester les alertes|Testar alertas|Meldungen testen',
  test:'Prueba|Test|Test|Teste|Test',
  hint:'Mantén la página abierta y el volumen multimedia activo. Los avisos visuales funcionan también en silencio.|Keep this page open and media volume up. Visual alerts also work when muted.|Gardez la page ouverte et le volume actif. Les alertes restent visibles en mode silencieux.|Mantenha a página aberta e o volume de mídia ligado. Os avisos visuais funcionam sem som.|Seite geöffnet lassen und Medienlautstärke aufdrehen. Hinweise erscheinen auch ohne Ton.',
  share:'Compartir aviso|Share alert|Partager l’avis|Compartilhar aviso|Meldung teilen',
  shareHint:'Elige Mensajes o Mail y confirma el envío. Solo se incluye la referencia y el estado.|Choose Messages or Mail and confirm. Only the reference and status are included.|Choisissez Messages ou Mail et confirmez. Seuls la référence et le statut sont inclus.|Escolha Mensagens ou Mail e confirme. Apenas a referência e o status são incluídos.|Nachrichten oder Mail wählen und bestätigen. Nur Referenz und Status werden geteilt.',
  copy:'Copiar aviso|Copy alert|Copier l’avis|Copiar aviso|Meldung kopieren',
  copied:'Aviso copiado|Alert copied|Avis copié|Aviso copiado|Meldung kopiert',
  driverText:'Solicitud pendiente de revisión en Dagmar Driver.|Ride request awaiting review in Dagmar Driver.|Demande à examiner dans Dagmar Driver.|Pedido em análise no Dagmar Driver.|Offene Anfrage in Dagmar Driver.',
  clientText:'Tarifa aprobada. Revisa tu enlace privado para pagar y confirmar el viaje.|Fare approved. Use your private link to pay and confirm the ride.|Tarif approuvé. Utilisez votre lien privé pour payer et confirmer.|Tarifa aprovada. Use seu link privado para pagar e confirmar.|Fahrpreis genehmigt. Über deinen privaten Link bezahlen und bestätigen.'
 }
 const svg=path=>'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
 const bell=svg('M18 9a6 6 0 1 0-12 0c0 6-2.5 6.3-2.5 8h17C20.5 15.3 18 15 18 9M10 20a2.3 2.3 0 0 0 4 0')
 const check=svg('M20 12a8 8 0 1 1-8-8M9 11l3 3 9-10')
 const close=svg('M6 6l12 12M18 6L6 18')
 let instance
 function init({role,selector,demo,open,current}){
  if(instance)return
  const driver=role==='driver',el=RideSuite.el
  const tr=key=>copy[key].split('|')[Math.max(0,RideSuite.langs.indexOf(selector.value))]
  const pref='rides.alerts.'+role, viewed='rides.notified.'+role
  let muted=false,ctx,failed=false,active=null,timer,queue=[],seen=[]
  try{muted=localStorage.getItem(pref)==='off'}catch{}
  try{const keys=JSON.parse(sessionStorage.getItem(viewed)||'[]');if(Array.isArray(keys))seen=keys.slice(-80)}catch{}
  const tools=document.querySelector<HTMLElement>('.tools48')
  const trigger=el(tools,'button','',settings);trigger.id='alerts51';trigger.innerHTML=bell;trigger.setAttribute('aria-haspopup','dialog');tools.prepend(trigger)
  const modal=el(document.body,'dialog','',null,'sheet48 alertsSheet51');modal.id='alertSettings51'
  const card=el(document.body,'aside','',null,'ridePop51');card.id='ridePop51';card.hidden=true
  const glyph=el(card,'div','',null,'glyph51'),body=el(card,'div','',null,'text51')
  const label=el(body,'small'),heading=el(body,'strong'),info=el(body,'span')
  const go=el(body,'button','',()=>{const x=active;dismiss();if(x&&!x.test)open(x)},'action51')
  const x=el(card,'button','',dismiss,'dismiss51');x.innerHTML=close
  const live=el(document.body,'div','',null,'live51');live.setAttribute('role','status');live.setAttribute('aria-live','polite');live.setAttribute('aria-atomic','true')
  function state(){
   const key=muted?'off':failed?'blocked':ctx?.state==='running'?'on':'unlock'
   trigger.dataset.sound=key
   trigger.title=tr('title')+' · '+tr(key)
   trigger.setAttribute('aria-label',trigger.title)
   const status=modal.querySelector('#audioState51')
   if(status)status.textContent=tr(key)
   const button=modal.querySelector('.switch51')
   if(button){
    button.setAttribute('aria-pressed',String(key==='on'));button.textContent=tr(key==='on'?'mute':'activate')
   }
  }
  function arm(){
   if(muted||ctx?.state==='running')return
   try{
    const AC=globalThis.AudioContext||globalThis.webkitAudioContext
    if(!ctx||ctx.state==='closed'){
     ctx=new AC()
     ctx.onstatechange=state
    }
    failed=false
    Promise.resolve(ctx.resume()).then(state,()=>{failed=true;state()})
   }catch{failed=true;state()}
  }
  // Resume inside a trusted gesture, never on page load or during background polling.
  const unlock=e=>{if(e.isTrusted&&!muted&&ctx?.state!=='running')arm()}
  for(const key of ['click','touchend','keydown'])document.addEventListener(key,unlock,{capture:true,passive:true})
  function chime(kind:string){
   if(muted||!ctx||ctx.state!=='running')return false
   const tones=kind==='request'||kind==='sent'?[659.26,880]:[523.25,659.26,783.99]
   try{
    const start=ctx.currentTime+.015
    for(const [i,hz] of tones.entries()){
     const t=start+i*(tones.length===2 ? .185 : .115)
     for(const [factor,level,decay] of [[1,.13,.57],[2,.019,.31]]){
      const osc=ctx.createOscillator(),gain=ctx.createGain()
      osc.type='sine';osc.frequency.setValueAtTime(hz*factor,t)
      gain.gain.setValueAtTime(.0001,t)
      gain.gain.exponentialRampToValueAtTime(level,t+.015)
      gain.gain.exponentialRampToValueAtTime(.0001,t+decay)
      osc.connect(gain);gain.connect(ctx.destination);osc.start(t);osc.stop(t+decay+.025)
      osc.onended=()=>{osc.disconnect();gain.disconnect()}
     }
    }
    return true
   }catch{failed=true;state();return false}
  }
  function setMuted(value:boolean){
   muted=value;failed=false
   try{localStorage.setItem(pref,muted?'off':'on')}catch{}
   if(!muted)arm()
   state()
  }
  addEventListener('storage',e=>{if(e.key===pref){muted=e.newValue==='off';state()}})
  function settings(){
   modal.replaceChildren();modal.setAttribute('aria-label',tr('title'))
   const top=el(modal,'div','',null,'head48')
   el(top,'strong',tr('title'))
   const b=el(top,'button','',()=>modal.close());b.innerHTML=close;b.setAttribute('aria-label',tr('close'))
   const line=el(modal,'div','',null,'channel51'),left=el(line,'div')
   el(left,'strong',tr('sound'));el(left,'small').id='audioState51'
   el(line,'button','',()=>{
    const off=!muted&&ctx?.state==='running'
    setMuted(off)
    if(!off)sample(driver?'request':'offer',false)
   },'switch51')
   state()
   el(modal,'p',tr('hint'))
   el(modal,'strong',tr('tests'))
   for(const type of driver?['request','approved']:['sent','offer']){
    const t=el(modal,'button','',()=>sample(type,true),'preview51')
    t.dataset.tone=type
    t.innerHTML=svg('M7 4v16l13-8z')
    el(t,'span',tr(type))
   }
   const row=current?.()
   if(row&&row.reference){
    const share=el(modal,'div','',null,'share51')
    const title=tr('share')+' · '+row.reference.toUpperCase()
    const text=(demo?'DEMO · ':'')+'Dagmar Rides · '+row.reference.toUpperCase()+'\n'+tr(driver?'clientText':'driverText')
    el(share,'strong',title)
    if(navigator.share)el(share,'p',tr('shareHint'))
    const status=el(share,'small');status.setAttribute('role','status')
    async function copyAlert(){
     try{await navigator.clipboard.writeText(text);status.textContent=tr('copied')}
     catch{status.textContent=text}
    }
    const action=el(share,'button',tr(navigator.share?'share':'copy'),async()=>{
     if(!navigator.share)return copyAlert()
     try{await navigator.share({title:'Dagmar Rides',text})}
     catch(err){if(err.name!=='AbortError')await copyAlert()}
    },'preview51')
    action.id='shareAlert51'
   }
   if(!modal.open)modal.showModal()
  }
  function sample(type,popup){
   if(popup&&active)dismiss()
   const previewMuted=muted
   if(!previewMuted)arm()
   if(popup)modal.close()
   const play=()=>{
    if(popup)post({kind:type,test:true})
    else chime(type)
   }
   if(!previewMuted&&ctx?.state==='suspended')ctx.resume().then(play,play)
   else play()
  }
  function describe(){
   const ev=active
   if(!ev)return
   const approved=['offer','approved'].includes(ev.kind)
   const price=Number.isSafeInteger(ev.cents)&&ev.cents>0?new Intl.NumberFormat(selector.value,{style:'currency',currency:'USD'}).format(ev.cents/100):''
   label.textContent=[ev.test?tr('test').toUpperCase():demo?'DEMO':'',driver?'DAGMAR DRIVER':'DAGMAR RIDES',ev.ref?.toUpperCase()].filter(Boolean).join(' · ')
   heading.textContent=tr(ev.kind)
   info.textContent=[price,tr(approved?'due':'pending')].filter(Boolean).join(' · ')
   glyph.innerHTML=approved?check:bell
   go.hidden=!!ev.test;go.textContent=tr(ev.kind==='request'?'review':ev.kind==='offer'?'view':'details')+'  →'
   x.setAttribute('aria-label',tr('close'));card.setAttribute('aria-label',tr(ev.kind))
   card.dataset.kind=ev.kind
   card.dataset.test=ev.test?'1':'0'
   live.textContent=[label.textContent,heading.textContent,info.textContent].join('. ')
  }
  function tick(ms=active?.test?3800:9500){
   clearTimeout(timer)
   if(active&&!document.hidden&&!card.matches(':focus-within'))timer=setTimeout(dismiss,ms)
  }
  function drain(){
   if(active||!queue.length||document.hidden||document.querySelector('dialog[open]'))return
   active=queue.shift()
   describe();card.hidden=false
   if(!active.played)active.played=chime(active.kind)
   tick()
  }
  function dismiss(){
   clearTimeout(timer);card.hidden=true;active=null;live.textContent=''
   setTimeout(drain,120)
  }
  function post(ev){
   if(!ev.test){
    const key=ev.kind+'-'+ev.id
    if(seen.includes(key))return
    seen=[...seen.slice(-79),key]
    try{sessionStorage.setItem(viewed,JSON.stringify(seen))}catch{}
    queue=queue.filter(x=>!x.test&&x.id!==ev.id)
    if(active&&(active.test||active.id===ev.id))dismiss()
   }
   if(document.hidden&&ctx?.state==='running')ev.played=chime(ev.kind)
   queue.push(ev);drain()
  }
  function prune(valid){
   queue=queue.filter(e=>e.test||valid(e))
   if(active&&!active.test&&!valid(active))dismiss()
  }
  card.addEventListener('focusin',()=>clearTimeout(timer))
  card.addEventListener('focusout',()=>setTimeout(()=>tick(4500),50))
  card.onpointerenter=e=>{if(e.pointerType==='mouse')clearTimeout(timer)}
  card.onpointerleave=()=>tick(5000)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else if(active)tick();else drain()})
  document.addEventListener('close',()=>setTimeout(drain,20),true)
  document.addEventListener('keydown',e=>{if(active&&e.key==='Escape'&&!document.querySelector('dialog[open]')){e.preventDefault();dismiss()}},true)
  selector.addEventListener('change',()=>{state();describe()})
  state()
  instance={post,prune}
 }
 return {init,post:event=>instance?.post(event),prune:test=>instance?.prune(test)}
})()
