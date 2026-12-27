
const $=(id       )=>document.getElementById(id)           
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
 function scenes58(){
  const profile=document.querySelector('#contact .profile')
  if(profile&&!profile.querySelector('.radio58'))profile.insertAdjacentHTML('beforeend',`<svg class="radio58" viewBox="0 0 140 104" aria-hidden="true">
   <g fill="none" stroke="#5deecf" stroke-width="2"><circle class="wave58" cx="68" cy="50" r="32"/><circle class="wave58 slow58" cx="68" cy="50" r="32"/></g>
   <g class="rise58"><path fill="#0c3453" d="M25 17h57a14 14 0 0 1 14 14v17a14 14 0 0 1-14 14H49L30 75V62A15 15 0 0 1 12 47V31A14 14 0 0 1 25 17"/><path d="M30 34h48M30 46h31" stroke="#a9eefc" stroke-linecap="round" stroke-width="4"/></g>
   <g class="reply58"><path fill="#47e8c5" d="M67 48h47a12 12 0 0 1 12 12v14a12 12 0 0 1-12 12v11L98 86H67a12 12 0 0 1-12-12V60a12 12 0 0 1 12-12"/><g fill="#062841"><circle cx="76" cy="67" r="4"/><circle cx="90" cy="67" r="4"/><circle cx="104" cy="67" r="4"/></g></g></svg>`)
  const box=document.getElementById('journey50')
  if(!box)return
  const paint=()=>{
   if(!box.firstElementChild||box.querySelector('.art58'))return
   const wait=location.pathname.endsWith('pending.html')
   if(!wait&&!location.pathname.endsWith('myreservations.html'))return
   const art=wait?`<g fill="none" stroke-linecap="round"><circle cx="70" cy="70" r="57" stroke="#ffd491" stroke-opacity=".3" stroke-dasharray="1 7" stroke-width="3"/><circle class="orbit58" cx="70" cy="70" r="57" stroke="#ffce7e" stroke-width="4" stroke-dasharray="85 274"/><circle cx="70" cy="70" r="45" fill="#182d42" stroke="#ffe5b3" stroke-width="3"/><path d="M70 32v5m0 66v5M32 70h5m66 0h5" stroke="#ffeac6" stroke-width="3"/><path d="M70 70L51 59" stroke="#fff" stroke-width="5"/><path class="hand58" d="M70 70V43" stroke="#ffbf66" stroke-width="4"/><circle cx="70" cy="70" r="4" fill="#ffce7e"/></g>`:
   `<g class="rise58"><rect x="20" y="26" width="99" height="93" rx="17" fill="#9cedff" opacity=".28" transform="rotate(10 70 70)"/><rect x="17" y="26" width="99" height="90" rx="16" fill="#d9f9fa"/><path fill="#35e5bf" d="M17 51V42a16 16 0 0 1 16-16h67a16 16 0 0 1 16 16v9Z"/><path stroke="#0b4862" stroke-linecap="round" stroke-width="7" d="M41 19v15m50-15v15"/><path d="M35 68h65m-65 16h65m-65 16h36" stroke="#6195aa" stroke-width="7" stroke-dasharray="9 9"/><circle cx="103" cy="100" r="27" fill="#07504e" stroke="#75ffe0" stroke-width="3"/><path class="check58" d="M90 99l9 9 17-18" fill="none" stroke="#76ffdc" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/></g>`
   box.dataset.art=wait?'clock':'calendar'
   box.insertAdjacentHTML('beforeend','<svg class="art58" viewBox="0 0 140 140" aria-hidden="true">'+art+'</svg>')
  }
  new MutationObserver(paint).observe(box,{childList:true});paint()
 }
 function support57(sel        ,role       ,api       ){
 const driver=role==='driver',ride=role==='ride',demo=!api
 const text=(s       )=>{const a=s.split('|');return a[langs.indexOf(sel.value)]||a[1]||a[0]}
 const node=(id       )=>document.getElementById(id)           
 const svg=(kind       )=>{
  const paths={call:'M6 3H3C1 12 12 23 21 21V17L16 14L13 16Q9 14 8 10L10 8L7 3Z',email:'M3 5H21V19H3ZM3 6L12 13L21 6',sms:'M3 4H21V17H10L5 21V17H3ZM7 9H17M7 13H13',save:'M12 3V15M7 10L12 15L17 10M4 15V20H20V15'}
  return kind==='wa'?'<svg fill="#25D366" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>WhatsApp</title><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>':'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+paths[kind]+'"/></svg>'
 }
 scenes58()
 let moved=false,drag=null,position=null
 const key58='rides-chat-position58'
 try{const p=JSON.parse(localStorage.getItem(key58));if(p&&Number.isFinite(p.x)&&Number.isFinite(p.y))position=p}catch{}
 const trigger=el(document.body,'button','',()=>{if(!moved)open57(driver||unread>0);moved=false},'ask57');trigger.id='ask57'
 const dock=driver?node('app'):ride?node('contact'):document.querySelector('footer')
 const clamp=(v       ,max       )=>Math.max(0,Math.min(v,max))
 function place(x        ,y        ){
  const maxX=Math.max(1,document.documentElement.clientWidth-72),maxY=Math.max(1,window.innerHeight-72)
  if(x!==undefined)position={x:clamp(x-8,maxX)/maxX,y:clamp(y-8,maxY)/maxY}
  if(!position)return
  trigger.style.left=8+clamp(position.x,1)*maxX+'px'
  trigger.style.top=8+clamp(position.y,1)*maxY+'px'
  trigger.style.right=trigger.style.bottom='auto'
 }
 const save=()=>{try{localStorage.setItem(key58,JSON.stringify(position))}catch{}}
 trigger.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return
  const r=trigger.getBoundingClientRect()
  moved=false;drag={x:e.clientX,y:e.clientY,dx:e.clientX-r.left,dy:e.clientY-r.top,id:e.pointerId}
  trigger.setPointerCapture(e.pointerId)
 }
 trigger.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(!moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
  moved=true;trigger.classList.add('moving58');place(e.clientX-drag.dx,e.clientY-drag.dy)
 }
 trigger.onlostpointercapture=()=>{drag=null;trigger.classList.remove('moving58');if(moved)save()}
 trigger.onkeydown=e=>{
  moved=false
  if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault()
  const r=trigger.getBoundingClientRect()
  place(r.left+({ArrowLeft:-24,ArrowRight:24}[e.key]||0),r.top+({ArrowUp:-24,ArrowDown:24}[e.key]||0));save()
 }
 window.addEventListener('resize',()=>place());place()
 if(!driver&&!ride){
  const phone=dock.querySelector                   ('a[href^="tel:"]')
  if(phone){
   const bin=el(dock,'div',null,null,'reach57');dock.prepend(bin)
   const sms=el(bin,'a');sms.href=phone.href.replace('tel:','sms:');bin.prepend(phone)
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

  }else if(!driver){
   dock.querySelectorAll                   ('.reach57 a').forEach((a,i)=>{a.innerHTML=svg(i?'sms':'call');el(a,'span',i?'SMS':call)})
  }
  trigger.innerHTML='<svg viewBox="0 0 32 32" width="30" height="30" fill="none" aria-hidden="true"><path d="M5 22A12.5 12.5 0 1 1 12 28L4 30Z" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/><g fill="currentColor"><circle cx="11" cy="16" r="1.7"/><circle cx="16.5" cy="16" r="1.7"/><circle cx="22" cy="16" r="1.7"/></g></svg>'
  trigger.title=driver?'Chat':text('Ayuda y chat · Arrastra para mover|Help & chat · Drag to move|Aide et chat · Déplacer|Ajuda e chat · Arraste|Hilfe & Chat · Verschieben')
  trigger.setAttribute('aria-label',trigger.title+(unread?' ('+unread+')':''))
  trigger.setAttribute('aria-controls','help57')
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
  if(m?.sender===(driver?'client':'driver')&&typeof m.typing==='boolean'){if(live)typing(m.typing);return}
  if(!m||!['driver','client'].includes(m.sender)||typeof m.message!=='string'||m.message.length>600)return
  demoRows.push(m);if(demoRows.length>60)demoRows.shift()
  if(m.sender!==side){if(live)typing(false);if(!sheet.open||!live)unread++;notify57();labels()}
  if(sheet.open&&live)bubble(m.message,m.sender===side)
 }
 if(channel)channel.onmessage=e=>accept(e.data)
 const token=()=>ride?globalThis.riderUI52?.headers().Authorization:!driver?(globalThis       ).pass57?.():''
 const ready=()=>driver?!node('app').hidden:demo||!!token()
 const writing=el(sheet,'div',null,null,'writing58');form.before(writing)
 writing.setAttribute('role','status');writing.hidden=true
 const who=el(writing,'span')
 for(let n=0;n<3;n++)el(writing,'i')
 let hideTimer=0,sendTimer=0,lastTyped=0,lastSent=0,answerTimer=0
 function typing(active        ,assistant=false){
  clearTimeout(hideTimer)
  writing.hidden=!active||!sheet.open||live===assistant
  if(writing.hidden)return
  who.textContent=assistant?text('Asistente respondiendo|Assistant replying|Réponse en cours|Assistente respondendo|Assistent antwortet'):driver?text('Cliente escribiendo|Customer typing|Client écrit|Cliente digitando|Kunde schreibt'):text('Dagmar está escribiendo|Dagmar is typing|Dagmar écrit|Dagmar está digitando|Dagmar schreibt')
  if(!assistant)hideTimer=window.setTimeout(()=>typing(false),4700)
 }
 function presence(on        ){
  if(!live||!ready()||(!demo&&driver&&!room))return
  if(demo)channel?.postMessage({sender:side,typing:on})
  else if(!loading)void sync(undefined,on)
 }
 function stop58(){
  clearTimeout(sendTimer);clearTimeout(answerTimer)
  if(lastSent)presence(false)
  lastSent=lastTyped=0;typing(false)
 }
 input.oninput=()=>{
  if(!live)return
  clearTimeout(sendTimer)
  if(!input.value.trim()){if(lastSent)presence(false);lastSent=lastTyped=0;return}
  lastTyped=Date.now()
  if(lastTyped-lastSent>1800){lastSent=lastTyped;presence(true)}
  sendTimer=window.setTimeout(()=>{lastSent=lastTyped=0;presence(false)},3200)
 }
 function answer58(q       ,reply       ){
  if(answerTimer||live)return
  bubble(q,true);typing(true,true);submit.disabled=true
  chips.querySelectorAll('button').forEach(b=>b.disabled=true)
  answerTimer=window.setTimeout(()=>{
   answerTimer=0;typing(false)
   if(!sheet.open||live)return
   bubble(reply);submit.disabled=false;chips.querySelectorAll('button').forEach(b=>b.disabled=false)
  },Math.min(1150,480+reply.length*3))
 }
 function topics58(){
  const path=location.pathname
  const priority=location.hash==='#club'||node('club')?.hidden===false?[8,9]:path.endsWith('pending.html')?[10,0,7]:path.endsWith('myreservations.html')?[10,7,5]:path.includes('payment')?[5,6,7]:path.includes('contactus')?[11,9,10]:[0,1,2,4]
  return [...new Set([...priority,...answers.map((_,i)=>i)])].map(i=>answers[i])
 }
 let queued58='',roomList58=''
 async function sync(message        ,presence58         ){
  if(!ready()||demo||loading)return
  const old=generation,auth=token()
  loading=true
  try{
   const r=await fetch(api+(driver?'/manage':ride?'/rider/chat':'/chat'),{method:'POST',cache:'no-store',credentials:driver?'same-origin':'omit',redirect:'error',headers:{'Content-Type':'application/json',...(ride?{Authorization:auth}:{})},body:JSON.stringify({action:'chat',room,cursor,typing:message?false:presence58??(lastTyped&&Date.now()-lastTyped<3200?true:undefined),read:sheet.open&&live&&!document.hidden,message,access:!ride&&!driver?auth:undefined}),signal:AbortSignal.timeout(11000)})
   if(!r.ok)throw Error()
   const j=await r.json()
   if(old!==generation||auth!==token()||!ready())return
   if(j.error)throw Error()
   if(message&&live&&input.value.trim()===message)input.value=''
   if(driver){
    if(queued58&&room!==j.room){queued58='';input.value=''}
    const signature=JSON.stringify(j.rooms.map(r=>[r.room,r.label,r.unread]))
    if(signature!==roomList58){
     roomList58=signature;rooms.replaceChildren()
     for(const r of j.rooms)rooms.add(new Option(r.label+' · '+r.room.slice(2,10)+(r.unread?' ('+r.unread+')':''),r.room))
    }
    rooms.hidden=!j.rooms.length||!live
    room=j.room;rooms.value=room
   }
   const count=driver?j.rooms.reduce((sum,r)=>sum+r.unread,0):j.messages.filter(m=>!m.seen&&m.sender!==side).length
   if(count>unread)notify57();if(!count)document.title=document.title.replace(/^● /,'')
   if(count!==unread){unread=count;labels()}
   if(sheet.open&&live){
    typing(!!j.typing)
    status.textContent=driver&&!room?text('Aún no hay conversaciones.|No conversations yet.'):text('Chat privado · No envíes claves ni datos bancarios.|Private chat · Never send passwords or bank details.')
    input.disabled=driver&&!room;submit.disabled=input.disabled||!!queued58
    const stamp=room+':'+j.messages.at(-1)?.seq
    if(stamp!==previous){
     log.replaceChildren();for(const m of j.messages)bubble(m.message,m.sender===side)
     previous=stamp;cursor=j.messages.at(-1)?.seq||0
    }
   }
  }catch{if(sheet.open&&live)status.textContent=text('No se pudo actualizar. Comprueba tu sesión y vuelve a intentar.|Could not refresh. Check your session and try again.')}
  finally{
   loading=false
   const pending=queued58;queued58=''
   if(old!==generation&&sheet.open&&live)void sync()
   else if(pending&&auth===token()&&old===generation&&ready()&&(!driver||room))void sync(pending)
   else if(sheet.open&&live)submit.disabled=input.disabled
  }
 }
 rooms.onchange=()=>{stop58();room=rooms.value;input.disabled=submit.disabled=true;cursor=0;previous='';generation++;log.replaceChildren();input.value='';void sync()}
 function open57(chat        ){
  stop58();answerTimer=0
  if(!sheet.open)sheet.showModal()
  trigger.setAttribute('aria-expanded','true')
  sheet.classList.toggle('human58',chat)
  document.title=document.title.replace(/^● /,'');toast.hidden=true;live=chat;previous='';log.replaceChildren();chips.replaceChildren();input.value='';rooms.hidden=true
  title.textContent=driver?'Chat · Driver':'Dagmar Rides'
  human.setAttribute('aria-pressed',String(live));faq.setAttribute('aria-pressed',String(!live))
  input.disabled=submit.disabled=false
  if(!live){
   status.textContent=text('Ayuda automática · Respuestas locales|Automated help · Local answers')
   bubble(text('¿Qué necesitas para tu viaje? Elige un tema o escribe tu pregunta.|How can I help? Pick a topic or type your question.'))
   for(const [topic,,reply] of topics58())el(chips,'button',text(topic),()=>answer58(text(topic),text(reply)))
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
  if(!live){if(!answerTimer){answer58(message,respond(message));input.value=''}return}
  clearTimeout(sendTimer);lastTyped=lastSent=0
  if(demo){const m={message,sender:side};accept(m);channel?.postMessage(m);input.value=''}
  else if(!submit.disabled){
   submit.disabled=true
   if(loading)queued58=message
   else void sync(message)
  }
 }
 sheet.onclose=()=>{stop58();trigger.setAttribute('aria-expanded','false');log.replaceChildren();input.value='';previous=''}
 window.addEventListener('rider54',()=>{generation++;room=previous='';unread=cursor=0;sheet.close();labels()})
 sel.addEventListener('change',labels);labels()
 if(!demo){
  let previousPoll=0
  setInterval(()=>{if(ready()&&(!document.hidden||driver||sheet.open)&&Date.now()-previousPoll>=(sheet.open&&live&&!document.hidden?950:4900)){previousPoll=Date.now();void sync()}},1000)
 }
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
;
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
  const tools=document.querySelector             ('.tools48')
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
  function chime(kind       ){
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
  function setMuted(value        ){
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
;
// Google Maps URLs only. Build a link locally. Never fetch Maps, redirect pasted links or send booking data.
globalThis.RideMaps=(()=>{
 const maps='https://www.google.com/maps/'
 const external=s=>/(?:https?:\/\/|www\.|maps\.app\.goo\.gl|goo\.gl\/maps|(?:^|\s)\w+:\/\/)/i.test(String(s||''))
 const valid=(a        )                     =>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite)&&Math.abs(a[0])<=180&&Math.abs(a[1])<=85
 const coord=a=>valid(a)?a.slice().reverse().map(n=>n.toFixed(6)).join(','):''
 const tidy=s=>String(s||'').replace(/(?:,?\s+(?:apartment|apt\.?|suite|ste\.?|unit|apto\.?|apartamento|piso|floor|fl\.)\s*#?\s*[\w-]+|\s+#\s*[\w-]+)/ig,'').replace(/\s+/g,' ').trim().slice(0,190)
 function point(raw        ){
 let s=String(raw||'').trim()
 if(s.length>4096)return
 if(external(s)){
 let u
 try{u=new URL(s)}catch{return}
 if(u.protocol!=='https:'||!['google.com','www.google.com','maps.google.com'].includes(u.hostname)||u.port||u.username||u.password)return
 if(!/^\/maps(?:\/|$)/.test(u.pathname)&&!(u.hostname==='maps.google.com'&&u.pathname==='/'))return
 // The @ pair is a camera center, never a destination.
 s=u.searchParams.get('query')||u.searchParams.get('q')||u.searchParams.get('destination')||''
 if(!s){
 let path
 try{path=decodeURIComponent(u.pathname)}catch{return}
 if(!/^\/maps\/place\//.test(path))return
 const hits=Array.from(path.matchAll(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)(?=!|\/|$)/g))
 s=hits.length===1?hits[0][1]+','+hits[0][2]:path.split('/')[3]
 }
 }
 const m=s?.match(/^([+-]?\d{1,2}(?:\.\d+)?)\s*,\s*([+-]?\d{1,3}(?:\.\d+)?)$/)
 if(!m)return
 const pair=[Number(m[2]),Number(m[1])]
 // Continental US, Alaska (including the Aleutians), Hawaii and US Caribbean.
 const [x,y]=pair
 if(!valid(pair)||!(x>=-125.5&&x<=-66&&y>=24&&y<=50||Math.abs(x)>=129&&y>=50&&y<=72||x>=-161&&x<=-154&&y>=18&&y<=23||x>=-68.5&&x<=-64&&y>=17&&y<=19.5))return
 return pair
 }
 function query(value){
 const q=valid(value)?coord(value):external(value)?'':tidy(value)
 return q?maps+'search/?api=1&query='+encodeURIComponent(q):''
 }
 function target(p){
 if(valid(p?.xy))return coord(p.xy)
 const text=tidy(p?.value||p?.name)
 return text&&!external(text)&&!text.includes('|')?text:''
 }
 function directions(items,start=false){
 const way=items.map(target)
 if(!way.length||way.some(x=>!x)||way.length>(start?4:5)||(!start&&way.length<2))return ''
 const dest=way.pop(),origin=start?'':way.shift()
 const parts=[['destination',dest],['travelmode','driving']]
 if(origin)parts.push(['origin',origin])
 if(way.length)parts.push(['waypoints',way.join('|')])
 if(start)parts.push(['dir_action','navigate'])
 const url=maps+'dir/?api=1&'+parts.map(([k,v])=>k+'='+encodeURIComponent(v)).join('&')
 return url.length<=2048?url:''
 }
 // Mobile web supports at most three intermediate stops. Overlap the end and start of sections.
 function sections(points,back=false){
 const all=back?[...points].reverse():points
 const out=[]
 for(let i=0;i<all.length-1;){
 let end=Math.min(i+4,all.length-1),url=''
 while(end>i&&!(url=directions(all.slice(i,end+1))))end--
 if(!url)return []
 out.push({url,from:i,to:end})
 i=end
 }
 return out
 }
 function anchor(root,name,url,css=''){
 if(!url)return
 const a=document.createElement('a')
 a.className=css;a.href=url;a.textContent=name+' ↗︎'
 a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer'
 root.append(a);return a
 }
 return {valid,coord,query,tidy,point,external,directions,sections,anchor}
})()
;
globalThis.DagmarDevice=(()=>{
 const root=document.documentElement
 function setSize(){
 const width=globalThis.innerWidth||1024
 root.setAttribute('data-layout',width<700?'mobile':width<1100?'tablet':'desktop')
 }
 setSize()
 globalThis.addEventListener?.('resize',setSize,{passive:true})
 function language(){
 const list=navigator.languages?.length?navigator.languages:[navigator.language||'es']
 return list.map(s=>s.toLowerCase().split(/[-_]/)[0]).find(s=>['es','en','pt','de','fr'].includes(s))||'es'
 }
                                
 const labels                                 ={
  es:['Apariencia','Automático','Claro','Oscuro','Seguir el sistema','Cerrar'],
  en:['Appearance','Automatic','Light','Dark','Follow system settings','Close'],
  fr:['Apparence','Automatique','Clair','Sombre','Suivre le système','Fermer'],
  pt:['Aparência','Automático','Claro','Escuro','Seguir o sistema','Fechar'],
  de:['Darstellung','Automatisch','Hell','Dunkel','Systemeinstellung verwenden','Schließen']
 }
 function theme(key       ,button            ,paint                       ){
  const media=globalThis.matchMedia?.('(prefers-color-scheme: light)')
  const modes       =['auto','light','dark']
  const valid=(v        )     =>v==='dark'||v==='light'?v:'auto'
  let saved     ='auto'
  try{saved=valid(localStorage.getItem(key))}catch{}
  const lang=document.getElementById(button.id==='driverTheme'?'driverLang48':button.id==='tripTheme'?'lang':'language')                     
  const words=()=>labels[lang?.value]||labels[root.lang]||labels[language()]||labels.es
  const apply=()=>{
   const light=saved==='auto'?!!media?.matches:saved==='light'
   root.classList.toggle('light',light)
   root.setAttribute('data-theme',saved)
   if(root.style)root.style.colorScheme=light?'light':'dark'
   const meta=document.querySelector?.                 ('meta[name="theme-color"]')
   if(meta)meta.content=light?'#f2f6fa':'#08131f'
   const t=words()
   button.setAttribute('aria-label',button.title=t[0]+' · '+t[1+modes.indexOf(saved)])
   button.setAttribute('aria-haspopup','dialog')
   if(paint)paint(!light)
   else button.textContent=light?'☀':'☾'
  }
  const follow=()=>{if(saved==='auto')apply()}
  if(media?.addEventListener)media.addEventListener('change',follow)
  else media?.addListener?.(follow)
  globalThis.addEventListener?.('storage',e=>{if(e.key===key||e.key===null){saved=valid(e.newValue);apply()}})
  lang?.addEventListener?.('change',apply)
  apply()
  button.onclick=()=>{
   const t=words()
   const dialog=document.createElement('dialog')
   dialog.id='appearance51'
   dialog.className='sheet48'
   dialog.setAttribute('aria-label',t[0])
   const head=document.createElement('div')
   head.className='head48'
   const title=document.createElement('strong')
   title.textContent=t[0]
   const close=document.createElement('button')
   close.type='button'
   close.textContent='×'
   close.setAttribute('aria-label',t[5])
   close.onclick=()=>dialog.close()
   head.append(title,close)
   dialog.append(head)
   modes.forEach((mode,i)=>{
    const option=document.createElement('button')
    option.type='button'
    option.dataset.mode=mode
    option.className='item48'+(saved===mode?' chosen48':'')
    option.setAttribute('aria-pressed',String(saved===mode))
    option.textContent=t[i+1]+(saved===mode?'   ✓':'')
    if(!i){
     const hint=document.createElement('small')
     hint.textContent=t[4]
     option.append(hint)
    }
    option.onclick=()=>{
     saved=mode
     try{localStorage.setItem(key,mode)}catch{}
     apply()
     dialog.close()
    }
    dialog.append(option)
   })
   document.body.append(dialog)
   dialog.onclose=()=>{dialog.remove();button.focus({preventScroll:true})}
   dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
   dialog.showModal()
   dialog.querySelector                   ('[aria-pressed=true]')?.focus()
  }
 }
 return {theme,language}
})()
;
// Shared help. The source stays in the translated page. Only text enters the floating layer.
globalThis.DagmarCompact=(()=>{
 const lang=()=>document.documentElement.lang||'es'
 const choose=(line,l=lang())=>line.split('|')[Math.max(0,['es','en','fr','pt','de'].indexOf(l))]
 const words={
 help:'Más información|More information|Plus d’informations|Mais informações|Weitere Informationen',
 rules:'Espera y cancelación|Waiting and cancellation|Attente et annulation|Espera e cancelamento|Wartezeit und Storno',
 fees:'5 min gratis · 15 en aeropuerto o puerto. Luego $0.50/min, máximo $15 por recogida.|5 min free · 15 at airports or ports. Then $0.50/min, up to $15 per pickup.|5 min offertes · 15 à l’aéroport ou au port. Puis 0,50 $/min, max. 15 $ par départ.|5 min grátis · 15 no aeroporto ou porto. Depois US$ 0,50/min, até US$ 15 por embarque.|5 Min. frei · 15 am Flughafen oder Hafen. Danach 0,50 $/Min., max. 15 $ pro Abholung.',
 cancel:'Cancelación en la última hora · 35–75 %. Ausencia confirmada · 100 %.|Cancel within 1 hour · 35–75%. Confirmed no-show · 100%.|Dernière heure · 35–75 %. Absence confirmée · 100 %.|Última hora · 35–75%. Não comparecimento confirmado · 100%.|Letzte Stunde · 35–75 %. Bestätigtes Nichterscheinen · 100 %.',
 hold:'Retener en la tarjeta|Place a hold|Préautorisation|Pré-autorização|Betrag reservieren',
 detail:'Ver detalles|View details|Détails|Ver detalhes|Details',
 compare:'Comparar con UberXL y Lyft XL|Compare with UberXL and Lyft XL|Comparer à UberXL et Lyft XL|Comparar com UberXL e Lyft XL|UberXL und Lyft XL vergleichen',
 options:'Ajustar condiciones del viaje|Adjust trip conditions|Modifier les conditions|Ajustar condições|Fahrtbedingungen ändern',
 price:'Desglose del precio|Fare breakdown|Détail du tarif|Detalhes da tarifa|Preisdetails',
 notes:'Vuelo, crucero o instrucciones|Flight, cruise or notes|Vol, croisière ou consignes|Voo, cruzeiro ou instruções|Flug, Kreuzfahrt oder Hinweise',
 other:'Correo o SMS|Email or text|E-mail ou SMS|E-mail ou SMS|E-Mail oder SMS',
 terms:'Condiciones|Terms|Conditions|Condições|Bedingungen',
 wallet:'Tarjeta · Apple Pay · Google Pay*|Card · Apple Pay · Google Pay*|Carte · Apple Pay · Google Pay*|Cartão · Apple Pay · Google Pay*|Karte · Apple Pay · Google Pay*',
 app:'Instalación y privacidad|Install and privacy|Installation et confidentialité|Instalação e privacidade|Installation und Datenschutz',
 gps:'Mi ubicación|My location|Ma position|Minha localização|Mein Standort',
 distance:'Distancia de ida|One-way distance|Distance aller|Distância de ida|Einfache Strecke',
 tip:'Propina opcional|Optional tip|Pourboire facultatif|Gorjeta opcional|Freiwilliges Trinkgeld',
 keep:'Si cancelas, la propina no se devuelve.|Tips are nonrefundable if you cancel.|Si vous annulez, pourboire non remboursé.|Se cancelar, a gorjeta não será devolvida.|Bei eigener Stornierung keine Erstattung des Trinkgelds.',
 airport:'Direcciones y mapa|Addresses and map|Adresses et carte|Endereços e mapa|Adressen und Karte',
 notify:'El texto se envía al buscador.|Text goes to the search provider.|Texte transmis au service de recherche.|Texto enviado ao buscador.|Text geht an den Suchdienst.',
 guide:'Cómo funciona|How it works|Mode d’emploi|Como funciona|So funktioniert’s',
 settings:'Preferencias|Preferences|Préférences|Preferências|Wünsche',
 changes:'Opciones elegidas|Selected options|Options choisies|Opções escolhidas|Gewählte Optionen',
 where:'Punto de encuentro|Meeting point|Point de rencontre|Ponto de encontro|Treffpunkt',
 km:'Fecha y hora · Houston|Date and time · Houston|Date et heure · Houston|Data e hora · Houston|Datum und Uhrzeit · Houston',
 sets:'Sin propina|No tip|Sans pourboire|Sem gorjeta|Kein Trinkgeld',
 back:'Ida y vuelta|Round trip|Aller-retour|Ida e volta|Hin und zurück',
 before:'La reserva se confirma al pagar.|Payment confirms your booking.|Le paiement confirme la réservation.|O pagamento confirma sua reserva.|Zahlung bestätigt die Buchung.'
 }
 const t=(key       ,l        )=>choose(words[key],l)
 let active,layer,pinned=false,timer
 function close(){
 clearTimeout(timer)
 if(active){active.setAttribute('aria-expanded','false');active=null}
 layer?.remove();layer=null;pinned=false
 }
 function position(){
 if(!active||!active.isConnected)return close()
 const a=active.getBoundingClientRect(),h=layer.offsetHeight,w=layer.offsetWidth
 if(a.bottom<0||a.top>innerHeight||a.width===0)return close()
 layer.style.left=Math.max(10,Math.min(innerWidth-w-10,a.left+a.width/2-w/2))+'px'
 const y=innerHeight-a.bottom>h+14?a.bottom+5:Math.max(10,a.top-h-5)
 layer.style.top=Math.min(innerHeight-h-10,y)+'px'
 }
 const hideLater=()=>{if(!pinned){clearTimeout(timer);timer=setTimeout(close,170)}}
 function display(b,lock=false){
 clearTimeout(timer)
 if(active===b){if(lock)pinned=true;return}
 close()
 const src=document.getElementById(b.dataset.help)
 if(!src)return
 active=b;pinned=lock
 b.setAttribute('aria-expanded','true')
 layer=document.createElement('div')
 layer.className='bubble45'
 layer.setAttribute('aria-hidden','true')
 layer.textContent=Array.from(src.children).map(n=>n.textContent.trim()).filter(Boolean).join('\n\n')||src.textContent
 layer.onpointerenter=()=>clearTimeout(timer)
 layer.onpointerleave=hideLater
 ;(b.closest('dialog[open]')||document.body).append(layer)
 position()
 }
 function refresh(l=lang()){
 close()
 document.querySelectorAll?.             ('[data-c45]').forEach(n=>n.textContent=t(n.dataset.c45,l))
 document.querySelectorAll?.             ('button[data-help]').forEach(b=>{
 b.setAttribute('aria-label',t('help',l)+' · '+(b.dataset.topic?t(b.dataset.topic,l):b.dataset.label||'Dagmar Rides'))
 b.setAttribute('aria-describedby',b.dataset.help)
 b.setAttribute('aria-expanded','false')
 })
 }
 function help(parent,id,label){
 const b=document.createElement('button')
 b.className='hint45';b.type='button';b.dataset.help=id;b.dataset.label=label
 b.setAttribute('aria-label',t('help')+' · '+label);b.setAttribute('aria-describedby',id);b.setAttribute('aria-expanded','false')
 parent.append(b);return b
 }
 function fold(parent,label,open=false){
 const row=document.createElement('details'),summary=document.createElement('summary')
 row.className='fold45';summary.textContent=label;row.append(summary);row.open=open;parent.append(row)
 return row
 }
 const target=e=>e.target?.closest?.('button[data-help]')
 document.addEventListener?.('pointerover',e=>{const b=target(e);if(b&&e.pointerType==='mouse'&&!pinned)display(b)})
 document.addEventListener?.('pointerout',e=>{if(target(e)===active)hideLater()})
 document.addEventListener?.('focusin',e=>{const b=target(e);if(b&&b.matches(':focus-visible'))display(b);else if(active&&b!==active)close()})
 document.addEventListener?.('focusout',e=>{if(active&&target(e)===active&&!pinned)hideLater()})
 document.addEventListener?.('click',e=>{
 const b=target(e)
 if(b){if(active===b&&pinned)close();else display(b,true)}
 else close()
 })
 document.addEventListener?.('keydown',e=>{if(e.key==='Escape'&&active){e.preventDefault();close()}},true)
 document.addEventListener?.('invalid',e=>{
 for(let p=(e.target           ).parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')(p                      ).open=true
 },true)
 document.addEventListener?.('scroll',()=>{if(active)position()},true)
 globalThis.addEventListener?.('resize',()=>{if(active)position()})
 globalThis.addEventListener?.('hashchange',close)
 return {t,refresh,help,fold,close}
})()
;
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
;
// All trip tools use the authenticated, same-origin API. No third-party JS is loaded.
globalThis.RideRoom=(()=>{
 const msg                      ={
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
 function node(parent            ,tag       ,title        ,cls        ){
 const e=document.createElement(tag)           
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
 const room={clear:undefined                        ,watch:undefined                    ,timer:undefined                                            ,sid,id,button,note,t,api,demo,work:Promise.resolve(),key:sid+lang,targets}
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
;
globalThis.RideWait=(()=>{
 const lines={
 rule:'Espera por recogida. Los primeros 5 min son gratis, o 15 min en aeropuertos y puertos de cruceros. Después se suman $0.50 por minuto completo hasta $15. Cuenta desde la hora reservada o la llegada registrada, la que ocurra más tarde. Se paga aparte al finalizar si ya abonaste la tarifa. No se cobra en una recogida cancelada o por ausencia. No se declara ausencia antes de terminar la cortesía.|Each pickup includes 5 free minutes, or 15 at airports and cruise ports. Then $0.50 per full minute up to $15. Time starts at the later of scheduled pickup and recorded arrival. For prepaid fares, pay separately after the ride. No waiting charge for a cancelled pickup or no-show. A no-show cannot be declared during the free period.|5 min gratuites par prise en charge, 15 aux aéroports et ports de croisière. Puis 0,50 $ par minute entière, plafond de 15 $. Début à la plus tardive des deux heures, réservation ou arrivée enregistrée. Paiement séparé après la course. Aucun frais d’attente si annulation ou absence. Pas de constat d’absence pendant la période gratuite.|5 min grátis por embarque, 15 em aeroportos e portos de cruzeiros. Depois, US$ 0,50 por minuto completo até US$ 15. Começa no horário marcado ou na chegada registrada, o que vier depois. Pago separadamente no final. Sem cobrança de espera em cancelamentos ou ausências. Ausência só após a tolerância.|Je Abholung 5 Minuten frei, am Flughafen oder Kreuzfahrthafen 15. Danach 0,50 $ pro voller Minute bis 15 $. Beginn zum späteren Zeitpunkt von Termin und erfasster Ankunft. Separate Zahlung nach der Fahrt. Keine Wartekosten bei Stornierung oder Nichterscheinen. Nichterscheinen erst nach der kostenlosen Wartezeit melden.',
 status:'Pendiente de pago|Awaiting payment|En attente de paiement|Aguardando pagamento|Zahlung ausstehend',
 pending:'Dagmar aprobó el precio. Tu reserva solo quedará confirmada al verificar el pago.|Dagmar approved the fare. Your booking will be confirmed once payment is verified.|Tarif approuvé. Réservation confirmée uniquement après vérification du paiement.|Preço aprovado. Reserva confirmada somente após a verificação do pagamento.|Preis genehmigt. Erst nach verifizierter Zahlung wird die Buchung bestätigt.',
 first:'La solicitud no confirma tu reserva. Al aprobarse el precio, paga desde el enlace privado para confirmarla.|This request does not confirm your booking. After fare approval, pay through the private link to confirm.|La demande ne confirme pas la réservation. Après validation du tarif, payez via le lien privé pour confirmer.|A solicitação não confirma a reserva. Após a aprovação do valor, pague pelo link privado para confirmar.|Die Anfrage ist keine Bestätigung. Nach Preisfreigabe über den privaten Link bezahlen, um zu bestätigen.',
 wait:'Espera|Waiting time|Attente|Espera|Wartezeit',
 free:'Gratis|Free|Gratuit|Grátis|Frei',
 due:'Pagar espera|Pay for waiting time|Payer l’attente|Pagar espera|Wartezeit bezahlen',
 start:'Comienza en|Starts in|Début dans|Começa em|Beginn in',
 left:'Tiempo gratuito restante|Free time left|Temps gratuit restant|Tempo grátis restante|Freizeit übrig',
 elapsed:'Tiempo desde la llegada|Time since arrival|Depuis l’arrivée|Tempo desde a chegada|Seit Ankunft',
 bill:'Minutos cobrados|Billed minutes|Minutes facturées|Minutos cobrados|Berechnete Minuten'
 }
 const text=(lang,key)=>lines[key].split('|')[['es','en','fr','pt','de'].indexOf(lang)]||''
 const span=(n       )=>[Math.floor(Math.max(0,n)/60000),Math.floor(Math.max(0,n)/1000)%60].map(x=>String(x).padStart(2,'0')).join(':')
 function current(r           ,now=Date.now(),index=r.stage?.startsWith('return_')?1:0){
 const d=r.d||r,start=d.schedule?.[index],grace=d.grace?.[index],arrival=r['arrival'+index],board=r['board'+index]
 if(!start||!arrival||!grace||!board&&(r.status!=='confirmed'||r.stage!==['arrived','return_arrived'][index]))return null
 const at=board||now,base=Math.max(start,arrival),end=base+grace*60000
 const mins=Math.min(30,Math.max(0,Math.floor((at-end)/60000)))
 return {grace,base,end,elapsed:Math.max(0,at-arrival),early:Math.max(0,base-at),left:Math.max(0,end-Math.max(base,at)),mins,cents:board?r['amount'+index]:50*mins,stopped:!!board}
 }
 function canCancel(r           ,now=Date.now()){
 if(r.status!=='confirmed'||!['arrived','return_arrived'].includes(r.stage)||!['paid','held'].includes(r.payment))return false
 const w=current(r,now)
 return !!w&&!w.stopped&&Number.isFinite(w.end)&&now>=w.end
 }
 return {text,span,current,canCancel}
})()
;
/* Percentage presets convert to explicit USD amounts. Creation of the immutable record is server-side. */
globalThis.DagmarTip=(()=>{
 const lines={
 tip:'Propina|Tip|Pourboire|Gorjeta|Trinkgeld',
 pick:'Propina opcional|Optional tip|Pourboire facultatif|Gorjeta opcional|Freiwilliges Trinkgeld',
 none:'Sin propina|No tip|Sans pourboire|Sem gorjeta|Keins',
 custom:'Otro monto|Custom amount|Autre montant|Outro valor|Anderer Betrag',
 fare:'Tarifa|Fare|Tarif|Tarifa|Fahrpreis',
 total:'Total estimado|Estimated total|Total estimé|Total estimado|Geschätzter Gesamtpreis',
 full:'Total|Total|Total|Total|Gesamt',
 private:'Solo en reservas web. Los mensajes por SMS o correo no fijan propinas.|Online bookings only. Text and email requests do not lock tips.|Réservations en ligne uniquement. Les SMS et e-mails ne fixent pas le pourboire.|Só para reservas online. SMS e e-mail não fixam gorjetas.|Nur für Onlinebuchungen. SMS und E-Mails legen kein Trinkgeld fest.',
 note:'El porcentaje usa la tarifa mostrada y fija el importe en dólares. Puedes añadir más después. Si cancelas, tu propina no se devuelve, incluso cuando la cancelación es gratuita. Si Dagmar cancela, se devuelve.|The percentage locks a dollar amount based on the fare shown. You can add more later. If you cancel, tips are nonrefundable even with free cancellation. Refunded if Dagmar cancels.|Le pourcentage fixe un montant en dollars sur le tarif affiché. Ajouts possibles. Pourboires non remboursés si vous annulez, même sans frais. Remboursés si Dagmar annule.|O percentual fixa um valor em dólares sobre a tarifa exibida. Você pode dar mais. Se cancelar, a gorjeta não será devolvida mesmo sem taxa. Devolução se Dagmar cancelar.|Der Prozentsatz legt den Dollarbetrag nach dem angezeigten Preis fest. Weitere Beträge möglich. Bei eigener Stornierung keine Erstattung, auch ohne Gebühr. Erstattung bei Absage durch Dagmar.',
 confirm:'¿Confirmas esta propina? Una vez confirmada no podrás modificarla ni quitarla.|Confirm this tip? Once confirmed you cannot change or remove it.|Confirmer ce pourboire ? Vous ne pourrez plus le modifier ou le retirer.|Confirmar a gorjeta? Depois de confirmar, não poderá alterá-la nem removê-la.|Trinkgeld bestätigen? Danach kann es nicht geändert oder entfernt werden.',
 fixed:'Propina confirmada|Tip locked in|Pourboire confirmé|Gorjeta confirmada|Trinkgeld bestätigt',
 later:'Al finalizar el viaje podrás dejar una propina desde este enlace.|You can tip here once the trip is complete.|Vous pourrez laisser un pourboire ici après la course.|Você poderá dar uma gorjeta aqui depois da viagem.|Nach der Fahrt können Sie hier Trinkgeld geben.',
 after:'Gracias por viajar conmigo. La propina es opcional y se paga por separado. Una vez confirmada no podrás modificarla ni quitarla.|Thanks for riding with me. Tips are optional and paid separately. Once confirmed you cannot change or remove a tip.|Merci pour ce trajet. Le pourboire est facultatif et payé séparément. Après confirmation, il ne peut être ni modifié ni retiré.|Obrigado pela viagem. A gorjeta é opcional e paga à parte. Depois de confirmar, não poderá alterá-la nem removê-la.|Danke für die Fahrt. Das Trinkgeld ist freiwillig und wird separat bezahlt. Nach Bestätigung kann es nicht geändert oder entfernt werden.',
 send:'Pagar solo la propina|Pay tip only|Payer le pourboire seul|Pagar só a gorjeta|Nur Trinkgeld zahlen',
 paid:'¡Gracias por tu propina!|Thanks for your tip!|Merci pour votre pourboire !|Obrigado pela gorjeta!|Danke für das Trinkgeld!',
 invalid:'Escribe entre $1 y $500 con hasta 2 decimales.|Enter $1–500 with up to 2 decimal places.|Entrez de 1 à 500 $ avec 2 décimales maximum.|Digite de US$ 1 a US$ 500 com até 2 casas decimais.|1–500 $ mit höchstens zwei Nachkommastellen eingeben.'
 }
 const txt=(l,k)=>lines[k].split('|')[['es','en','fr','pt','de'].indexOf(l)]||''
 const money=n=>'$'+(n/100).toFixed(2)
 function widget(root,language){
 const write=(tag,p,cls='')=>{const node=document.createElement(tag);node.className=cls;p.append(node);return node}
 const t=k=>txt(language(),k)
 const title=write('b',root),group=write('div',root,'tipGroup'),choices=[0,10,15,20,-1]
 const buttons=choices.map((value,i)=>{
 const b=write('button',group)
 b.type='button';b.onclick=()=>{index=i;paint();if(value===-1)input.focus()};return b
 })
 const other=write('label',root,'tipOther'),label=write('span',other),input=write('input',other)
 input.type='text';input.inputMode='decimal';input.placeholder='1.00 – 500.00';input.maxLength=6
 const detail=write('div',root,'tipTotal'),note=write('small',root)
 detail.setAttribute('aria-live','polite')
 const aside=write('details',root,'fold45 tipDetails45'),caption=write('summary',aside)
 aside.append(note)
 let index=0,base=0,mode='request',onChange                    =()=>{}
 function value(){
 if(index===0)return 0
 if(index!==4){const cents=Math.round(base*choices[index]/100);return cents>=100&&cents<=50000?cents:null}
 const s=String(input.value||'').trim().replace(',','.')
 const n=Math.round(Number(s)*100)
 return /^\d{1,3}(\.\d{1,2})?$/.test(s)&&n>=100&&n<=50000?n:null
 }
 function paint(){
 const n=value()
 title.textContent=t('pick')+' · USD'
 buttons.forEach((b,i)=>{b.textContent=i===0?t('none'):i===4?t('custom'):choices[i]+'%';b.disabled=i>0&&i<4&&(!base||Math.round(base*choices[i]/100)<100||Math.round(base*choices[i]/100)>50000);b.setAttribute('aria-pressed',String(i===index))})
 other.hidden=index!==4;input.disabled=other.hidden
 label.textContent=t('custom')+' · USD'
 detail.textContent=n==null?t('invalid'):mode!=='after'&&base?t('fare')+' '+money(base)+'  +  '+t('tip')+' '+money(n)+'  ·  '+t(mode==='request'?'total':'full')+' '+money(base+n):t('tip')+' '+money(n)
 detail.hidden=!index
 caption.textContent=DagmarCompact.t('guide',language())
 note.textContent=t('note')+(mode==='request'?' '+t('private'):'')
 onChange(n)
 }
 input.oninput=paint
 return {value,reset(){index=0;input.value='';base=0;aside.open=false;paint()},show(amount,phase='request',cb                    =()=>{}){if(phase!==mode)index=0;mode=phase;base=amount;onChange=cb;paint()},approve(){
 const n=value()
 if(n==null){input.focus();return false}
 return !n||confirm(t('tip')+' '+money(n)+' USD'+(base&&mode!=='after'?' · '+t(mode==='request'?'total':'full')+' '+money(base+n):'')+'\n\n'+t('confirm')+'\n'+DagmarCompact.t('keep',language()))
 }}
 }
 return {txt,money,widget}
})()
;
const lx48=s=>s.split('|')[langs.indexOf($('lang').value)]||s.split('|')[0]
const events48=new Set()
let demoChannel48
async function signal48(kind       ,extra                       ={}){
 if(!data||document.hidden||!data.cents&&kind!=='change')return
 const id=kind+data.reference+data.cents
 if(kind!=='change'&&events48.has(id))return
 events48.add(id)
 try{
 if(demoTrip){
 if(params.has('request')){
 const fields={seen:{viewedAt:Date.now()},accepted:{acceptedAt:Date.now()},change:{changeAt:Date.now(),changeRequest:extra.note}}[kind]
 if(fields)RidePreview.patch(params.get('request'),fields)
 if(kind==='change')data.proposed=extra.note
 }
 if(params.get('preview')==='4'&&typeof BroadcastChannel==='function'){
 demoChannel48??=new BroadcastChannel('rides-preview-48')
 demoChannel48.postMessage({kind})
 }
 return true
 }
 await roomPost('signal',{kind,cents:data.cents,policy:data.policy,...extra})
 return true
 }catch{events48.delete(id);return false}
}
function notices48(d,due){
 const p=$('terms48')
 if(!p||typeof globalThis.matchMedia!=='function')return
 p.replaceChildren()
 const el=(tag,text)=>RideSuite.el(p,tag,text)
 const stamp=ms=>new Intl.DateTimeFormat($('lang').value,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'America/Chicago'}).format(ms)+' CT'
 const now=d.clock||Date.now()
 const start=d.schedule?.[d.stage?.startsWith('return_')?1:0],cutoff=d.cutoff??(start-3600000)
 const change=d.canChange??(now<=cutoff)
 if(due){
 el('strong',lx48('Tarjeta de crédito o débito|Credit or debit card|Carte bancaire|Crédito ou débito|Kredit- oder Debitkarte'))
 el('small',lx48('Apple Pay y Google Pay aparecen en Stripe según tu dispositivo y cuenta.|Stripe shows Apple Pay and Google Pay when available for your device and account.|Apple Pay et Google Pay selon le compte et l’appareil.|Apple Pay e Google Pay conforme o aparelho e a conta.|Apple Pay und Google Pay je nach Gerät und Konto.'))
 if(!document.hidden)requestAnimationFrame(()=>{if(data===d)signal48('seen')})
 }
 if(d.newDestination){
 el('strong',d.newDestination+' · '+d.changedMinutes+' min')
 el('small',lx48('Total ajustado|Adjusted fare|Tarif ajusté|Tarifa ajustada|Neuer Fahrpreis')+' · '+money(d.adjusted))
 if(d.cents>d.adjusted)el('small',lx48('Crédito|Credit|Crédit|Crédito|Gutschrift')+' · '+money(d.cents-d.adjusted)+' · '+(d.creditState==='succeeded'?t('paid'):lx48('Al finalizar, sujeto a verificación|At completion, subject to verification|À la fin, après vérification|Ao terminar, sujeito à verificação|Nach Abschluss und Prüfung')))
 }
 if(d.status!=='cancelled'&&!['riding','return_riding','done'].includes(d.stage)&&Number.isFinite(cutoff)){
 const free=d.freeUntil||cutoff
 el('small',lx48('Cambios sin penalización hasta|Request changes without penalty until|Modifications sans frais jusqu’au|Alterações sem multa até|Kostenfreie Änderungen bis')+' '+stamp(cutoff))
 if(now<=free)el('small',lx48('Cancelación gratuita de la tarifa hasta|Free fare cancellation until|Annulation sans frais jusqu’au|Cancelamento gratuito até|Kostenfrei stornieren bis')+' '+stamp(free))
 else if(!due&&d.cancellation)el('small',lx48('Costo de cancelar ahora|Cancellation fee now|Frais actuels|Custo de cancelar agora|Stornogebühr jetzt')+' · '+money(d.cancellation.fee))
 if(due)el('small',lx48('También tienes 5 min desde el pago para cancelar la tarifa gratis antes del viaje. La propina anticipada no se devuelve si cancelas.|Free fare cancellation for 5 min after payment before the trip. Advance tips are not refunded if you cancel.|Annulation sans frais pendant 5 min après paiement avant le départ. Pourboire non remboursable si vous annulez.|Também há 5 min após o pagamento antes do início. Gorjetas antecipadas não são reembolsadas se cancelar.|Auch 5 Min. ab Zahlung vor Fahrtbeginn kostenlos. Bei eigener Stornierung bleibt das Trinkgeld einbehalten.'))
 if(d.changeAt)el('small',lx48('Solicitud enviada, pendiente de revisión|Request sent for review|Demande envoyée|Pedido enviado|Anfrage gesendet'))
 if(change){
 const b=el('button',lx48('Solicitar cambio|Request a change|Demander une modification|Solicitar alteração|Änderung anfragen'))
 b.type='button';b.onclick=()=>change48(b.textContent)
 }
 }
 p.hidden=!p.childElementCount
}
function change48(title){
 const dialog=$('change48'),el=RideSuite.el
 dialog.replaceChildren()
 const top=el(dialog,'div','',null,'head48')
 el(top,'strong',title);el(top,'button','×',()=>dialog.close())
 if(!demoTrip){
 const email=el(dialog,'input');email.type='email';email.placeholder='Email';email.id='client48';email.required=true
 }
 const next=el(dialog,'label',lx48('Nueva recogida · hora de Houston|New pickup · Houston time|Nouvel horaire · Houston|Novo horário · Houston|Neue Abholzeit · Houston'))
 const time=el(next,'input');time.type='datetime-local'
 const dest=el(dialog,'input');dest.maxLength=155;dest.placeholder=lx48('Nuevo destino|New destination|Nouvelle destination|Novo destino|Neues Ziel')
 const stops=el(dialog,'div'),original=data.route?.slice(1,-1)||[]
 const makeStop=value=>{
 const wrap=el(stops,'div','',null,'head48')
 const input=el(wrap,'input');input.placeholder=lx48('Dirección de parada|Stop address|Adresse de l’arrêt|Endereço da parada|Adresse des Stopps');input.value=value;input.maxLength=130;input.required=true
 el(wrap,'button','×',()=>{wrap.remove();add.disabled=false})
 add.disabled=stops.children.length>=5
 }
 const add=el(dialog,'button','＋ '+lx48('Añadir parada|Add stop|Ajouter un arrêt|Adicionar parada|Stopp hinzufügen'),()=>makeStop(''))
 original.forEach(makeStop)
 const note=el(dialog,'input');note.maxLength=400;note.placeholder=lx48('Otras indicaciones|Other details|Autres indications|Outros detalhes|Weitere Angaben')
 const msg=el(dialog,'p',lx48('Tu viaje actual se mantiene hasta que acuerdes el cambio con el conductor.|Your current ride stays in place until agreed with the driver.|Trajet actuel maintenu avant accord.|A viagem atual permanece até acordo.|Bis zur Absprache bleibt die Buchung bestehen.'))
 const send=el(dialog,'button',title,async()=>{
 const email=$('client48')
 const fields=Array.from(stops.querySelectorAll('input'))
 if(fields.some(f=>!f.reportValidity()||!f.value.trim())||!time.reportValidity()||email&&!email.reportValidity())return
 const waypoints=fields.map(f=>f.value.trim())
 const proposal=[time.value&&'CT · '+time.value,dest.value.trim()&&'B → '+dest.value.trim(),JSON.stringify(waypoints)!==JSON.stringify(original)&&lx48('Paradas|Stops|Arrêts|Paradas|Stopps')+' · '+(waypoints.join(' → ')||'0'),note.value.trim()].filter(Boolean).join(' / ')
 if(!proposal||proposal.length>400){msg.textContent=lx48('Indica cambios de hasta 400 caracteres.|Describe changes in 1–400 characters.|Indiquez les changements en 400 caractères maximum.|Descreva a mudança em até 400 caracteres.|Änderung mit 1–400 Zeichen angeben.');return}
 send.disabled=true
 if(await signal48('change',{email:email?.value,note:proposal})){data.changeAt=Date.now();dialog.close();render()}
 else {send.disabled=false;msg.textContent=lx48('Revisa correo y plazo. Espera 30 s para repetir.|Check email and deadline. Wait 30 s before retrying.|Vérifiez l’e-mail et le délai. Attendez 30 s.|Verifique e-mail e prazo. Aguarde 30 s.|E-Mail und Frist prüfen. 30 Sek. warten.')}
 },'action48')
 dialog.onclose=()=>dialog.replaceChildren()
 dialog.showModal()
}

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
 function items(box,list){
  for(const r of list){
   const a=el(box,'a',L(names[r.status])+' · '+r.pickup.replace('T',' ')+' CT · '+r.reference.toUpperCase()+'  ↗')
   a.href=url(r);a.rel='noreferrer'
   if(!demoTrip)a.onclick=e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();sessionStorage.setItem('trip',r.access);sessionStorage.setItem('lang',$('lang').value);location.assign(paths[r.status]+'.html?return=1')}}
  }
 }
 function goToOffer(ref){
  const target=listing().find(r=>r.reference===ref&&r.status==='awaiting_payment')
  if(target)location.assign(url(target))
 }
 function directory(change                                           ){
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
  const box=$('journey50'),path=paths[d.status]||'myreservations',k=path+d.status+$('lang').value+d.stage+d.payment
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
   el(box,'h2',L(names[d.status]||names.confirmed))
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
;
// Map tiles receive only their map square and the site origin. No external scripts.
const routeCache=new Map()
function rideMap(parent,r,chooseTrip){
 const tr=s=>r.passenger?lx48(s):driverLabel50(s)
 const box=el(parent,'section',null,'mapWrap')
 const line=el(box,'div',null,'bar')
 el(line,'b',tr('Mapa del trayecto|Route map|Carte du trajet|Mapa do trajeto|Fahrtroute'))
 const choices=el(line,'div',null,'flex')
 const stage=el(box,'div',null,'rideMap')
 stage.tabIndex=0;stage.setAttribute('role','region');stage.setAttribute('aria-label',tr('Ruta de tu reserva. Mueve con las flechas y usa más o menos para ampliar.|Route map. Use arrows and + or −.|Carte. Flèches et + ou −.|Mapa. Setas e + ou −.|Karte. Pfeile und + oder −.'))
 const tiles=el(stage,'div',null,'mapTiles'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 stage.append(svg)
 const controls=el(stage,'div',null,'mapTools')
 const credit=el(stage,'a','© OpenStreetMap','mapCredit')
 credit.href='https://www.openstreetmap.org/copyright';credit.target='_blank';credit.rel='noopener noreferrer'
 const foot=el(box,'small'),legend=el(box,'small',null,'green')
 const roadBar=el(box,'div',null,'roadBar'),notice=el(box,'small',null,'roadNotice'),proof=el(box,'div')
 box.insertBefore?.(roadBar,foot)
 notice.setAttribute('role','status')
 const driver=!r.passenger,active=(r.status||r.d.status)==='confirmed'&&r.stage!=='done'
 let list=[],picked=0,revision,markers=[],retryAt=0,loading=false
 const buttons=[],paths=[tr('Ida|Outbound|Aller|Ida|Hinfahrt'),tr('Regreso|Return|Retour|Volta|Rückfahrt')]
 let animate=true,sequence=0,geo,back=r.displayBack??!!returning(r),z=10,cx=.5,cy=.5,dirty=false,tileError=false
 const merc=([x,y])=>[(x+180)/360,(1-Math.asinh(Math.tan(y*Math.PI/180))/Math.PI)/2]
 const scale=()=>256*2**z
 const size=()=>[stage.clientWidth||390,stage.clientHeight||285]
 function fit(){
 if(!geo)return
 const shape=[...geo.points.filter(Boolean),...(geo.path||[]),...list.flatMap(x=>x.path||[]),...markers.map(p=>[p.x,p.y])].map(merc)
 if(!shape.length)shape.push(merc([-95.36,29.76]))
 const [w,h]=size()
 const x=shape.map(p=>p[0]),y=shape.map(p=>p[1])
 cx=(Math.max(...x)+Math.min(...x))/2;cy=(Math.max(...y)+Math.min(...y))/2
 const ratio=Math.min(Math.max(90,w-120)/(Math.max(...x)-Math.min(...x)||.0001),Math.max(110,h-95)/(Math.max(...y)-Math.min(...y)||.0001))
 z=Math.min(16,Math.max(1,Math.floor(Math.log2(ratio/256))))
 dirty=false;paint()
 }
 function draw(tag       ,attrs                       ,text               ){
 const n=document.createElementNS('http://www.w3.org/2000/svg',tag)
 for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v))
 if(text!=null)n.textContent=String(text)
 svg.append(n)
 }
 function paint(){
 if(!geo)return
 const [w,h]=size(),s=scale(),left=cx*s-w/2,top=cy*s-h/2
 const px=point=>{const [x,y]=merc(point);return [x*s-left,y*s-top]}
 const line=path=>path.map(p=>px(p).join(',')).join(' ')
 const have=new Map(([...tiles.children]             ).map(img=>[img.dataset.key,img]))
 if(stage.clientWidth&&location.protocol!=='file:')for(let i=Math.floor(left/256);i<=(left+w)/256;i++)for(let j=Math.floor(top/256);j<=(top+h)/256;j++){
 if(i<0||j<0||i>=2**z||j>=2**z)continue
 const key=z+'/'+i+'/'+j
 let img=have.get(key)
 if(!img){
 img=el(tiles,'img');img.alt='';img.dataset.key=key;img.draggable=false;img.referrerPolicy='origin'
 img.onerror=()=>{img.hidden=true;if(!tileError&&img.isConnected){tileError=true;notice.textContent=tr('Fondo de calles no disponible.| · Street map unavailable.| · Fond de carte indisponible.| · Mapa indisponível.| · Karte nicht verfügbar.')}}
 img.src='https://tile.openstreetmap.org/'+key+'.png'
 }
 img.style.left=(i*256-left)+'px';img.style.top=(j*256-top)+'px';have.delete(key)
 }
 have.forEach(img=>img.remove())
 svg.setAttribute('viewBox','0 0 '+w+' '+h)
 svg.replaceChildren()
 if(demo&&location.protocol==='file:'){
 // Schematic regional overlay for the offline demonstration.
 const roads=[[[-95.69,29.78],[-95.46,29.78],[-95.36,29.77],[-95.12,29.78]], [[-95.53,29.52],[-95.39,29.72],[-95.36,29.76],[-95.33,29.94],[-95.28,30.1]],[[-95.39,30.1],[-95.39,29.85],[-95.36,29.76],[-95.26,29.65],[-95.12,29.51],[-94.95,29.39],[-94.84,29.29]],[[-95.63,29.59],[-95.49,29.72],[-95.36,29.76],[-95.28,29.85]]]
 for(const path of roads)draw('polyline',{points:line(path),fill:'none',stroke:'#315066','stroke-width':3})
 for(const [name,x,y] of [['HOUSTON',-95.37,29.745],['IAH',-95.35,29.97],['HOBBY',-95.28,29.62],['GALVESTON',-94.82,29.26],['GOLFO',-94.87,29.13],['SUGAR LAND',-95.63,29.55]]){const [a,b]=px([x,y]);draw('text',{x:a,y:b,'font-size':10,fill:'#8ba8b8','text-anchor':'middle','letter-spacing':'1'},name)}
 }
 for(const option of list)if(option!==geo&&option.path)draw('polyline',{points:line(option.path),fill:'none',stroke:'#a9b8ed','stroke-opacity':.75,'stroke-width':4,'stroke-linejoin':'round'})
 if(geo.path||geo.points.every(Boolean)){
 const points=line(geo.path||geo.points)
 for(const [stroke,width] of [['#051e2b',8],[geo.path?'#48ebc7':'#ffc275',4]])draw('polyline',{...(geo.path&&animate?{'data-route':'',pathLength:1}:{}),points,stroke,'stroke-width':width,'stroke-linejoin':'round','stroke-linecap':'round','stroke-dasharray':geo.path?animate?'1':'none':'7 7',fill:'none'})
 }
 animate=false
 const pins=[]
 geo.points.forEach((point,i)=>{
 if(!point)return
 let [x,y]=px(point)
 const marker=i===0?'A':i===geo.points.length-1?'B':String(i)
 const shift=pins.filter(p=>Math.hypot(p[0]-x,p[1]-y)<28).length
 pins.push([x,y]);if(shift){draw('line',{x1:x,y1:y,x2:x+27*shift,y2:y-14,stroke:'white'});x+=27*shift;y-=14}
 draw('circle',{cx:x,cy:y,r:13,fill:i===0?'#56e7cb':i===geo.points.length-1?'#ffbd72':'#f4f9ff',stroke:'#0a1b2a','stroke-width':2})
 draw('text',{x,y:y+4,fill:'#0a1b2a','font-weight':800,'font-size':12,'text-anchor':'middle'},marker)
 })
 for(const p of markers){
  const [x,y]=px([p.x,p.y]),driver=p.side==='driver',color=driver?'#6db6ff':'#f1acff'
  const name=tr(driver?'Conductor|Driver|Chauffeur|Motorista|Fahrer':'Pasajero|Rider|Passager|Passageiro|Fahrgast')
  const offset=driver?-35:34,dx=Math.max(45,Math.min(w-45,x))
  draw('circle',{cx:x,cy:y,r:17,fill:color,opacity:.24})
  draw('circle',{cx:x,cy:y,r:8,fill:color,stroke:'#fff','stroke-width':2})
  if(x<0||y<0||x>w||y>h)continue
  draw('line',{x1:x,y1:y,x2:dx,y2:y+offset,stroke:color,'stroke-width':1.8})
  draw('rect',{x:dx-40,y:y+offset-11,width:80,height:22,rx:10,fill:color})
  draw('text',{x:dx,y:y+offset+4,'text-anchor':'middle','font-size':11,'font-weight':800,fill:'#051e2b'},name)
 }
 }
 box.rideId=r.id;box.rideStage=r.stage
 box.drawPins=rows=>{
  const first=!markers.length||markers.length!==rows.length
  markers=rows
  if(!geo)return
  const outside=markers.some(p=>{const [x,y]=merc([p.x,p.y]),[w,h]=size();return Math.abs(x-cx)*scale()>w/2-28||Math.abs(y-cy)*scale()>h/2-40})
  if(!dirty&&(first||outside))fit();else paint()
 }
 for(const root of document.querySelectorAll?.('.room44')||[])if(root.ridePins?.id===r.id)markers=root.ridePins.rows
 function zoom(delta){z=Math.min(18,Math.max(1,z+delta));dirty=true;paint()}
 for(const [title,glyph,fn] of [[tr('Ampliar|Zoom in|Agrandir|Ampliar|Vergrößern'),'+',()=>zoom(1)],[tr('Reducir|Zoom out|Réduire|Reduzir|Verkleinern'),'−',()=>zoom(-1)],[tr('Ajustar ruta|Fit route|Cadrer|Ajustar|Anpassen'),'◎',fit]]){
 const b=btn(controls,glyph,fn);b.setAttribute('aria-label',title);b.title=title
 }
 let pan
 stage.onpointerdown=e=>{if(!geo||(e.target           ).closest('button,a'))return;stage.setPointerCapture(e.pointerId);pan=[e.clientX,e.clientY,cx,cy]}
 stage.onpointermove=e=>{if(!pan)return;dirty=true;cx=pan[2]-(e.clientX-pan[0])/scale();cy=pan[3]-(e.clientY-pan[1])/scale();paint()}
 stage.onlostpointercapture=stage.onpointercancel=stage.onpointerup=()=>pan=null
 stage.onkeydown=e=>{
 if(!geo||e.target!==stage)return
 if(['+','-','='].includes(e.key))zoom(e.key==='-'?-1:1)
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault();dirty=true
 cx+=(Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'))*40/scale()
 cy+=(Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp'))*40/scale();paint()
 }
 const clock=t=>new Date(t).toLocaleTimeString('en-GB',{timeZone:'America/Chicago',hour:'2-digit',minute:'2-digit'})
 const routeLabel=tr('Ruta|Route|Trajet|Rota|Route')
 const refresh=tr('Actualizar ruta|Refresh route|Actualiser le trajet|Atualizar rota|Route aktualisieren')
 const failure=tr('Sin actualización. Revisa la conexión y vuelve a intentarlo.|No update. Check your connection and retry.|Mise à jour indisponible. Vérifiez la connexion.|Sem atualização. Verifique a conexão.|Keine Aktualisierung. Verbindung prüfen.')
 const stale=tr('Sin actualizar|Out of date|Non actualisé|Desatualizada|Veraltet')
 const noTraffic=tr('Sin tráfico en vivo|No live traffic|Sans trafic en direct|Sem trânsito ao vivo|Ohne Live-Verkehr')
 const live=tr('Tráfico actual|Live traffic|Trafic actuel|Trânsito atual|Live-Verkehr')
 const planned=tr('Tráfico previsto|Traffic forecast|Trafic prévu|Trânsito previsto|Verkehrsprognose')
 const canRoute=active&&driver
 const cacheKey=()=>JSON.stringify([id,back,r.d.gps,r.d.route,r.d.pickup,r.d.back])
 const id=r.id,custom=!!(demo&&r.demo)
 function summary(x){
  if(x.previous||x.checked&&Date.now()-x.checked>300000)return stale
  if(x.source!=='TomTom')return noTraffic
  return (x.planned?planned:live)+(Number.isFinite(x.trafficDelaySeconds)?' +'+Math.ceil(Math.max(0,x.trafficDelaySeconds)/60)+' min':'')
 }
 function show(result,share=false){
  list=result.choices;picked=result.index;revision=result.revision;geo=list[picked]
  const names=back?[...r.d.route].reverse():r.d.route
  legend.textContent='A · '+names[0]+'   →   B · '+names.at(-1)
  stage.hidden=!geo.points.some(Boolean)
  credit.hidden=location.protocol==='file:'
  roadBar.replaceChildren()
  if(geo.checked){
   const items=driver?list:[geo]
   for(const [i,x] of items.entries()){
    if(!x.path)continue
    const chosen=x===geo,n=r.passenger?(x.index??0):i
    const title=(chosen?'✓ ':'')+routeLabel+' '+(n+1)
    const card=canRoute&&list.length>1?btn(roadBar,'',()=>select(i),'roadCard'):el(roadBar,'div',null,'roadCard')
    card.classList.toggle('current',chosen)
    if(card.tagName==='BUTTON'){
     card.setAttribute('aria-pressed',String(chosen))
     card.disabled=chosen||!!x.previous
    }
    el(card,'span',title)
    el(card,'b',x.minutes+' min')
    el(card,'span',Number(x.miles).toFixed(1)+' mi')
    const delay=summary(x)
    if(items.length>1&&x.source==='TomTom')el(card,'small',delay)
   }
  }
  let text
  if(!geo.points.every(Boolean))text=tr('Faltan coordenadas. Verifica las direcciones.|Missing coordinates. Check addresses.|Coordonnées manquantes. Vérifiez les adresses.|Faltam coordenadas. Verifique os endereços.|Koordinaten fehlen. Adressen prüfen.')
  else if(!geo.path)text=tr('Línea directa · Ruta vial no disponible|Straight line · Road route unavailable|Ligne directe · Itinéraire indisponible|Linha direta · Rota indisponível|Luftlinie · Keine Straßenroute')
  else if(!geo.checked)text=tr('Trazado aproximado|Approximate route|Trajet indicatif|Trajeto aproximado|Ungefähre Route')+' · '+noTraffic
  else{
   const eta=geo.departure+geo.minutes*60000
   const arrival=tr('Llegada|Arrival|Arrivée|Chegada|Ankunft')
   const when=geo.planned?arrival+' '+clock(eta)+' CT':tr('Desde el origen|From pickup|Depuis le départ|Desde a origem|Ab Ausgangspunkt')
   text=[geo.source,summary(geo),clock(geo.checked)+' CT',geo.previous?'':when,geo.approximate?tr('Puntos aproximados|Approximate stops|Arrêts indicatifs|Paradas aproximadas|Ungefähre Halte'):''].filter(Boolean).join(' · ')
  }
  foot.textContent=text
  if(result.outage)notice.textContent=failure
  else if(tileError)notice.textContent=tr('Fondo de calles no disponible|Street map unavailable|Fond de carte indisponible|Mapa indisponível|Karte nicht verfügbar')
  animate=true;dirty?paint():fit()
  if(share&&demo&&canRoute&&geo.path&&geo.checked){
   const saved=routeCache.get(cacheKey())
   if(saved&&saved.result.choices===list)saved.result.index=picked
   demoRoads.share(r,Number(back),geo,picked)
  }
 }
 async function select(index){
  if(loading||index===picked||!canRoute)return
  const ticket=++sequence
  loading=true;roadBar.setAttribute('aria-busy','true')
  try{
   const res=demo?{choices:list,index}:await api('chooseRoute',{id,back,index,revision})
   if(ticket!==sequence||!box.isConnected)return
   show(res,true)
   notice.textContent=tr('Ruta elegida · La tarifa no cambia|Route selected · Fare unchanged|Trajet choisi · Tarif inchangé|Rota escolhida · Preço mantido|Route ausgewählt · Preis unverändert')
  }catch{notice.textContent=failure;retryAt=0}
  finally{loading=false;roadBar.removeAttribute('aria-busy')}
 }
 async function loadLine(reverse,reload=false,traffic=false){
  if(loading&&!reload&&back===reverse)return
  const ticket=++sequence,changed=back!==reverse
  if(changed)chooseTrip?.(reverse)
  back=reverse;box.displayBack=back;loading=true;notice.textContent='';proof.replaceChildren()
  buttons.forEach((b,i)=>{b.className=+reverse===i?'chosenMap':'';b.setAttribute('aria-pressed',String(+reverse===i));b.disabled=traffic})
  if(trafficButton)trafficButton.disabled=true
  if(reloadButton)reloadButton.disabled=true
  const key=cacheKey()
  const shared=(r.shared||r.d.shared)?.[Number(back)]
  const pins=r.d.gps||r.d.route.map(()=>null)
  const points=back?[...pins].reverse():pins
  const baseline=shared||{points,path:!back&&!r.newDestination0&&!r.newDestination1?r.d.routePath:null}
  if(!geo||changed){
   dirty=false;tileError=false
   show({choices:[baseline],index:0})
  }
  try{
   if(!driver&&(!demo||shared||r.d.reference!=='DR-00003'))return
   if(!active&&baseline.path&&!reload)return
   const saved=routeCache.get(key)
   if(!reload&&saved&&Date.now()-saved.at<120000&&demo&&driver){show(saved.result,true);return}
   notice.textContent=tr('Consultando ruta…|Checking route…|Calcul du trajet…|Calculando rota…|Route wird berechnet…')
   let result
   if(demo){
    const schedule=r.d.schedule?.[Number(back)]||RideModel.instant(back?r.d.back:r.d.pickup)
    const deploy=location.protocol!=='file:'&&points.every(RideMaps.valid)
    if(!deploy||custom&&!reload||!active&&!reload){
     if(driver&&!baseline.path){const sample=await api('map',{id,back});result={index:0,choices:[sample]}}
     else result={index:0,choices:[baseline]}
    }else{
     const depart=schedule>Date.now()+120000&&!r.stage?.endsWith('riding')?schedule:null
     const options=await demoRoads.lookup(points,traffic,depart,proof)
     if(traffic)options.push(...list.filter(x=>x.source==='OSRM').slice(0,2))
     const previous=options.findIndex(x=>x.source===geo?.source&&JSON.stringify(x.path)===JSON.stringify(geo?.path))
     result={choices:options,index:Math.max(0,previous)}
    }
   }else if(canRoute)result=await api('routes',{id,back})
   else result={index:0,choices:[await api('map',{id,back})]}
   if(ticket!==sequence||!box.isConnected)return
   if(demo&&result.choices[0]?.checked){
    if(routeCache.size>=10)routeCache.delete(routeCache.keys().next().value)
    routeCache.set(key,{result,at:Date.now()})
   }
   notice.textContent='';show(result,true)
  }catch{
   if(ticket!==sequence)return
   if(!geo.path&&demo&&driver&&!custom)try{show({index:0,choices:[await api('map',{id,back})]})}catch{}
   notice.textContent=failure
  }finally{
   if(ticket===sequence){
    loading=false;retryAt=Date.now()+120000
    if(trafficButton)trafficButton.disabled=false
    if(reloadButton)reloadButton.disabled=false
    buttons.forEach(b=>b.disabled=false)
   }
  }
 }
 if(r.d.back)paths.forEach((name,i)=>buttons.push(btn(choices,name,()=>loadLine(!!i))))
 const reloadButton=driver?btn(choices,'↻ '+routeLabel,()=>loadLine(back,true)):null
 if(reloadButton){reloadButton.title=refresh;reloadButton.setAttribute('aria-label',refresh)}
 const trafficButton=demo&&canRoute&&r.d.gps?.length===2&&r.d.gps.every(RideMaps.valid)&&previewMapConfig.traffic&&location.protocol!=='file:'?btn(choices,tr('Tráfico|Traffic|Trafic|Trânsito|Verkehr'),()=>loadLine(back,true,true)):null
 if(trafficButton)trafficButton.title='TomTom · '+live+' / '+planned
 const launch=btn(box,tr('Mostrar mapa|Show map|Voir la carte|Ver mapa|Karte anzeigen'),()=>{launch.hidden=true;stage.hidden=false;loadLine(back)},'primary')
 stage.hidden=true
 if(typeof ResizeObserver!=='undefined'){
  const observer=new ResizeObserver(()=>{if(!stage.isConnected)return observer.disconnect();if(geo&&stage.clientWidth)dirty?paint():fit()})
  observer.observe(stage)
 }
 if(r.passenger||active||parent.open||innerWidth>800&&parent.open!==false)launch.click()
 else if(parent.tagName==='DETAILS')parent.addEventListener('toggle',()=>{if(parent.open&&!launch.hidden)launch.click()})
 if(typeof globalThis.matchMedia==='function'&&active){
  const timer=setInterval(()=>{
   if(!box.isConnected)return clearInterval(timer)
   if(document.hidden||!box.getClientRects().length||loading)return
   if(canRoute&&!demo&&Date.now()>=retryAt&&(!geo?.planned||Date.now()>=geo.departure-900000))loadLine(back,true)
   else if(geo?.checked&&Date.now()-geo.checked>300000&&!foot.textContent.includes(stale))show({choices:list,index:picked,revision})
  },15000)
 }
 return reverse=>{launch.hidden=true;stage.hidden=false;loadLine(reverse)}
}

const el=(p,tag,text,cls)=>RideSuite.el(p,tag,text,null,cls),btn=(p,text,fn,cls)=>RideSuite.el(p,'button',text,fn,cls),returning=r=>r.stage?.startsWith('return_')

const previewMapConfig={"routing":"https://router.project-osrm.org/route/v1/driving/","siteKey":"0x4AAAAAAG510FTJnKZiyteD","traffic":"https://dagmar-rides-traffic.dagmar8812.workers.dev/route"};
// Public demo only. No account keys, rider contact data or location pins.
const demoRoads=(()=>{
 let script
 async function lookup(points,traffic,depart,host){
  if(!points.every(RideMaps.valid)||points.length<2)throw Error()
  let data
  if(traffic){
   if(points.length!==2||!previewMapConfig.traffic)throw Error()
   if(!window.turnstile){
    script||=new Promise((resolve,reject)=>{
     const tag=document.createElement('script')
     tag.onload=resolve;tag.onerror=reject;tag.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
     document.head.append(tag)
    })
    await Promise.race([script,new Promise((_,fail)=>setTimeout(fail,12000))])
   }
   let widget
   const turnstileToken=await new Promise((resolve,reject)=>{
    const timeout=setTimeout(reject,90000)
    widget=turnstile.render(host,{sitekey:previewMapConfig.siteKey,size:'compact',callback:t=>{clearTimeout(timeout);resolve(t)},'error-callback':()=>{clearTimeout(timeout);reject()}})
   }).finally(()=>{if(widget!=null)turnstile.remove(widget)})
   if(!host.isConnected)throw Error()
   const res=await fetch(previewMapConfig.traffic,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({origin:points[0],destination:points.at(-1),turnstileToken,departAt:depart?new Date(depart).toISOString():null}),signal:AbortSignal.timeout(12000)})
   if(!res.ok)throw Error()
   const j=await res.json()
   data=[{geometry:j.geometry,distance:j.distanceMeters,duration:j.durationSeconds,trafficDelaySeconds:j.trafficDelaySeconds}]
  }else{
   const u=previewMapConfig.routing+points.map(p=>p.join(',')).join(';')+'?alternatives=true&geometries=geojson&overview=simplified'
   const res=await fetch(u,{signal:AbortSignal.timeout(8500),referrerPolicy:'origin'})
   if(!res.ok)throw Error()
   data=(await res.json()).routes
  }
  const choices=data.filter(x=>x.duration>0&&x.distance>0&&x.geometry?.coordinates?.length>1&&x.geometry.coordinates.every(RideMaps.valid)).slice(0,3).map(x=>({
   source:traffic?'TomTom':'OSRM',points,path:x.geometry.coordinates.filter((_,i,a)=>i%Math.ceil(a.length/1800)===0||i===a.length-1),
   minutes:Math.ceil(x.duration/60),miles:x.distance/1609.344,trafficDelaySeconds:x.trafficDelaySeconds,planned:!!depart,departure:depart||Date.now(),checked:Date.now()
  })).sort((a,b)=>a.minutes-b.minutes)
  if(!choices.length)throw Error()
  return choices
 }
 // The public example synchronizes only computed road lines. Never GPS.
 const preview='rides.tour.houston.v1'
 const sample=id=>id==='DR-00003'
 let channel
 function start(){
  if(!channel&&typeof BroadcastChannel==='function'&&location.protocol!=='file:')channel=new BroadcastChannel(preview)
 }
 function share(r,leg,choice,index){
  if(!r.demo&&!sample(r.id))return
  const map={...r.shared,[leg]:{...choice,index,revision:crypto.randomUUID()}}
  r.shared=map
  if(r.demo){RidePreview.patch(r.id,{shared:map});return}
  start()
  try{sessionStorage.setItem(preview,JSON.stringify(map))}catch{}
  channel?.postMessage(map)
  if(channel)channel.onmessage=e=>{if(e.data==='read')channel.postMessage(map)}
 }
 function listen(apply){
  start()
  const valid=x=>x&&typeof x==='object'&&Object.values                                                  (x).every(c=>c?.checked>Date.now()-3600000&&Array.isArray(c.path)&&c.path.length<=2000&&c.path.every(RideMaps.valid)&&c.points?.length===2&&c.points.every(RideMaps.valid))
  if(channel){
   channel.onmessage=e=>{if(valid(e.data)){try{sessionStorage.setItem(preview,JSON.stringify(e.data))}catch{}apply(e.data)}}
   channel.postMessage('read')
  }
  try{const x=JSON.parse(sessionStorage.getItem(preview));if(valid(x))apply(x)}catch{}
 }
 return {lookup,share,listen}
})()
;
// The preview stores only the route and simulated status in this tab. No contact data or payment credentials.
globalThis.RidePreview=(()=>{
 const key='rides.preview.requests.v1'
 let channel
 const list=()=>{try{return JSON.parse(sessionStorage.getItem(key)||'[]').filter(x=>Date.now()-x.created<86400000)}catch{return []}}
 const get=id=>list().find(r=>r.id===id)
 const watch=new Set                                    ()
 function write(r,broadcast=true){
  const all=list().filter(x=>x.id!==r.id)
  if(!r.deleted)all.unshift(r)
  sessionStorage.setItem(key,JSON.stringify(all.slice(0,15)))
  if(broadcast)channel?.postMessage(r)
  else for(const f of watch)f(r)
 }
 if(typeof globalThis.matchMedia==='function'&&typeof BroadcastChannel==='function'&&location.protocol!=='file:'&&(typeof config==='undefined'||!config.api)){
  channel=new BroadcastChannel('rides.demo.changes.v1')
  channel.onmessage=e=>{if(e.data?.id&&e.data.demo===true)write(e.data,false)}
 }
 const patch=(id,changes)=>{const r=get(id);if(r)write({...r,...changes,updated:Date.now()})}
 function create(d){
  const {route,routePath,gps,pickup,back,passengers,bags,miles,minutes,inputs,estimate,tip,comm,language,preferences}=d
  const id=crypto.randomUUID(),created=Date.now()
  const body=JSON.stringify({route,routePath,gps,pickup,back,passengers,bags,miles,minutes,inputs,estimate,tip,comm,language,preferences:{...preferences,guest:undefined},name:'Alex Morgan · Demo',email:'alex@example.com',phone:'+17135550120',tipPolicy:'T44',waitPolicy:'W43'})
  write({demo:true,id,created,updated:created,status:'pending',stage:'waiting',payment:'none',body,access:'demo',push:'Demo',sync:'Demo'})
  return id
 }
 return {get,list,watch,create,patch,forget:id=>patch(id,{deleted:true}),path:r=>({pending:'pending',awaiting_payment:'payment',confirmed:'myreservations'}[r.status]||'myreservations')+'.html?request='+encodeURIComponent(r.id)}
})()
;
/* Shared passenger/driver pricing, version 4.1. Prices in integer US cents. */
globalThis.DR=(()=>{
const policy='DR-2026-12-v2'
const schedule=[[60,0],[30,35],[15,50],[-Infinity,75]]
const refs                                =[
 ['IAH → Houston',21,30,7900],['HOU → Houston',17,29,5800],
 ['HOU → Galveston',42,52,10700],['Houston → Galveston',54,64,18000]
]
function reference(route         ,miles       ){
 if(route.length!==2)return null
 const [a,b]=route.map(x=>x.toLowerCase()),airport=/\biah\b|bush intercontinental/.test(a)?1:/\bhou\b|hobby airport/.test(a)?2:0
 if(/\b(iah|hou)\b|airport|intercontinental/.test(b))return null
 const index=/galveston/.test(b)?(airport===2?2:!airport&&/houston/.test(a)?3:-1):/houston/.test(b)?airport-1:-1
 const ref=refs[index]
 return ref&&Math.abs(miles/ref[1]-1)<=.15?ref:null
}
function leg({time,miles,minutes,route,traffic,weather,holiday,event,live,period}                                                                                                                                                      ){
 const h=Number(time.slice(11,13)),wd=new Date(time.slice(0,10)+'T12:00Z').getUTCDay()%6!==0
 const rush=wd&&((h>=7&&h<9)||(h>=16&&h<19))
 const night=!period||period==='auto'?h<6||h>=22:period==='dawn'||period==='night'
 const tr=live?0:traffic==='heavy'?7:traffic==='medium'?3:traffic==='normal'?0:rush?7:wd&&(h===6||h===9||h===15||h===19)?3:0
 const wx=weather==='severe'?6:weather==='rain'?3:0
 const factors=[night?4:0,tr,wx,event?6:0,holiday?4:0]
 const percent=Math.min(15,factors.reduce((a,b)=>a+b,0))
 const duration=minutes+Math.max(0,route.length-2)*3
 const floor=Math.max(1400,Math.ceil((76*miles*1.2+40*(duration+10)+30)/.971))
 const base=Math.round((450+130*miles+35*duration)*(100+percent)/100)
 const ref=reference(route,miles)
 const target=ref?Math.floor(.9*ref[3]):Infinity
 return {floor,base,ref,percent,factors,cents:Math.max(floor,Math.min(base,target))}
}
function quote(d            ){
 const legs=[d.pickup,d.back].filter(Boolean).map((time,i)=>{
 const a=d.inputs?.[i]||{}
 return leg({time,miles:d.miles,minutes:d.minutes,route:i?d.route.slice().reverse():d.route,traffic:a.traffic,weather:a.weather,period:a.period,live:!i&&a.live===true,event:a.event===true,holiday:a.holiday===true})
 })
 return {legs,cents:legs.reduce((s,a)=>s+a.cents,0),floor:legs.reduce((s,a)=>s+a.floor,0)}
}
function cancel({total,returnCents=0,first,second,paidAt,stage,arrivedAt,driver,now}            ){
 const back=stage.startsWith('return_')
 if(['riding','return_riding','done'].includes(stage))return null
 const time=back?second:first
 const minutes=(time-now)/60000
 const basis=back?returnCents:total-returnCents
 const late=now>time+600000&&(!arrivedAt||arrivedAt>time+600000)
 const free=driver||!paidAt||now-paidAt<300000||late
 const [,rate]=free?schedule[0]:schedule.find(([lower])=>minutes>=lower)
 const fee=Math.round(basis*rate/100)
 return {rate,basis,fee,refund:paidAt?(back?returnCents:total)-fee:0,late,back}
}
function noShow(opts            ){
 const p=cancel(opts)
 if(!p||p.late||!opts.paidAt||!opts.arrivedAt||!['arrived','return_arrived'].includes(opts.stage)||opts.now-opts.paidAt<300000)return null
 const t=p.back?opts.second:opts.first
 if(opts.now<Math.max(opts.arrivedAt,t)+600000)return null
 return {...p,rate:100,fee:p.basis,refund:p.refund+p.fee-p.basis}
}
return {policy,schedule,refs,reference,leg,quote,cancel,noShow}
})()
;
// Shared 4.2 estimator. Currency inputs are USD. Monetary results use cents.
globalThis.RideModel=(()=>{
const defaults={
 mode:'itemized',perMile:.76,gas:2.91,mpg:22,maintenance:.0929,tires:.025,depreciation:.3173,
 insurance:152.75,fixed:69.58,monthlyMiles:3000,hourly:30,minimumHourly:25,startup:1.5,prep:7,boarding:3,
 stop:3,airport:7,port:8,fallbackMiles:5,fallbackMins:12,standby:45,
 minimum:14,base:4.5,mileRate:1.30,minuteRate:.35,cardPct:2.9,cardFixed:.30,discount:8,
 emptyAfter:0,baseGPS:null,dayGPS:null,change:10,useGPS:false
}
const bounds={change:[0,24],perMile:[.05,10],gas:[.1,25],mpg:[1,150],maintenance:[0,5],tires:[0,5],depreciation:[0,10],insurance:[0,30000],fixed:[0,30000],monthlyMiles:[1,50000],minimumHourly:[25,300],hourly:[25,300],startup:[0,150],prep:[0,120],boarding:[0,120],stop:[0,120],airport:[0,120],port:[0,120],fallbackMiles:[0,500],fallbackMins:[0,720],standby:[0,360],minimum:[1,500],base:[0,200],mileRate:[0,20],minuteRate:[0,10],cardPct:[0,15],cardFixed:[0,5],discount:[0,25],emptyAfter:[0,100]}
const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=180&&Math.abs(p[1])<=90
function config(v                         ={}){
 const p={...defaults}
 for(const [k,[min,max]] of Object.entries(bounds)){
 const n=v[k]??p[k]
 if(!Number.isFinite(n)||n<min||n>max)throw Error(k)
 p[k]=n
 }
 if(p.hourly<p.minimumHourly)throw Error('hourly')
 p.mode=v.mode==='flat'?'flat':'itemized'
 if(v.baseGPS!=null&&!point(v.baseGPS))throw Error('baseGPS')
 if(v.dayGPS!=null&&!point(v.dayGPS))throw Error('dayGPS')
 p.dayGPS=v.dayGPS||null;p.baseGPS=v.baseGPS||null;p.useGPS=v.useGPS===true
 return p
}
function costs(p){
 const fuel=p.gas/p.mpg,fixed=(p.insurance+p.fixed)/p.monthlyMiles
 const unit=p.mode==='flat'?p.perMile:fuel+fixed+p.maintenance+p.tires+p.depreciation
 return {unit,fuel,fixed}
}
const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago',dateStyle:'short',timeStyle:'short',hourCycle:'h23'})
const ct=ms=>fmt.format(ms).replace(' ','T')
function instant(s       )                 {
 if(!s)return
 return [5,6].map(h=>Date.parse(s+'Z')+h*3600000).find(ms=>Number.isFinite(ms)&&ct(ms)===s)
}
function traffic(time,manual){
 if(manual==='normal')return 0
 if(manual==='heavy')return .25
 if(manual==='medium')return .12
 const m=+time.slice(11,13)*60+Number(time.slice(14,16)),day=new Date(time.slice(0,10)+'T12:00Z').getUTCDay()
 if(day===0||day===6)return m>=660&&m<1140?.08:0
 return m>=420&&m<540||m>=960&&m<1140?.23:m>=360&&m<600||m>=900&&m<1200?.1:0
}
function fallback(mi,minutes,time,manual,source='model'){
 const pct=traffic(time,manual)
 return {miles:mi,minutes:Math.ceil(minutes*(1+pct)),free:minutes,source,delay:Math.ceil(minutes*pct)}
}
function weather(period){
 if(!period)return 'unknown'
 const sky=(period.shortForecast||'').toLowerCase()
 const mph=Math.max(0,...(String(period.windSpeed||'').match(/\d+/g)||[]).map(Number))
 return /thunder|tornado|hail|freezing|sleet|hurricane|blizzard|flood|snow/.test(sky)||mph>=45?'severe':/rain|shower|drizzle/.test(sky)||period.probabilityOfPrecipitation?.value>=55?'rain':'clear'
}
function zones(text){
 return {airport:/\b(iah|hou|airport|aeropuerto|intercontinental|george bush)\b/i.test(text),
 port:/cruise|crucero|port of galveston|puerto de galveston|terminal (10|16|25|28)/i.test(text)}
}
function fare(d            ,models                     =[],settings                         ={},now=Date.now()){
 const p=config(settings),{unit}=costs(p),hr=p.hourly/60
 const legs=[]
 for(const [i,time] of [d.pickup,d.back].filter(Boolean).entries()){
 const when=instant(time),a=d.inputs?.[i]||{},m=models[i]||{}
 const route=i?d.route.slice().reverse():d.route
 const travel=m.travel||(!i&&a.live?{miles:d.miles,minutes:d.minutes,source:'proxy'}:fallback(d.miles,d.minutes,time,a.traffic))
 const zonesHere=zones(route.join(' ')),pick=zones(route[0])
 const gap=i?Math.round((when-legs[0].end)/60000):null
 const stay=!!i&&gap>=0&&gap<=p.standby
 let approach=stay?{miles:0,minutes:0,source:'standby'}:m.approach||fallback(p.fallbackMiles,p.fallbackMins,time,'auto','allowance')
 const wait=stay?gap:0,prep=stay?0:p.prep
 const stopMinutes=Math.max(0,route.length-2)*p.stop
 const load=stay?0:p.boarding+Math.max(pick.airport?p.airport:0,pick.port?p.port:0)
 const returnEmpty=!!d.back&&!i?0:p.emptyAfter/100
 const reposition=m.reposition||{miles:travel.miles*returnEmpty,minutes:Math.round(travel.minutes*returnEmpty)}
 const miles=travel.miles+approach.miles+reposition.miles
 const drive=travel.minutes+stopMinutes
 const totalMins=prep+load+approach.minutes+drive+wait+reposition.minutes
 const depart=when-(prep+load+approach.minutes)*60000
 const end=when+(drive+reposition.minutes)*60000
 const tight=i&&gap>=0&&!stay&&depart<legs[0].end
 const hour=+time.slice(11,13),day=new Date(time.slice(0,10)+'T12:00Z').getUTCDay()
 const late=!a.period||a.period==='auto'?hour<6||hour>=22:['night','dawn'].includes(a.period)
 const weather=m.weather||a.weather||'unknown'
 const event=m.event??a.event
 const short=(when-now)/60000
 const factors={night:late?4:0,weekend:(day===5&&hour>=19||day===6&&hour>=17||day===0&&hour<3)?3:0,
 urgent:short>=0&&short<90?3:0,holiday:m.holiday||a.holiday?4:0,
 event:event?6:0,weather:weather==='severe'?6:weather==='rain'?3:0}
 const percent=Math.min(15,Object.values(factors).reduce((a,b)=>a+b,0))
 const fees=m.fees||{tolls:0,parking:0,access:0}
 const extras=fees.tolls+fees.parking+fees.access
 const vehicle=unit*miles,labor=totalMins*hr,start=stay?0:p.startup
 const feeFixed=i?0:p.cardFixed
 // Hourly protection is based on the whole job, including unpaid time.
 const vehicleCents=Math.round(vehicle*100),startupCents=Math.round(start*100),extraCents=Math.round(extras*100)
 const operating=vehicleCents+startupCents+extraCents
 const gross=(outlay,minutes,rate)=>Math.max(Math.ceil(p.minimum*100),Math.ceil((outlay+Math.ceil(minutes*rate*100/60)+Math.round(feeFixed*100))/(1-p.cardPct/100)))
 const floor=gross(operating,totalMins,p.minimumHourly)
 const aim=gross(operating,totalMins,p.hourly)
 const moving=travel.miles*p.mileRate+drive*p.minuteRate
 const base=Math.round(100*((stay?0:p.base)+moving+extras))
 // A long approach is a dispatch problem, not an unrestricted customer supplement.
 const standardMi=Math.min(approach.miles,3),standardMin=Math.min(approach.minutes,8)
 const normal=gross(Math.round(unit*(travel.miles+standardMi)*100)+startupCents+extraCents,prep+load+standardMin+drive+wait,p.hourly)
 const add=Math.max(0,Math.round(moving*percent))
 const fair=Math.max(normal,Math.min(base,normal+200))+Math.min(400,Math.ceil(Math.max(0,aim-normal)*.20))+add
 const ref=DR.reference(route,travel.miles)
 const baseOffer=Math.min(aim+add,fair)
 const cents=Math.max(floor,baseOffer)
 const processing=Math.round(cents*p.cardPct/100+100*feeFixed)
 const net=cents-processing-operating
 const flags=[]
 if((gap!==null&&gap<0)||tight)flags.push('overlap')
 if(!stay&&depart<now)flags.push('short')
 if(m.previousEnd&&depart<m.previousEnd&&!stay)flags.push('previous')
 if(weather==='severe')flags.push('severe')
 if(!m.weather||weather==='unknown')flags.push('forecast')
 if(approach.source==='allowance')flags.push('base')
 
 if(m.conflict)flags.push('overlap')
 if(m.tollRoad&&!fees.tolls)flags.push('toll')
 const centsOf=x=>Math.round(x*100)
 legs.push({cents,floor,base,ref,fair,baseOffer,aim,operating,when,depart:stay?legs[0].end:depart,end,travel,approach,reposition,origin:stay?'standby':m.origin||'allowance',
 miles,totalMins,drive,prep,wait,load,stopMinutes,percent,factors,weather,event:m.eventName||a.eventName||'',
 components:p.mode==='itemized'?{fuel:centsOf(miles*p.gas/p.mpg),maintenance:centsOf(miles*p.maintenance),tires:centsOf(miles*p.tires),depreciation:centsOf(miles*p.depreciation),insurance:centsOf(miles*p.insurance/p.monthlyMiles),fixed:centsOf(miles*p.fixed/p.monthlyMiles)}:null,
 vehicle:centsOf(vehicle),labor:centsOf(labor),startup:centsOf(start),processing,fees,extras:centsOf(extras),net,margin:net-centsOf(labor),
 flags:[...new Set(flags)],unit,airport:zonesHere.airport,port:zonesHere.port})
 }
 const sum=k=>legs.reduce((s,l)=>s+l[k],0)
 const floor=sum('floor'),minutes=sum('totalMins'),aim=sum('aim')
 const provided=['uber','lyft'].map(k=>d.market?.[k]).filter(n=>Number.isSafeInteger(n)&&n>=100&&n<=9999999)
 const historical=legs.every(l=>l.ref)?legs.reduce((s,l)=>s+l.ref[3],0):null
 const benchmark=provided.length?Math.min(...provided):historical
 const marketCap=benchmark?Math.floor(benchmark*(1-p.discount/100)):null
 const softCap=Math.min(sum('fair'),marketCap??Infinity)
 // A supplied equivalent XL quote can support a smaller discount, never a loss.
 const ceiling=provided.length&&floor>softCap&&floor<=Math.floor(benchmark*.99)?floor:softCap
 const viable=ceiling>=floor
 const cents=viable?Math.max(floor,Math.min(sum('baseOffer'),ceiling)):floor
 const common=cents-floor
 const weights=legs.map(l=>Math.max(0,l.cents-l.floor))
 const delta=weights.reduce((a,b)=>a+b,0)
 // One checkout covers both legs. Split the rounded percentage, never the fixed cost.
 const processing=fee({pct:p.cardPct,fixed:p.cardFixed},cents)
 let unassigned=processing
 let left=common
 legs.forEach((l,i)=>{
 const plus=i===legs.length-1?left:Math.min(left,Math.round(common*weights[i]/(delta||1)))
 l.cents=l.floor+plus;left-=plus
 l.processing=i===legs.length-1?unassigned:Math.round(l.cents*p.cardPct/100)+Math.round(p.cardFixed*100)
 unassigned-=l.processing
 l.costWithStripe=l.operating+l.processing
 l.net=l.cents-l.processing-l.operating;l.margin=l.net-l.labor
 })
 const net=sum('net'),netHour=net*60/Math.max(1,minutes)
 const suggestedHour=Math.round(netHour)/100
 const thresholdHour=hourAt({minutes,operating:sum('operating'),pct:p.cardPct,fixed:p.cardFixed},ceiling)
 const gap=Math.max(0,floor-ceiling)
 const perMinute=(p.minimumHourly/60+unit*25/60)*100
 const trim=Math.ceil(gap*(1-p.cardPct/100)/perMinute)
 return {v:42,at:now,processing,costWithStripe:sum("operating")+processing,legs,cents,floor,aim,viable,ceiling,benchmark,historical:!provided.length&&!!historical,market:d.market||{},discount:p.discount,trim,gap,thresholdHour,suggestedHour,minimumHourly:p.minimumHourly,hourly:p.hourly,operating:sum('operating'),pct:p.cardPct,fixed:p.cardFixed,net,margin:sum('margin'),miles:sum('miles'),minutes}
}
function fee(q                            ,cents       ){
 if(!cents)return 0
 return Math.round(cents*(q.pct??2.9)/100+1e-8)+Math.round(100*(q.fixed??.30))
}
function hourAt(q                                                          ,cents       ){
 const net=cents-fee(q,cents)-q.operating
 return Math.round(net*60/Math.max(1,q.minutes))/100
}
return {config,defaults,bounds,costs,point,ct,instant,traffic,fallback,weather,zones,fare,hourAt,fee}
})()
;
const demoTrip=true
function demoStart(done=false){
 if(typeof globalThis.matchMedia==='function'&&params.has('request')){
 const id=params.get('request')
 const apply=r=>{
  if(!r||r.deleted){location.replace('pending.html');return}
  const b=JSON.parse(r.body)
  data={...b,...r,reference:r.id.slice(0,8),gifts:r.gifts||[],club:{member:'demo0044',balance:3},enabled:true,holdAllowance:0,tip:r.tipCents||b.tip||0,tipKind:b.tip?'booking':null,tipPayment:r.payment,proposed:r.changeRequest}
  data.schedule=[b.pickup,b.back].filter(Boolean).map(RideModel.instant)
  data.grace=[b.route[0],b.route.at(-1)].map(a=>RideModel.zones(a).airport||RideModel.zones(a).port?15:5)
  if(!data.cents&&data.status==='pending')data.cents=0
  render()
 }
 RidePreview.watch.add(r=>{if(r.id===id)apply(r)})
 $('refresh').onclick=()=>apply(RidePreview.get(id))
 picker.show(0,'reset');apply(RidePreview.get(id));return
 }
 $('demoBar').hidden=false
 $('restart').onclick=()=>demoStart(false)
 $('finish').onclick=()=>demoStart(true)
 $('termsOK').checked=false;$('holdChoice').checked=false
 $('refresh').onclick=()=>render()
 const paired=typeof params!=='undefined'&&params.get('preview')==='4'
 const ctNow=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago',dateStyle:'short',timeStyle:'short',hourCycle:'h23'})
 const date=ctNow.format(Date.now()+86400000).slice(0,10)
 const at=paired?[5,6].map(h=>Date.parse(date+'T14:10Z')+h*3600000).find(t=>ctNow.format(t).endsWith('14:10')):Date.now()-12*60000
 const time=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago',dateStyle:'short',timeStyle:'short'}).format(new Date(at))
 data={tipPolicy:'T44',gifts:[],club:{member:'demo0044',balance:done?4:3},reference:'TEST0044',status:done?'confirmed':'awaiting_payment',grace:[5],schedule:[at],holdAllowance:done?0:1500,enabled:true,pickup:time.replace(' ','T'),back:'',stage:done?'done':'waiting',cents:4048,tip:0,payment:done?'paid':'due'}
 if(params.get('preview')==='3'){
  const gps=[[-95.461,29.741],[-95.362,29.751]],today=ctNow.format(Date.now()).slice(0,10)
  Object.assign(data,{reference:'DR-00003',route:['The Galleria','Toyota Center'],gps,miles:9,minutes:21,status:'confirmed',stage:'waiting',cents:6200,payment:'paid',back:today+'T23:00',pickup:today+'T19:00',grace:[5,5]})
  data.schedule=[data.pickup,data.back].map(RideModel.instant)
  $('demoBar').hidden=true
  demoRoads.listen(shared=>{data.shared=shared;render()})
  picker.show(0,'reset');render();return
 }
 if(paired){data.cents=9200;data.reference='DR-00004'}
 data.outlook=RideOutlook.make({...data,route:['Houston','IAH'],minutes:36},[{travel:{minutes:36,delay:8,source:'historical',checked:Date.now()}}],[],[])
 $('error').textContent='';$('runDemo').hidden=true
 picker.show(0,'reset')
 render()
}
function demoAction(pay        ,cancel        ,after        ,tip       ){
 if(pay||after){
 const held=pay?holdValue():0
 data.tip=tip;data.tipKind=tip?after?'after':'booking':null
 data.payment=data.tipPayment=held?'held':'paid'
 if(pay){data.holdMax=held;signal48(held?'held':'paid')}
 data.holdAllowance=0;data.status='confirmed';data.stage=after?'done':'waiting'
 $('termsOK').checked=false
 if(pay){
 if(params.get('request')){
 data.stage='waiting';RidePreview.patch(params.get('request'),{status:data.status,payment:data.payment,paid:Date.now(),stage:data.stage,tipCents:tip,tipKind:data.tipKind})
 render();scrollTo(0,0);return
 }
 const next=$('runDemo');next.hidden=false;next.textContent='Simular llegada y 12 minutos de espera'
 next.onclick=()=>{
 if(data.stage==='waiting'){
 data.stage='arrived';data.arrival0=Date.now()-12*60000;data.schedule=[data.arrival0]
 next.textContent='Simular embarque y fin del viaje';render();return
 }
 data.board0=Date.now()
 const amount=RideWait.current(data,data.board0-1)?.mins||0
 data.amount0=data.waitCents=amount*50
 data.stage='done';data.payment=data.tipPayment='paid'
 data.waitPayment=held?'paid':'due'
 if(held)data.holdTarget=data.cents+data.tip+data.waitCents
 next.hidden=true;render()
 }
 }
 }
 $('error').textContent=''
 render()
}
;const demo=demoTrip
const langs=['es','en','fr','pt','de']
const words={
 hold:'Autorizar ahora y pagar al finalizar|Authorize now and pay at completion|Autoriser puis payer en fin de course|Autorizar agora e pagar ao finalizar|Jetzt autorisieren, nach Fahrt zahlen',
 maximum:'Retención máxima|Maximum hold|Autorisation maximale|Retenção máxima|Maximale Reservierung',
 held:'Reserva garantizada · Fondos retenidos|Booking secured · Funds on hold|Réservation garantie · Montant réservé|Reserva garantida · Valor bloqueado|Buchung gesichert · Betrag reserviert',
 authorize:'Autorizar con Stripe|Authorize with Stripe|Autoriser avec Stripe|Autorizar com Stripe|Mit Stripe autorisieren',
 release:'Liberación|Release|Déblocage|Liberação|Freigabe',
 released:'Fondos liberados|Funds released|Montant libéré|Valor liberado|Freigegeben',
 captured:'Total cobrado|Total charged|Total prélevé|Total cobrado|Abgebuchter Betrag',
 termsHold:'Se retiene la tarifa, la propina confirmada y hasta $15 por recogida. El banco debe autorizar la reserva. Al terminar se cobra la tarifa, la propina y la espera real. Se libera lo no usado. En caso de cancelación se aplica la política indicada.|We hold the fare, confirmed tip and up to $15 per pickup. Bank authorization is required. At completion we collect the fare, confirmed tip and actual waiting charge. The unused balance is released. Cancellation terms apply.|Le tarif, le pourboire et jusqu’à 15 $ par prise en charge sont réservés après autorisation. Seuls le tarif, le pourboire et l’attente réelle sont prélevés à la fin. Solde libéré. Conditions d’annulation applicables.|A autorização reserva tarifa, gorjeta e até US$ 15 por embarque. Ao final, cobramos tarifa, gorjeta e espera real. O saldo é liberado. Aplicam-se as condições de cancelamento.|Mit Bankfreigabe werden Fahrpreis, Trinkgeld und bis zu 15 $ pro Abholung reserviert. Am Ende werden Fahrpreis, Trinkgeld und tatsächliche Wartezeit abgebucht. Rest wird freigegeben. Stornobedingungen gelten.',
 
 policy:'Cancelación por trayecto|Cancellation per leg|Annulation par trajet|Cancelamento por trecho|Storno je Fahrt',
 rule:'Tiempo hasta la recogida. Gratis los primeros 5 min tras pagar, si cancela el conductor o si lleva más de 10 min de retraso. Solo tramos sin iniciar. El regreso se calcula por separado.|Time to pickup. Free within 5 min of payment, if the driver cancels or is over 10 min late. Unstarted legs only. Return calculated separately.|Avant le départ. Gratuit dans les 5 min du paiement, si le chauffeur annule ou a plus de 10 min de retard. Trajets non commencés uniquement. Retour séparé.|Antes da partida. Grátis até 5 min após pagar, se o motorista cancelar ou atrasar mais de 10 min. Apenas trechos não iniciados. Volta separada.|Zeit vor Abholung. Gratis bis 5 Min. nach Zahlung, bei Fahrerabsage oder über 10 Min. Verspätung. Nur vor Fahrtbeginn. Rückfahrt separat.',
 past:'Ausencia confirmada|Confirmed no-show|Absence confirmée|Ausência confirmada|Bestätigtes Nichterscheinen',
 noShow:'La tasa del 75 % continúa después de la hora prevista. El 100 % requiere que el conductor registre su llegada y confirme la ausencia tras esperar 10 min desde la hora acordada o su llegada, la que sea posterior. Antes de salir se devuelve la vuelta completa.|75% continues after pickup time. 100% only for a no-show confirmed after the driver records arrival and waits 10 minutes from scheduled pickup or arrival, whichever is later. Before departure the return is fully refunded.|75 % après l’heure prévue. 100 % pour absence confirmée après arrivée enregistrée et 10 min d’attente à partir du plus tardif entre départ prévu et arrivée. Retour remboursé avant départ.|75% após o horário. 100% por ausência confirmada após registrar a chegada e esperar 10 min desde o horário marcado ou a chegada, o que ocorrer depois. Volta reembolsada antes da ida.|75 % auch nach Abholzeit. 100 % bei bestätigtem Nichterscheinen nach dokumentierter Ankunft und 10 Minuten ab dem späteren Zeitpunkt von Ankunft und Termin. Vor Abfahrt Rückfahrt voll erstattet.',
 agree:'Acepto la tarifa y estas condiciones|I accept the fare and these terms|J’accepte le prix et les conditions|Aceito o preço e as condições|Preis und Bedingungen akzeptieren',
 now:'Si cancelas ahora|If you cancel now|En annulant maintenant|Se cancelar agora|Bei Stornierung jetzt',
 fee:'Cargo|Fee|Frais|Taxa|Gebühr',
 refund:'Devolución|Refund|Remboursement|Reembolso|Erstattung',
 cancel:'Cancelar reserva|Cancel booking|Annuler la réservation|Cancelar reserva|Buchung stornieren',
 closeError:'Verifica el correo de la reserva y actualiza los importes antes de reintentar.|Check the booking email and refresh the amounts before retrying.|Vérifiez votre e-mail et les montants.|Confira o e-mail da reserva e os valores.|E-Mail und Beträge prüfen.',
 requested:'En trámite|In progress|En cours|Em andamento|In Bearbeitung',
 succeeded:'Procesada|Processed|Traité|Processado|Bearbeitet',
 review:'Contacta a Dagmar|Contact Dagmar|Contactez Dagmar|Fale com Dagmar|Dagmar kontaktieren',
 
 pending:'Solicitud enviada|Request sent|Demande envoyée|Pedido enviado|Anfrage gesendet',
 waiting:'Reserva confirmada|Booking confirmed|Réservation confirmée|Reserva confirmada|Buchung bestätigt',
 cancelled:'Reserva cancelada|Booking cancelled|Réservation annulée|Reserva cancelada|Buchung storniert',
 enroute:'Dagmar está en camino|Dagmar is on the way|Dagmar est en route|Dagmar está a caminho|Dagmar ist unterwegs',
 arrived:'Dagmar ha llegado|Dagmar has arrived|Dagmar est arrivé|Dagmar chegou|Dagmar ist da',
 riding:'Viaje en curso|Trip in progress|Trajet en cours|Viagem em andamento|Fahrt läuft',
 return_wait:'Esperando el regreso|Awaiting return|Retour en attente|Aguardando a volta|Rückfahrt ausstehend',
 done:'Viaje finalizado|Trip complete|Trajet terminé|Viagem concluída|Fahrt beendet',
 back:'Regreso|Return|Retour|Volta|Rückfahrt',
 paid:'Pago verificado|Payment verified|Paiement vérifié|Pagamento verificado|Zahlung bestätigt',
 refunded:'Reembolsado|Refunded|Remboursé|Reembolsado|Erstattet',
 partial:'Reembolso parcial|Partially refunded|Remboursement partiel|Reembolso parcial|Teilweise erstattet',
 disputed:'En revisión|Under review|En cours de vérification|Em análise|In Prüfung',
 due:'Pendiente de pago|Payment due|En attente de paiement|Pagamento pendente|Zahlung ausstehend',
 pay:'Pagar con Stripe|Pay with Stripe|Payer avec Stripe|Pagar com Stripe|Mit Stripe bezahlen',
 total:'Total de la reserva|Booking total|Total de la réservation|Total da reserva|Gesamtbetrag',
 wait:'Dagmar revisará tu viaje y confirmará el importe. Vuelve a este enlace para pagar.|Dagmar will review your ride and confirm the price. Return to this link to pay.|Dagmar vérifiera le trajet et le prix. Revenez ici pour payer.|Dagmar confirmará o trajeto e o valor. Volte aqui para pagar.|Dagmar prüft Fahrt und Preis. Zum Bezahlen diesen Link erneut öffnen.',
 private:'Guarda este enlace privado y no lo compartas.|Keep this private link. Do not share it.|Conservez ce lien privé sans le partager.|Guarde este link privado e não o compartilhe.|Diesen privaten Link aufbewahren und nicht weitergeben.',
 error:'No se pudo verificar. Actualiza o llama a Dagmar antes de volver a pagar.|Unable to verify. Refresh or call Dagmar before paying again.|Vérification impossible. Actualisez ou appelez Dagmar avant de payer à nouveau.|Falha na verificação. Atualize ou ligue para Dagmar antes de pagar novamente.|Prüfung fehlgeschlagen. Vor erneuter Zahlung aktualisieren oder Dagmar anrufen.',
 refresh:'Actualizar|Refresh|Actualiser|Atualizar|Aktualisieren',
 off:'Contacta a Dagmar para pagar.|Contact Dagmar for payment.|Contactez Dagmar pour payer.|Fale com Dagmar para pagar.|Dagmar wegen Zahlung kontaktieren.'
}
const params=new URLSearchParams(location.search)
let access=demoTrip?'':location.hash.slice(1),data,busy=false
DagmarDevice.theme('theme',$('tripTheme'))
let lang=params.get('lang')||DagmarDevice.language()
try{if(!params.has('lang'))lang=localStorage.getItem('dagmar_lang')||lang}catch{}
try{
 if(!demoTrip&&!access&&(params.has('return')||history.state?.resume48)){access=sessionStorage.getItem('trip')||'';lang=sessionStorage.getItem('lang')||lang}
 if(access){sessionStorage.setItem('trip',access);history.replaceState({resume48:true},'',location.pathname)}
}catch{}
$('lang').value=langs.includes(lang)?lang:'es'
const t=k=>words[k]?.split('|')[langs.indexOf($('lang').value)]||''
const picker=DagmarTip.widget($('tipPick'),()=>$('lang').value)
const tipText=k=>DagmarTip.txt($('lang').value,k)
function holdValue(){
 if(!data)return 0
 if(data.holdMax)return data.holdMax
 return data.holdAllowance&&$('holdChoice').checked?data.cents+(data.tip||picker.value()||0)+data.holdAllowance:0
}
function refreshChoice(){
 if(!data||$('pay').hidden)return
 const amount=holdValue()
 const subtotal=data.cents+(data.tip||($('tipPick').hidden?0:picker.value()||0))
 $('holdSummary').textContent=t('maximum')+' · '+money(amount||subtotal+(data.holdAllowance||0))+' USD'
 $('pay').textContent=(amount?t('authorize'):t('pay'))+' · '+money(amount||subtotal)
}
$('holdChoice').onchange=()=>{refreshChoice();waitPaint()}
let pendingGift='',sendingExtra=false
async function roomPost(path,arg){
 const res=await fetch('/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({access,...arg}),keepalive:!!arg.stop,signal:AbortSignal.timeout(11000)})
 if(!res.ok)throw Error()
 return res.json()
}
function paintRoom(d,due){
 const lang=$('lang').value,word=k=>RideRoom.tr(lang,k)
 const club=d.club||{}
 const gifts=d.gifts||[];if(gifts.some(g=>g.id===pendingGift&&g.payment==='paid')){pendingGift='';picker.show(0,'reset');picker.show(d.cents,'after',n=>$('tipOnly').disabled=!n)}
 const open=gifts.find(x=>['due','open','creating'].includes(x.payment))
 $('wallet44').textContent=d.enabled&&d.status!=='cancelled'?word('wallet'):''
 $('tipRule44').textContent=(d.status!=='cancelled'&&(d.tipPolicy==='T44'||gifts.length)?word('warning'):'')+(d.status==='confirmed'?' '+word('repeat'):'')
 $('loyal45').hidden=!club.member
 $('points45').textContent=club.member?club.balance+' '+word('points')+(club.discount?' · −'+money(club.discount):''):''
 $('club44').textContent=club.member?'Dagmar Club · '+club.member.toUpperCase()+' · '+club.balance+' '+word('points')+'\n'+word('goal')+(club.discount?'\n'+word('deal')+' −'+money(club.discount):''):''
 $('thanks44').textContent=club.dedication||''
 $('gifts44').textContent=gifts.length?word('gifts')+'\n'+gifts.map(x=>money(x.cents)+' · '+(t(x.payment)||x.payment)+(x.returned?' −'+money(x.returned):'')).join('\n'):''
 const pin=demoTrip?(d.demoPins||={list:[],leg:0},Object.assign(d.demoPins,{allowed:d.status==='confirmed'&&d.stage!=='done',leg:Number(!!returning(d)),phase:d.stage})):d.pin
 RideRoom.location($('meet44'),{lang,api:x=>roomPost('near',x),id:d.reference,side:'passenger',demo:demoTrip},d.status==='confirmed'&&d.stage!=='done'?pin:null)
 $('rating44').hidden=d.stage!=='done'||d.status!=='confirmed'
 if(!$('rating44').hidden)RideRoom.rating($('rating44'),lang,false,club,async x=>{
 if(!demoTrip)await roomPost('review',x)
 club.passengerScore=x.stars;club.comment=x.text
 })
 $('resume44').hidden=!open||d.status!=='confirmed'
 if(open){
 $('tipOnly').hidden=$('tipPick').hidden=true
 $('resume44').textContent=tipText('send')+' · '+money(open.cents)
 $('resume44').onclick=()=>sendExtra(open)
 }
}
async function sendExtra(open                          ){
 if(sendingExtra||busy)return
 const tip=open?.cents||picker.value()
 if(!tip||!open&&!picker.approve())return
 if(open&&!confirm(money(tip)+' USD · '+RideRoom.tr($('lang').value,'warning')))return
 if(demoTrip){
 const g={cents:tip,payment:'paid'}
 data.gifts.unshift(g);if(params.get('request'))RidePreview.patch(params.get('request'),{gifts:data.gifts});data.club.dedication='¡Gracias por tu generosidad! Fue un placer acompañarte.\n— Dagmar'
 picker.show(0,'reset');render();return
 }
 sendingExtra=true;$('tipOnly').disabled=$('resume44').disabled=true
 try{
 pendingGift=open?.id||pendingGift||crypto.randomUUID()
 const result=await roomPost('gift',{giftId:pendingGift,cents:data.cents,tip,tipConfirmed:true,tipPolicy:'T44'})
 if(new URL(result.url).origin!=='https://checkout.stripe.com')throw Error()
 try{sessionStorage.setItem('lang',$('lang').value)}catch{}
 location.assign(result.url)
 }catch{$('error').textContent=t('error');await action(false,true)}
 finally{sendingExtra=false;$('resume44').disabled=false}
}

function paintTip(d,due){
 const fixed=d.tip||0,bundled=d.tipKind==='booking'?fixed:0
 const ended=d.status==='confirmed'&&d.stage==='done'&&d.payment==='paid'&&d.enabled
 const legacy=d.tipKind==='after'&&['due','creating','open'].includes(d.tipPayment)
 const separate=d.status==='confirmed'&&['held','paid'].includes(d.payment)&&d.enabled
 const pick=separate?!legacy:!d.holdMax&&!fixed&&due&&d.payment==='due'&&d.enabled
 $('tipPick').hidden=!pick
 $('tipOnly').hidden=!separate
 $('tipOnly').textContent=tipText('send')+(legacy?' · '+money(fixed):'')
 $('invoiceTip').textContent=bundled?tipText('fare')+' '+money(d.cents)+' + '+tipText('tip')+' '+money(bundled):''
 $('total').textContent=money((d.cents||0)+bundled)+' USD'
 $('tipOnly').disabled=false
 $('tipHint').textContent=fixed?tipText('fixed')+' · '+money(fixed)+' USD · '+(d.status==='cancelled'&&d.tipPolicy==='T44'&&!d.byDriver?t('cancelled'):d.status==='cancelled'?(d.refund? t('refund')+' · '+t(['pending','release'].includes(d.refundState)?'requested':d.refundState):t('cancelled')):d.tipPayment==='paid'?tipText('paid'):t(d.tipPayment)||t('due')):''
 const label45=n=>{
 $('picked45').textContent=n==null?'…':n?money(n):DagmarCompact.t('sets',$('lang').value)
 $('keep45').hidden=!n||d.tipPolicy!=='T44'
 }
 if(pick)picker.show(d.cents,separate?'after':'checkout',n=>{
 label45(n);$('tipOnly').disabled=!(n>0)
 if(!separate){$('total').textContent=money(d.cents+(n||0))+' USD';$('pay').textContent=t('pay')+' · '+money(d.cents+(n||0))}
 else $('tipOnly').textContent=tipText('send')+(n?' · '+money(n):'')
 refreshChoice()
 })
 label45(pick?picker.value():0)
 $('holdBox').hidden=!(due&&d.enabled&&(d.holdAllowance||d.holdMax))
 $('holdChoice').disabled=!!d.holdMax
 if(d.holdMax)$('holdChoice').checked=true
 $('holdTitle').textContent=t('hold');$('holdText').textContent=t('termsHold')
 refreshChoice()
 if(d.payment==='held'){
 $('state').textContent=d.stage==='waiting'?t('held'):$('state').textContent
 $('paid').textContent=t('maximum')+' · '+money(d.holdMax)
 }
 if(d.payment==='review'){$('paid').textContent=t('review');$('state').textContent=t('disputed')}
 if(d.holdMax&&d.holdTarget!=null&&['released','paid'].includes(d.payment)){
 $('label').textContent=t('captured')
 $('total').textContent=money(d.holdTarget)+' USD'
 $('invoiceTip').textContent=t('release')+' · '+money(d.holdMax-d.holdTarget)
 }
}
const splitPay={es:'Se paga aparte al finalizar si ya abonaste la tarifa.',en:'For prepaid fares, pay separately after the ride.',de:'Separate Zahlung nach der Fahrt.',fr:'Paiement séparé après la course.',pt:'Pago separadamente no final.'}
const wt=k=>RideWait.text($('lang').value,k)
let drift=0
function waitPaint(){
 if(!data)return
 const w=RideWait.current(data,Date.now()+drift)
 const ended=data.stage==='done'||data.status==='cancelled'
 const n=data.waitCents||0
 $('waitTerms').textContent=data.grace?wt('rule').replace(data.holdMax||$('holdChoice').checked?splitPay[$('lang').value]:'',''):''
 $('waitPanel').hidden=!w&&!n
 const summary=[data.amount0,data.amount1].map((v,i)=>v?(i?t('back')+' ':'')+money(v):'').filter(Boolean).join(' + ')
 $('waitStats').textContent=wt('wait')+' · '+(summary||'')+(w&&!w.stopped?(n?' + ':'')+money(w.cents):'')+(n&&ended?' · '+(t(data.waitPayment)||t('due')):'')
 $('liveWaiting').textContent=w?[wt('elapsed')+' '+RideWait.span(w.elapsed),w.early?wt('start')+' '+RideWait.span(w.early):w.left?wt('left')+' '+RideWait.span(w.left):wt('bill')+' '+w.mins].join(' · '):''
 $('waitPay').hidden=!(ended&&n&&!data.holdMax&&data.enabled&&['due','creating','open'].includes(data.waitPayment))
 $('waitPay').textContent=wt('due')+' · '+money(n)
}
$('waitPay').onclick=async()=>{
 if(demoTrip){data.waitPayment='paid';render();return}
 if(busy||!data.waitCents||!confirm(wt('due')+' · '+money(data.waitCents)+' USD?'))return
 busy=true;$('waitPay').disabled=true
 try{
 const r=await fetch('/wait',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({access,cents:data.waitCents,accept:'W43'}),signal:AbortSignal.timeout(16000)})
 if(!r.ok)throw Error()
 const j=await r.json()
 if(new URL(j.url).origin!=='https://checkout.stripe.com')throw Error()
 try{sessionStorage.setItem('lang',$('lang').value)}catch{}
 location.assign(j.url)
 }catch{$('error').textContent=t('error')}
 finally{busy=false;$('waitPay').disabled=false}
}
setInterval(()=>{if(!document.hidden&&data&&['arrived','return_arrived'].includes(data.stage))waitPaint()},1000)
let lastLang45=''
function receipt59(d,due        ){
 const invoice=$('invoice')
 if(!invoice.querySelector('.card59'))invoice.insertAdjacentHTML('afterbegin',`<svg class="card59" viewBox="0 0 140 140" aria-hidden="true">
    <defs><linearGradient id="glass59" x2="1" y2="1"><stop stop-color="#bcfff1"/><stop offset=".65" stop-color="#42dbcc"/><stop offset="1" stop-color="#2492bd"/></linearGradient>
    <clipPath id="edge59"><rect x="11" y="40" width="111" height="70" rx="12"/></clipPath></defs>
    <g class="tilt59">
    <g transform="rotate(12 72 65)"><rect x="21" y="25" width="108" height="69" rx="12" fill="#376497" stroke="#78abcf"/><path d="M21 43H129" stroke="#0d2c54" stroke-width="11"/></g>
    <g transform="rotate(-9 67 77)"><rect x="11" y="40" width="111" height="70" rx="12" fill="url(#glass59)"/>
    <rect x="24" y="57" width="19" height="15" rx="4" fill="#fff1bb" stroke="#be924c"/><path d="M24 64h19m-9-7v15" stroke="#b9955a"/>
    <path d="M87 57q5 5 0 10m5-13q8 8 0 16m5-19q11 11 0 22M26 88h5m8 0h5m8 0h5m8 0h5" stroke="#10485b" fill="none" stroke-width="3" stroke-linecap="round"/>
    <g clip-path="url(#edge59)"><path class="glint59" d="M-25 38H0L-31 112H-56Z" fill="#fff" opacity=".46"/></g></g></g>
    <circle cx="105" cy="101" r="23" fill="#06253d" stroke="#89ffe6" stroke-width="2"/>
    <path class="lock59" fill="none" stroke="#afffee" stroke-width="3" d="M98 99V95a7 7 0 0 1 14 0v4M96 99h18v12H96Z"/>
    <circle class="spin59" cx="105" cy="101" r="13" fill="none" stroke="#77ffde" stroke-width="4" stroke-dasharray="58 30" stroke-linecap="round"/>
    <path class="done59" d="M94 101l7 7 15-16" fill="none" stroke="#76ffdc" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>`)
 invoice.dataset.state=due?'due':d.payment==='paid'&&d.status==='confirmed'?'paid':'other'
}
function render(){
 if(lastLang45!==$('lang').value)DagmarCompact.refresh(lastLang45=$('lang').value)
 document.documentElement.lang=$('lang').value
 $('privacy').textContent=t('private');$('refresh').textContent='↻ '+t('refresh');$('pay').textContent=t('pay')
 if(!data)return
 const d=data
 RideOutlook.render($('tripOutlook'),d.status==='cancelled'||d.stage==='done'?null:d.outlook,$('lang').value)
 $('ref').textContent='DAGMAR RIDES   /   '+d.reference.toUpperCase()
 $('state').textContent=d.status==='awaiting_payment'?wt('status'):d.status==='confirmed'?t(d.stage.replace(/^return_(?!wait)/,'')):t(d.status)
 $('times').textContent=d.pickup.replace('T',' ')+' CT'+(d.back?'\n'+t('back')+' · '+d.back.replace('T',' ')+' CT':'')
 $('label').textContent=t('total');$('invoice').hidden=!d.cents
 $('total').textContent='$'+(d.cents/100).toFixed(2)+' USD'
 const due=d.status==='awaiting_payment'&&['due','creating','open'].includes(d.payment)
 if(typeof matchMedia==='function')receipt59(d,due)
 notices48(d,due)
 $('paid').textContent=due?t('due'):d.status==='cancelled'?'':t(d.payment)
 $('hint').textContent=d.status==='pending'?wt('first'):due?wt('pending')+(d.enabled?'':' '+t('off')):''
 $('pay').hidden=$('accept').hidden=!(due&&d.enabled)
 paintTip(d,due);paintRoom(d,due);waitPaint()
 const tipPanel=$('tipChoice45')
 tipPanel.hidden=$('tipPick').hidden
 if(!tipPanel.hidden&&typeof matchMedia==='function'){
  const phase=d.reference+'-'+(due?'checkout':'extra')
  if(tipPanel.dataset.phase!==phase){tipPanel.dataset.phase=phase;tipPanel.open=true}
  $('tipPick').querySelectorAll                   ('.tipGroup button').forEach((b,i)=>{
   if(i>0&&i<4&&!b.disabled){
    const amount=money(Math.round(d.cents*[0,10,15,20][i]/100))
    b.dataset.usd=amount;b.setAttribute('aria-label',b.textContent+' · '+amount)
   }else{delete b.dataset.usd;b.removeAttribute('aria-label')}
  })
 }
 if($('tipPick').hidden)$('keep45').hidden=true
 if(due&&d.tipPolicy==='T44'&&d.tipKind==='booking'&&d.tip)$('keep45').hidden=false
 $('briefFees45').hidden=$('accept').hidden
 $('paid').hidden=due
 if(due&&d.enabled)$('hint').textContent=DagmarCompact.t('before',$('lang').value)
 $('rules').hidden=d.status==='cancelled'
 $('rule').textContent=t('rule')+' '+t('noShow');$('terms').textContent=t('policy');$('past').textContent=t('past');$('agree').textContent=t('agree')
 const c=d.cancellation
 $('cancelPanel').hidden=!c
 $('legs').textContent=d.back&&d.cents&&c&&!c.back?'USD '+money(c.basis)+' · '+t('back')+' '+money(d.cents-c.basis):''
 if(c){$('now').textContent=t('now')+(c.back?' · '+t('back'):'')
 $('net').textContent=t('fee')+' '+money(c.fee)+' · '+(d.holdMax?t('release'):t('refund'))+' '+money(c.refund+(d.payment==='held'?d.holdMax-d.cents-(d.tipKind==='booking'?d.tip:0)-d.waitCents:0))+' USD'
 $('cancel').textContent=t('cancel')}
 if(d.arrival&&['arrived','return_arrived'].includes(d.stage)&&d.status==='confirmed')$('hint').textContent=t('arrived')+' · '+new Date(d.arrival).toLocaleTimeString($('lang').value,{timeZone:'America/Chicago'})+' CT'
 if(d.status==='cancelled')$('refundStatus').textContent=(d.absent?t('past')+' · ':'')+t('fee')+' '+money(d.fee)+' · '+(d.holdMax?t('release'):t('refund'))+' '+money(d.holdMax&&d.holdTarget!=null?d.holdMax-d.holdTarget:d.refund)+' USD · '+(['pending','release'].includes(d.refundState)?t('requested'):t(d.refundState))
 if(typeof globalThis.matchMedia==='function')flow50.paint(d)
}
const money=c=>'$'+(c/100).toFixed(2)
async function action(pay=false,recheck=false,cancel=false,after=false){
 if(busy)return
 if(pay&&!$('termsOK').checked){$('error').textContent=t('agree');return}
 if(cancel&&(!$('email').value||!$('email').reportValidity())){$('email').focus();return}
 if(cancel&&!confirm(t('cancel')+'? '+$('net').textContent))return
 const tip=(pay||after)?data.tip||($('tipPick').hidden?0:picker.value()):0
 if((pay||after)&&!data.tip&&!$('tipPick').hidden){if(picker.value()==null)$('tipChoice45').open=true;if(!picker.approve())return}
 if(after&&!tip)return
 const hold=pay?holdValue():0
 if(hold&&!confirm(t('maximum')+' · '+money(hold)+' USD\n'+t('termsHold')))return
 if(demoTrip){demoAction(pay,cancel,after,tip);return}
 if(pay&&typeof matchMedia==='function'){$('pay').setAttribute('aria-busy','true');$('invoice').dataset.busy='true'}
 busy=true;$('pay').disabled=$('tipOnly').disabled=true
 try{
 const r=await fetch(after?'/tip':cancel?'/cancel':pay?'/checkout':'/track',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({access,recheck,includeTrip:true,knownRoutes:Object.fromEntries(Object.entries                   (data?.shared||{}).map(([i,r])=>[i,r.revision])),...(pay||after?{cents:data.cents,total:data.cents+tip,hold,holdAccepted:!!hold,policy:data.policy,tip,tipConfirmed:tip>0}:{}),...(cancel?{email:$('email').value,fee:data.cancellation.fee,refund:data.cancellation.refund}:{})}),signal:AbortSignal.timeout(16000)})
 if(r.status===404&&!pay&&!after&&!cancel){flow50.remember(null);location.replace('pending.html');return}
 if(!r.ok)throw Error()
 const j=await r.json()
 $('error').textContent=''
 if(cancel){$('email').value='';$('cancelPanel').hidden=true;setTimeout(()=>action(false,true),60);return}
 if(pay||after){if(new URL(j.url).origin!=='https://checkout.stripe.com')throw Error()
 try{sessionStorage.setItem('lang',$('lang').value)}catch{}
 location.assign(j.url);return}
 for(const [i,r] of Object.entries                                 (j.shared||{}))if(r.same&&r.revision===data?.shared?.[i]?.revision)j.shared[i]=data.shared[i]
 data=j;drift=j.clock?j.clock-Date.now():0;render();$('pay').disabled=false
 }catch{$('error').textContent=t(cancel?'closeError':'error');$('pay').hidden=$('tipOnly').hidden=true}
 finally{
  busy=false
  if(pay&&typeof matchMedia==='function'){$('pay').removeAttribute('aria-busy');delete $('invoice').dataset.busy}
 }
}
$('tipOnly').onclick=()=>data.tipKind==='after'&&['due','creating','open'].includes(data.tipPayment)?action(false,false,false,true):sendExtra()
$('cancel').onclick=()=>action(false,false,true);$('lang').onchange=()=>{if(demoTrip&&params.has('request')){params.set('lang',$('lang').value);history.replaceState(history.state,'','?'+params)}render()};$('refresh').onclick=()=>action(false,true);$('pay').onclick=()=>action(true)
if(typeof globalThis.matchMedia==='function'){
 Object.assign(globalThis,{pass57:()=>access})
 RideSuite.init($('lang'),'pay',demoTrip?'':location.origin)
 RideAlerts.init({role:'rider',selector:$('lang'),demo:demoTrip,
 current:()=>data?.status==='pending'?{reference:data.reference}:null,
 open:ev=>{
  if(data?.reference!==ev.ref){flow50.goToOffer(ev.ref);return}
  const target=ev.kind==='offer'?$('invoice'):$('detail50')
  target.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }})
 $('termsOK').onchange=()=>{if($('termsOK').checked&&data?.status==='awaiting_payment')signal48('accepted')}
}
if(typeof globalThis.matchMedia==='function'&&((!demoTrip&&!access)||(demoTrip&&!params.has('request')&&params.get('preview')!=='3'&&/(pending|myreservations)\.html$/.test(location.pathname)))){
 flow50.directory();$('lang').onchange=()=>flow50.directory()
 if(demoTrip)RidePreview.watch.add(flow50.directory);else{flow50.refreshList();setInterval(flow50.refreshList,12000)}
}else if(demoTrip)demoStart();else{render();action(false,true)}
function checkUpdates(){if(!demoTrip&&!document.hidden&&access)action()}
setInterval(checkUpdates,5000)
if(!demoTrip){document.addEventListener('visibilitychange',checkUpdates);window.addEventListener('online',checkUpdates)}
