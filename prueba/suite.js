globalThis.RideSuite=(()=>{
 const langs=['es','en','fr','pt','de'],names=['Español','English','Français','Português','Deutsch']
 const flags=['🇪🇸','🇺🇸','🇫🇷','🇧🇷','🇩🇪']
 // Inline flags render even where the OS font substitutes a two-letter code.
 const flag=i=>'<svg aria-hidden="true" width="21" height="15" viewBox="0 0 30 20" style="border-radius:3px;vertical-align:middle;margin-right:4px">'+[
 '<rect width="30" height="20" fill="#c9233a"/><path fill="#ffcf27" d="M0 5h30v10H0z"/><path fill="#ae253a" d="M8 8h4v4l-2 1-2-1z"/>',
 '<rect width="30" height="20" fill="#fff"/><path stroke="#bd304a" stroke-width="1.55" d="M0 1h30M0 4h30M0 7h30M0 10h30M0 13h30M0 16h30M0 19h30"/><path fill="#243565" d="M0 0h14v11H0z"/><path stroke="white" stroke-dasharray="1 2" d="M2 2h11M2 5h11M2 8h11"/>',
 '<rect width="30" height="20" fill="#fff"/><path fill="#204998" d="M0 0h10v20H0z"/><path fill="#e4424a" d="M20 0h10v20H20z"/>',
 '<rect width="30" height="20" fill="#159358"/><path fill="#ffdc3f" d="M2 10 15 2l13 8-13 8z"/><circle cx="15" cy="10" r="4.5" fill="#243c8b"/><path stroke="white" fill="none" d="M11 9q5 0 8 3"/>',
 '<rect width="30" height="20" fill="#db3544"/><path d="M0 0h30v7H0z"/><path fill="#ffd32c" d="M0 13h30v7H0z"/>'
 ][i]+'</svg>'
 const lines={
 book:'Reservar viaje|Book a ride|Réserver|Reservar viagem|Fahrt buchen',
 mine:'Mis reservas|My reservations|Mes réservations|Minhas reservas|Meine Buchungen',
 pending:'Solicitudes pendientes|Pending requests|Demandes en attente|Pedidos pendentes|Offene Anfragen',
 events:'Eventos y cruceros|Events and cruises|Événements et croisières|Eventos e cruzeiros|Events und Kreuzfahrten',
 contact:'Contacto|Contact us|Contact|Contato|Kontakt',
  install:'Instalar app|Install app|Installer|Instalar app|App installieren',
  installed:'Ya está instalada|Already installed|Déjà installée|Já instalado|Bereits installiert',
  ios:'Safari → Compartir → Añadir a pantalla de inicio|Safari → Share → Add to Home Screen|Safari → Partager → Sur l’écran d’accueil|Safari → Compartilhar → Adicionar à Tela de Início|Safari → Teilen → Zum Home-Bildschirm',
  mac:'Safari → Archivo → Añadir al Dock|Safari → File → Add to Dock|Safari → Fichier → Ajouter au Dock|Safari → Arquivo → Adicionar ao Dock|Safari → Ablage → Zum Dock hinzufügen',
  other:'Chrome / Edge → ⋮ → Instalar aplicación o añadir a pantalla de inicio|Chrome / Edge → ⋮ → Install app or Add to Home Screen|Chrome / Edge → ⋮ → Installer ou Ajouter à l’écran d’accueil|Chrome / Edge → ⋮ → Instalar ou Adicionar à Tela de Início|Chrome / Edge → ⋮ → App installieren oder Zum Startbildschirm',
  close:'Cerrar|Close|Fermer|Fechar|Schließen',
  pay:'Mis pagos|My payments|Mes paiements|Pagamentos|Zahlungen',
  menu:'Menú|Menu|Menu|Menu|Menü',language:'Idioma|Language|Langue|Idioma|Sprache'
 }
 let prompt
 globalThis.addEventListener?.('beforeinstallprompt',e=>{e.preventDefault();prompt=e})
 globalThis.addEventListener?.('appinstalled',()=>{prompt=null})
 function el(p            ,tag       ,txt        ,fn                 ,cls=''){
 const b=document.createElement(tag)           ;if(txt)b.textContent=txt
 if(tag==='button'){b.type='button';b.onclick=typeof fn==="function"?()=>fn():null}
 b.className=cls;p.append(b);return b
 }
 function support57(sel        ,role       ,api       ){
 const driver=role==='driver',ride=role==='ride',demo=!api
 const text=(s       )=>{const a=s.split('|');return a[langs.indexOf(sel.value)]||a[1]||a[0]}
 const node=(id       )=>document.getElementById(id)           
 const svg=(kind       )=>{
  const paths={call:'M6 3H3C1 12 12 23 21 21V17L16 14L13 16Q9 14 8 10L10 8L7 3Z',email:'M3 5H21V19H3ZM3 6L12 13L21 6',sms:'M3 4H21V17H10L5 21V17H3ZM7 9H17M7 13H13',save:'M12 3V15M7 10L12 15L17 10M4 15V20H20V15'}
  return kind==='wa'?'<svg fill="#25D366" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>WhatsApp</title><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>':'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+paths[kind]+'"/></svg>'
 }
 const trigger=el(document.body,'button','',()=>open57(driver),'ask57');trigger.id='ask57'
 const dock=driver?node('app'):ride?node('contact'):document.querySelector('footer')
 if(driver)node('app').querySelector('.intro').after(trigger)
 else if(ride){
  node('contact').querySelector('.contacts').after(trigger)
  for(const id of ['home','ride']){
   const b=el(node(id),'button','',()=>open57(false),'help57')
   if(id==='ride')node('events54').after(b)
  }
 }else{
  const phone=dock.querySelector                   ('a[href^="tel:"]')
  if(phone){
   const bin=el(dock,'div',null,null,'reach57');dock.prepend(bin)
   const sms=el(bin,'a');sms.href=phone.href.replace('tel:','sms:');bin.prepend(phone);bin.append(trigger)
  }
 }
 const sheet=el(document.body,'dialog',null,null,'sheet48 support57');sheet.id='help57'
 const head=el(sheet,'div',null,null,'head48'),title=el(head,'strong','Dagmar Rides')
 const sound=el(head,'button','♪',()=>{audible=!audible;sound.setAttribute('aria-pressed',String(audible));if(audible)ping()})
 const close=el(head,'button','×',()=>sheet.close())
 const tabs=el(sheet,'div',null,null,'switch57')
 const faq=el(tabs,'button','',()=>open57(false)),human=el(tabs,'button','',()=>open57(true))
 sheet.setAttribute('aria-label','Dagmar Rides · Chat');if(driver)tabs.hidden=true
 const status=el(sheet,'small');status.setAttribute('role','status')
 const rooms=document.createElement('select');rooms.hidden=true;rooms.setAttribute('aria-label','Chat');sheet.append(rooms)
 const log=el(sheet,'div',null,null,'log57');log.setAttribute('role','log')
 const chips=el(sheet,'div',null,null,'chips57')
 const form=el(sheet,'form'),input=el(form,'input'),submit=el(form,'button','➜')
 input.maxLength=600;input.autocomplete='off';submit.type='submit'
 const toast=el(document.body,'button','',()=>open57(true),'toast57');toast.hidden=true;toast.setAttribute('role','status')
 let audible=true,audio             ,live=driver,room='',cursor=0,previous='',loading=false,generation=0,unread=0,noticeTimer=0
 const side=driver?'driver':'client'

 function unlock(){try{if(audible){audio??=new AudioContext();void audio.resume().catch(()=>{})}}catch{}}
 document.addEventListener('pointerdown',unlock,{once:true})
 function ping(){
  if(!audible)return
  unlock()
  if(!audio)return
  for(const [n,f] of [587,880].entries()){
   const o=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+n*.115
   o.frequency.value=f;gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.095,t+.015);gain.gain.exponentialRampToValueAtTime(.001,t+.26)
   o.connect(gain);gain.connect(audio.destination);o.start(t);o.stop(t+.28)
  }
 }
 const caption=()=>text('Mensaje nuevo|New message|Nouveau message|Nova mensagem|Neue Nachricht')
 function notify57(){
  ping();toast.textContent='●  '+caption()+'  ·  Dagmar Rides';toast.hidden=false
  clearTimeout(noticeTimer);noticeTimer=window.setTimeout(()=>toast.hidden=true,5000)
  if(!document.title.startsWith('● '))document.title='● '+document.title
 }
 function labels(){
  const call=text('Llamar|Call|Appeler|Ligar|Anrufen'),mail=text('Correo|Email|E-mail|E-mail|E-Mail')
  if(ride){
   const items=dock.querySelectorAll                   ('.contacts a')
   items.forEach((a,i)=>{a.removeAttribute('data-t');a.innerHTML=svg(['wa','call','email','save'][i]);el(a,'span',['WhatsApp',call,mail,text('Guardar contacto|Save contact|Enregistrer|Salvar contato|Kontakt speichern')][i])})
   document.querySelectorAll('.help57').forEach(b=>b.textContent='✦  '+text('¿Necesitas ayuda con tu viaje?|Need help with your ride?|Besoin d’aide ?|Precisa de ajuda?|Hilfe zur Fahrt?'))
  }else if(!driver){
   dock.querySelectorAll                   ('.reach57 a').forEach((a,i)=>{a.innerHTML=svg(i?'sms':'call');el(a,'span',i?'SMS':call)})
  }
  trigger.innerHTML=svg('sms');el(trigger,'span',driver?'Chat':text('Ayuda y chat|Help & chat|Aide et chat|Ajuda e chat|Hilfe & Chat'))
  if(unread)el(trigger,'b',String(unread))
  trigger.setAttribute('aria-haspopup','dialog')
  faq.textContent=text('Asistente|Assistant|Assistant|Assistente|Assistent')
  human.textContent=text('Chat con Dagmar|Chat with Dagmar|Chat avec Dagmar|Chat com Dagmar|Chat mit Dagmar')
  close.setAttribute('aria-label',text('Cerrar|Close|Fermer|Fechar|Schließen'))
  sound.setAttribute('aria-label',text('Sonido|Sound|Son|Som|Ton'));sound.setAttribute('aria-pressed',String(audible))
  input.placeholder=text('Escribe un mensaje|Type a message|Votre message|Escreva uma mensagem|Nachricht schreiben')
  input.setAttribute('aria-label',input.placeholder);submit.setAttribute('aria-label',text('Enviar|Send|Envoyer|Enviar|Senden'))
 }
 const answers=[
 ['Reservar|Booking|Réserver|Reservar|Buchen','reserva reservar viaje pedir solicitud programar agendar book ride schedule solicitud pendiente pending confirmacion aprobar','En Viaje indica origen, destino y hora de Houston. Revisa la tarifa y envía la solicitud. Una solicitud pendiente aún no confirma la reserva.|Enter pickup, destination and Houston time under Book a Ride. Review your fare and submit. A pending request is not yet confirmed.'],
 ['Costo|Fare|Prix|Preço|Preis','precio cuanto cobran cuesta costo tarifa cotizar fare price cost quote tolls peajes','En Viaje completa la ruta y el horario para ver una estimación. Revisa la tarifa aprobada antes de pagar.|Enter your route and time for an estimate. Check the approved fare before paying.'],
 ['Aeropuerto|Airport|Aéroport|Aeroporto|Flughafen','aeropuerto terminal vuelo avion retraso iah hou hobby flight airport bush george','Elige IAH o Hobby en Inicio. Añade la aerolínea, vuelo y terminal en la reserva. Si cambia tu vuelo, avisa a Dagmar por chat.|Choose IAH or Hobby on Home. Include flight and terminal details. Message Dagmar about delays.'],
 ['Cruceros|Cruises|Croisières|Cruzeiros|Kreuzfahrten','puerto crucero barco galveston eventos agenda calendario cruise port ship','Elige Galveston en Inicio. Consulta Eventos y cruceros en Viaje y confirma tu terminal con la naviera.|Choose Galveston on Home. Check Events & cruises and confirm your terminal with the cruise line.'],
 ['Equipaje|Luggage|Bagages|Bagagem|Gepäck','equipaje maletas plazas cuantos pasajeros capacidad carro auto vehiculo luggage bags car seats passengers toyota','Viajas en una Grand Highlander Limited. Indica pasajeros y maletas. Consulta antes de reservar si llevas equipaje grande o necesitas una silla infantil.|You ride in a Grand Highlander Limited. Enter your party and bags. Ask first about oversized items or child seats.'],
 ['Pagos|Payments|Paiement|Pagamentos|Zahlung','pagar cobro tarjeta apple pay stripe credito payment pay authorization cargo','Abre tu reserva para pagar la tarifa aprobada. Los métodos disponibles aparecen antes de confirmar. La demo no procesa tarifas reales.|Pay the approved fare in your reservation. Available methods appear before confirmation. Demo fares are simulated.'],
 ['Propinas|Tips|Pourboire|Gorjeta|Trinkgeld','tips propina propinas venmo zelle cash porcentaje paypal','La propina es opcional. En Pagos elige dólares o porcentaje. Revisa destinatario e importe en la app externa. Una propina no paga la tarifa.|Tips are optional. Choose dollars or a percentage under Payments. Verify the recipient and amount. A tip does not pay the fare.'],
 ['Cancelar|Cancel|Annuler|Cancelar|Stornieren','cancelar cancelacion retirar reembolso cambiar hora devolucion cancel refund change','Abre el enlace privado del viaje y revisa los cargos antes de cancelar. Para cambios, consulta a Dagmar. Un mensaje no cambia tu reserva.|Open the private trip link and review charges before cancelling. Ask Dagmar about changes. A message does not change your booking.'],
 ['Club|Club','club puntos descuento recompensas loyalty rewards points','Un viaje completado y pagado suma un punto. Cinco puntos permiten ahorrar $5 en tarifas elegibles. Consulta Club con tu cuenta.|Earn one point per completed paid ride. Five points can save $5 on eligible fares. Check Club in your account.'],
 ['Mi cuenta|My account|Mon compte|Minha conta|Konto','login passkey acceso cuenta contraseña registro iniciar sesion account password face id touch','Desde Inicio verifica tu correo, completa tu perfil y crea una passkey si tu dispositivo la admite. Nunca compartas códigos en el chat.|Verify your email on Home, finish your profile and optionally add a passkey. Never share sign-in codes in chat.'],
 ['Mis reservas|My rides|Mes trajets|Viagens|Fahrten','historial encontrar enlace ver mis reservas estado pendientes seguimiento track status history link','Ve a Pagos → Mis reservas o abre tu enlace privado. Para ver una solicitud sin aprobar, toca Ver solicitudes. Guarda el enlace para volver al viaje.|Go to Payments → My reservations or open your private link. Use View requests for pending trips. Keep your link private.'],
 ['Ayuda|Support','hablar persona dagmar humano conductor ayuda directo contacto chat driver agent human','Pulsa Chat con Dagmar para escribir al conductor. Puede tardar en responder si está conduciendo.|Choose Chat with Dagmar to reach the driver. Replies may take time while driving.']
 ]
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(w=>w.length>2&&!['como','donde','para','con','por','que','una','los','las','del','the','can','how','and','hay','quiero'].includes(w))
 const words=answers.map(([topic,keys])=>normalize(topic+' '+keys))
 function respond(q       ){
  const tokens=normalize(q.replace(/(apple|cash)\s+app/ig,'cash'))
  if(tokens.some(t=>['humano','persona','dagmar','human','agent'].includes(t)))return text(answers[11][2])
  const hits=words.map((terms,i)=>({i,score:tokens.reduce((v,w)=>v+(terms.includes(w)?3:terms.some(t=>w.length>4&&w.slice(0,5)===t.slice(0,5))?1:0),0)})).sort((a,b)=>b.score-a.score)
  return hits[0].score&&hits[0].score!==hits[1].score?text(answers[hits[0].i][2]):text('No tengo una respuesta segura. Elige un tema o pulsa Chat con Dagmar para preguntarle directamente.|I am unsure. Choose a topic or select Chat with Dagmar to ask the driver.')
 }
 function bubble(s,own=false){el(log,'p',s,null,own?'own57':'');log.scrollTop=log.scrollHeight}
 const demoRows=[]
 const channel=demo&&'BroadcastChannel'in window?new BroadcastChannel('dagmar.demo.chat57'):null
 function accept(m){
  if(driver&&node("app").hidden)return
  if(!m||!['driver','client'].includes(m.sender)||typeof m.message!=='string'||m.message.length>600)return
  demoRows.push(m);if(demoRows.length>60)demoRows.shift()
  if(m.sender!==side){if(!sheet.open||!live)unread++;notify57();labels()}
  if(sheet.open&&live)bubble(m.message,m.sender===side)
 }
 if(channel)channel.onmessage=e=>accept(e.data)
 const token=()=>ride?globalThis.riderUI52?.headers().Authorization:!driver?(globalThis       ).pass57?.():''
 const ready=()=>driver?!node('app').hidden:demo||!!token()
 async function sync(message        ){
  if(!ready()||demo||loading)return
  const old=generation,auth=token()
  loading=true
  try{
   const r=await fetch(api+(driver?'/manage':ride?'/rider/chat':'/chat'),{method:'POST',cache:'no-store',credentials:driver?'same-origin':'omit',redirect:'error',headers:{'Content-Type':'application/json',...(ride?{Authorization:auth}:{})},body:JSON.stringify({action:'chat',room,cursor,read:sheet.open&&live&&!document.hidden,message,access:!ride&&!driver?auth:undefined}),signal:AbortSignal.timeout(11000)})
   if(!r.ok)throw Error()
   const j=await r.json()
   if(old!==generation||auth!==token()||!ready())return
   if(j.error)throw Error()
   if(message&&live&&input.value.trim()===message)input.value=''
   if(driver){
    rooms.replaceChildren()
    for(const r of j.rooms)rooms.add(new Option(r.label+' · '+r.room.slice(2,10)+(r.unread?' ('+r.unread+')':''),r.room))
    rooms.hidden=!j.rooms.length||!live
    room=j.room;rooms.value=room
   }
   const count=driver?j.rooms.reduce((sum,r)=>sum+r.unread,0):j.messages.filter(m=>!m.seen&&m.sender!==side).length
   if(count>unread)notify57();if(!count)document.title=document.title.replace(/^● /,'')
   if(count!==unread){unread=count;labels()}
   if(sheet.open&&live){
    status.textContent=driver&&!room?text('Aún no hay conversaciones.|No conversations yet.'):text('Chat privado · No envíes claves ni datos bancarios.|Private chat · Never send passwords or bank details.')
    input.disabled=submit.disabled=driver&&!room
    const stamp=room+':'+j.messages.at(-1)?.seq
    if(stamp!==previous){
     log.replaceChildren();for(const m of j.messages)bubble(m.message,m.sender===side)
     previous=stamp;cursor=j.messages.at(-1)?.seq||0
    }
   }
  }catch{if(sheet.open&&live)status.textContent=text('No se pudo actualizar. Comprueba tu sesión y vuelve a intentar.|Could not refresh. Check your session and try again.')}
  finally{loading=false;if(old!==generation&&sheet.open&&live)void sync()}
 }
 rooms.onchange=()=>{room=rooms.value;input.disabled=submit.disabled=true;cursor=0;previous='';generation++;log.replaceChildren();input.value='';void sync()}
 function open57(chat        ){
  if(!sheet.open)sheet.showModal()
  document.title=document.title.replace(/^● /,'');toast.hidden=true;live=chat;previous='';log.replaceChildren();chips.replaceChildren();input.value='';rooms.hidden=true
  title.textContent=driver?'Chat · Driver':'Dagmar Rides'
  human.setAttribute('aria-pressed',String(live));faq.setAttribute('aria-pressed',String(!live))
  input.disabled=submit.disabled=false
  if(!live){
   status.textContent=text('Ayuda automática · Respuestas locales|Automated help · Local answers')
   bubble(text('¿Qué necesitas para tu viaje? Elige un tema o escribe tu pregunta.|How can I help? Pick a topic or type your question.'))
   for(const [topic,,reply] of (ride?answers:[...answers.slice(10,11),...answers.slice(5,8),...answers.slice(0,5),...answers.slice(8,10),answers[11]]))el(chips,'button',text(topic),()=>{bubble(text(topic),true);bubble(text(reply))})
   return
  }
  if(demo){
   unread=0;labels()
   status.textContent=channel?text('Demo · Solo entre pestañas de este navegador. No uses datos reales.|Demo · Same browser tabs only. Do not share real data.'):text('Demo local · Sin conexión con otras pestañas.|Local demo · No other tabs connected.')
   for(const m of demoRows)bubble(m.message,m.sender===side)
   el(chips,'a',driver?'Dagmar Rides ↗':'Dagmar Driver ↗').href=driver?'home.html':'driver.html'
   const a=chips.querySelector('a');a.target='_blank';a.rel='noopener'
  }else if(!ready()){
   status.textContent=ride?text('Entra en tu cuenta para escribir.|Sign in to send messages.'):text('Abre el enlace privado de tu viaje para escribir.|Open your private trip link to chat.')
   if(ride)el(chips,'button',text('Iniciar sesión|Sign in'),()=>{sheet.close();globalThis.riderUI52?.open()})
   input.disabled=submit.disabled=true
  }else{status.textContent='…';input.disabled=submit.disabled=true;void sync()}
 }
 form.onsubmit=e=>{
  e.preventDefault();const message=input.value.trim()
  if(!message||message.length>600)return
  if(!live){bubble(message,true);bubble(respond(message));input.value='';return}
  if(demo){const m={message,sender:side};accept(m);channel?.postMessage(m);input.value=''}
  else if(!loading)void sync(message)
  else status.textContent=text('Actualizando. Pulsa enviar otra vez.|Updating. Tap send again.')
 }
 sheet.onclose=()=>{log.replaceChildren();input.value='';previous=''}
 window.addEventListener('rider54',()=>{generation++;room=previous='';unread=cursor=0;sheet.close();labels()})
 sel.addEventListener('change',labels);labels()
 if(!demo)setInterval(()=>{if(ready()&&(!document.hidden||driver||sheet.open))void sync()},5000)
 }

 function init(sel        ,role       ,api       ){
 const header=document.querySelector('header'),index=()=>Math.max(0,langs.indexOf(sel.value)),tr=k=>lines[k].split('|')[index()]
 document.body.classList.add('suite48',role+'48')
 if(typeof matchMedia==='function'&&document.createElement('dialog').showModal)support57(sel,role,api)
 const tools=el(header,'div','','','tools48')
 const modal=el(document.body,'dialog','','','sheet48')
 function open(title){
 modal.replaceChildren();modal.setAttribute('aria-label',title)
 const bar=el(modal,'div','','','head48')
 el(bar,'strong',title);el(bar,'button','×',()=>modal.close()).ariaLabel=tr('close')
 modal.showModal();return modal
 }
 modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().x)modal.close()}
 function tool(text       ,fn            ,path        ){
 const b=el(tools,'button',text,fn)
 if(path)b.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
 return b
 }
 sel.classList.add('langNative48');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true')
 Array.from(sel.options).forEach(o=>{const i=langs.indexOf(o.value);if(i>=0){o.value=langs[i];o.textContent=flags[i]+' '+names[i]}})
 const language=tool('',()=>{
 open(tr('language'))
 langs.forEach((s,i)=>{const option=el(modal,'button','',()=>{
 modal.close();sel.value=s;sel.dispatchEvent(new Event('change',{bubbles:true}))
 },'item48'+(index()===i?' chosen48':''));option.innerHTML=flag(i)+' '+names[i]+(index()===i?'   ✓':'')})
 })
 const install=tool('',async()=>{
 if(prompt){const p=prompt;prompt=null;await p.prompt();await p.userChoice;return}
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1)
 const key=navigator.standalone||matchMedia('(display-mode: standalone)').matches?'installed':ios?'ios':/Mac/.test(navigator.platform)&&!navigator.userAgent.includes('Chrome')?'mac':'other'
 el(open(tr('install')),'p',tr(key))
 },'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4')
 install.id='install48'
 const nav=tool('',()=>{
 open('Dagmar')
 const local=/[/-]demo[.]html$/.test(location.pathname)?'./docs/':'./'
 const home=role==='ride'?local:api?'__RIDES_HOME__':local
 const link=(title,url)=>{const a=el(modal,'a',title+'  ↗',null,'item48');a.href=url;a.rel='noreferrer';a.onclick=()=>modal.close()}
 const privateBase=api?api+'/':local
 if(role==='ride'&&globalThis.riderUI52)el(modal,'button',riderUI52.label(),()=>{modal.close();riderUI52.open()},'item48')
 link('Dagmar Rides',home+'home.html')
 link(tr('book'),home+'bookaride.html')
 link(tr('pending'),privateBase+'pending.html?lang='+sel.value)
 link(tr('mine'),privateBase+'myreservations.html?lang='+sel.value)
 link(tr('pay'),home+'paymentmethods.html')
 link('Dagmar Club',role==='ride'?'home.html#club':home+'home.html#club')
 link(tr('contact'),home+'contactus.html')
 if(role!=='driver')link('Dagmar Driver'+(api?'':' · Demo'),privateBase+'driver.html')
 },'M4 7h16M4 12h12M4 17h16')
 function refresh(){
 language.innerHTML=flag(index())+' '+langs[index()].toUpperCase()
 for(const [b,k] of [[language,'language'],[install,'install'],[nav,'menu']]                      )b.setAttribute('aria-label',b.title=tr(k))
 }
 sel.addEventListener('change',()=>{if(role!=='driver')try{localStorage.setItem('dagmar_lang',sel.value)}catch{}refresh()});refresh()
 if(!api&&role!=='ride'&&'serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{})
 }
 return {init,el,langs}
})()
