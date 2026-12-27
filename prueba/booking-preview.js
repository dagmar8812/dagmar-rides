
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
 const names65=['Nori','Luna','Cosmo','Kiko','Mochi','Sol','Pixel','Nova','Boba','Cielo','Milo','Aria']
 const palettes65=['#31d9bf','#9f92ff','#54c5fb','#ffb850','#f084a7','#ff9962','#6886f9','#4acbb5','#cc8beb','#60cbf6','#ffcc60','#a293fc']
 function illustration65(i       ){
  const ink='#102339',white='#fff9ee',a=palettes65[i]
  const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
  const oval=(x,y,r,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'"/>'
  const pair=(x,y,r,h,c)=>oval(x,y,r,h,c)+oval(100-x,y,r,h,c)
  const cheeks=pair(29,62,6,3,'#ff8d87')
  const smile='<path d="M44 63q6 7 12 0" fill="none" stroke="'+ink+'" stroke-width="3" stroke-linecap="round"/>'
  let base='',eye=ink,lip=smile,extra=cheeks
  switch(i){
   case 0:base=path('M15 23L39 35Q50 31 61 35L85 23L79 51Q94 72 50 85Q6 72 21 51Z','#fa8047')+path('M17 55Q36 53 50 68Q64 53 83 55Q83 77 50 85Q17 77 17 55',white);lip=oval(50,66,6,4,ink);extra='';break
   case 1:base=path('M16 59L20 22L39 34Q50 30 61 34L80 22L84 59Q84 83 50 83Q16 83 16 59',ink)+path('M24 42L25 31L35 38M76 42L75 31L65 38','#f9adbb');eye='#ffdc81';lip=oval(50,63,4,3,'#fdacb4');break
   case 2:base=oval(50,55,40,36,white)+pair(12,57,6,12,'#ffbe58')+oval(50,56,33,26,'#163b61')+path('M22 47Q34 28 65 37Q39 36 22 54','#77c8fd');eye='#71ffe6';lip=oval(50,64,5,2,eye);extra='';break
   case 3:base=pair(26,32,14,14,ink)+oval(50,56,35,30,white)+pair(34,54,11,12,ink);eye=white;lip=oval(50,64,5,3,ink);extra='';break
   case 4:base=pair(34,33,11,25,white)+pair(34,31,5,17,'#ffbebe')+oval(50,60,33,26,white);lip=oval(50,63,4,3,'#ee7388');break
   case 5:base=oval(50,59,36,36,ink)+pair(37,61,17,20,white)+oval(50,74,23,15,white);lip=path('M41 60L50 56L59 60L50 68Z','#ff9931');extra=path('M20 41Q23 11 58 19L73 29L81 41Z','#db4156')+oval(50,38,32,5,'#ff6671');break
   case 6:base=path('M48 17H52V39H48Z',ink)+oval(50,18,6,6,'#ffee77')+pair(16,57,7,12,'#7dffe5')+'<rect x="17" y="31" width="66" height="51" rx="15" fill="#d2f8ff"/><rect x="23" y="40" width="54" height="29" rx="10" fill="#102339"/>';eye='#64ffd8';extra=pair(45,75,3,2,ink);lip='';break
   case 7:base=oval(50,55,35,32,'#bdff94')+pair(29,25,6,6,'#dcff97')+path('M27 25H31L37 39H32M73 25H69L63 39H68','#bdff94')+pair(34,52,11,11,white);break
   case 8:base=path('M17 84V52A33 32 0 0 1 83 52V84L72 76L61 84L50 76L39 84L28 76Z',white);lip=oval(50,65,4,5,ink);break
   case 9:base=pair(26,33,14,14,'#995339')+pair(26,33,8,8,'#ffc58e')+oval(50,56,34,31,'#c8784c')+oval(50,66,16,12,'#ffe2b7');lip=oval(50,62,6,4,ink);extra='';break
   case 10:base=pair(27,33,13,13,ink)+oval(50,58,35,31,'#fa8947')+path('M37 29L41 42L44 28H48L50 45L53 28H57L60 42L63 29M15 57L26 62L17 64M85 57L74 62L83 64',ink)+pair(43,68,11,9,white);lip=oval(50,63,5,3,ink);extra='';break
   default:base=path('M17 24L38 35H62L83 24L82 57Q84 85 50 88Q16 85 18 57Z','#453067')+pair(35,53,16,17,'#ffe8c2')+pair(35,53,12,13,white);lip=path('M43 63H57L50 72Z','#ffb431');extra=''
  }
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="'+a+'"/>'+oval(18,10,62,50,'#ffffff28')+oval(81,102,65,43,'#10233921')+'<g class="bob65">'+oval(50,102,32,25,ink)+base+extra+lip+'<g class="blink65">'+pair(35,53,4.2,5.6,eye)+pair(34,51,1.4,1.6,eye===white?a:white)+'</g></g></svg>'
 }
 const photoCache65=new Map                        ()
 function face65(value='',name='',demoId=''){
  const node=document.createElement('span');node.className='face65';node.setAttribute('aria-hidden','true')
  if(demoId)node.dataset.rider65=demoId
  function draw(v       ){
   node.textContent=String(name||'D').trim().slice(0,1).toUpperCase()
   if(/^art:(?:[0-9]|1[01])$/.test(v))node.innerHTML=illustration65(+v.slice(4))
   else if(v.length===36868&&/^rgb:[A-Za-z0-9+/]+$/.test(v)){
    const pixels=atob(v.slice(4)),canvas=document.createElement('canvas')
    canvas.width=canvas.height=96
    const ctx=canvas.getContext('2d'),im=ctx.createImageData(96,96)
    for(let j=0,k=0;j<pixels.length;j+=3){
     im.data[k++]=pixels.charCodeAt(j);im.data[k++]=pixels.charCodeAt(j+1);im.data[k++]=pixels.charCodeAt(j+2);im.data[k++]=255
    }
    ctx.putImageData(im,0,0);node.replaceChildren(canvas)
   }
  }
  draw(value||'')
  if(/^ref:[a-f0-9-]{36}$/.test(value)&&document.body.classList.contains('driver48')){
   const key=value.slice(4)
   if(!photoCache65.has(key)){
    if(photoCache65.size>=80)photoCache65.delete(photoCache65.keys().next().value)
    photoCache65.set(key,fetch('/manage',{method:'POST',credentials:'same-origin',cache:'no-store',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'avatar65',revision:key})}).then(r=>r.json()).then(j=>j.value||'').catch(()=>{photoCache65.delete(key);return ''}))
   }
   void photoCache65.get(key).then(draw)
  }
  return node
 }
 function demoFace65(id       ){
  if(!['alex','ana'].includes(id))return ''
  try{return localStorage.getItem('dagmar.demo.avatar65.'+id)||''}catch{return ''}
 }
 function tripFace65(r,demo){
  const id=demo?r.demoRider65||r.d?.demoRider65||'':''
  const value=demo?(id?demoFace65(id):/^DR-\d+$/.test(r.id)?'art:'+((Number(r.id.slice(3))+2)%12):''):r.avatar65
  return face65(value,r.name||r.d?.name,id)
 }
 function updateFaces65(id       ){
  for(const node of document.querySelectorAll             ('.face65[data-rider65]')){
   if(node.dataset.rider65===id)node.replaceWith(face65(demoFace65(id),id,id))
  }
 }
 globalThis.addEventListener?.('storage',e=>{
  if(e.key?.startsWith('dagmar.demo.avatar65.'))updateFaces65(e.key.split('.').pop())
 })

 globalThis.addEventListener?.('storage',event=>{
  if(event.key==='dagmar.map65')document.querySelectorAll('.mapStyles66').forEach(g=>g.dispatchEvent(new CustomEvent('mapstyle66',{detail:event.newValue})))
 })
 // Recolor street tiles only, leaving controls and the route overlay intact.
 function layers65(stage            ,translate                   ){
  if(typeof matchMedia!=='function'||!document.createElementNS||!stage?.append)return
  const key='dagmar.map65'
  let original=false
  try{original=localStorage.getItem(key)==='original'}catch{}
  const night='drNight65',day='drDay65'
  if(!document.getElementById(night)){
   const defs=document.createElementNS('http://www.w3.org/2000/svg','svg')
   defs.setAttribute('width','0');defs.setAttribute('height','0');defs.setAttribute('aria-hidden','true');defs.style.position='absolute'
   const ramp=(id,colors)=>'<filter id="'+id+'" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"><feColorMatrix type="saturate" values="0"/><feComponentTransfer>'+['R','G','B'].map((c,i)=>'<feFunc'+c+' type="table" tableValues="'+colors.map(v=>(parseInt(v.slice(i*2,i*2+2),16)/255).toFixed(3)).join(' ')+'"/>').join('')+'</feComponentTransfer></filter>'
   defs.innerHTML='<defs>'+ramp(night,['defaff','cce7ed','adced7','92b8c8','759eaf','5e8a9b','4b768c','386277','2d586d','21465c','18384e','0f263d','3d6478'])+ramp(day,['08263b','14394d','245062','426575','577988','7093a2','84a7b4','98bac6','b7ced6','c7dbe1','d6e5eb','e8f2f5','ffffff'])+'</defs>'
   document.body.append(defs)
  }
  const group=document.createElement('div')
  group.className='mapStyles66'
  group.setAttribute('role','group')
  group.setAttribute('aria-label',translate('Estilo del mapa|Map style|Style de carte|Estilo do mapa|Kartenstil'))
  const paint=(useOriginal        )=>{
   stage.classList.toggle('original65',useOriginal)
   group.querySelectorAll('button').forEach(button=>{
    button.setAttribute('aria-pressed',String((button.value==='original')===useOriginal))
   })
  }
  for(const value of ['dagmar','original']){
   const button=el(group,'button',value==='dagmar'?'Dagmar':'Original',()=>{
    try{localStorage.setItem(key,value)}catch{}
    document.querySelectorAll             ('.mapStyles66').forEach(g=>g.dispatchEvent(new CustomEvent('mapstyle66',{detail:value})))
   },'layers65')
   button.value=value
  }
  group.addEventListener('mapstyle66',event=>paint((event               ).detail==='original'))
  stage.after(group)
  paint(original)
 }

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
 const key58=driver?'driver-chat-position60':'rides-chat-position58'
 try{const p=JSON.parse(localStorage.getItem(key58));if(p&&Number.isFinite(p.x)&&Number.isFinite(p.y))position=p}catch{}
 const trigger=el(document.body,'button','',()=>{if(!moved)general62();moved=false},'ask57');trigger.id='ask57'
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
 const replies61=el(sheet,'div',null,null,'replies61')
 form.before(replies61);replies61.hidden=true
 const quick61=el(replies61,'button','',()=>toggle61(!replies61.classList.contains('expanded61')),'more61')
 const phrases61=el(replies61,'div',null,null,'phrases61');phrases61.id='phrases61'
 quick61.setAttribute('aria-controls',phrases61.id)
 function toggle61(expanded        ){
  replies61.classList.toggle('expanded61',expanded)
  quick61.setAttribute('aria-expanded',String(expanded))
  quick61.textContent=expanded?'×':'•••'
  const caption=expanded?text('Cerrar respuestas rápidas|Close quick replies|Fermer les réponses rapides|Fechar respostas rápidas|Schnellantworten schließen'):text('Más respuestas rápidas|More quick replies|Plus de réponses rapides|Mais respostas rápidas|Mehr Schnellantworten')
  quick61.title=caption;quick61.setAttribute('aria-label',caption)
  phrases61.scrollTop=phrases61.scrollLeft=0
 }
 function library62(asDriver        ){
  const common=[
   'Llegué.|I’ve arrived.|Je suis là.|Cheguei.|Ich bin da.',
   'Entendido.|Got it.|Compris.|Entendido.|Verstanden.',
   '¡Gracias!|Thank you!|Merci !|Obrigado!|Danke!',
   'Hola, ¿dónde estás?|Hi, where are you?|Bonjour, où êtes-vous ?|Olá, onde você está?|Hallo, wo sind Sie?',
   'Estoy en camino.|I’m on my way.|Je suis en route.|Estou a caminho.|Ich bin unterwegs.',
   '¿Me puedes llamar?|Can you call me?|Pouvez-vous m’appeler ?|Pode me ligar?|Können Sie mich anrufen?',
   '¿En qué terminal estás?|Which terminal are you at?|À quel terminal êtes-vous ?|Em qual terminal você está?|An welchem Terminal sind Sie?',
   '¿En qué puerta estás?|Which door are you at?|À quelle porte êtes-vous ?|Em qual porta você está?|An welcher Tür sind Sie?'
  ]
  const special=asDriver?[
   'Te espero en el punto acordado.|I’m waiting at our meeting point.|Je vous attends au point convenu.|Estou esperando no ponto combinado.|Ich warte am Treffpunkt.',
   'Llego en 5 minutos.|I’ll be there in 5 minutes.|J’arrive dans 5 minutes.|Chego em 5 minutos.|Ich bin in 5 Minuten da.',
   'Hay tráfico. Te aviso al llegar.|There’s traffic. I’ll let you know when I arrive.|Il y a du trafic. Je vous préviens à mon arrivée.|Há trânsito. Aviso quando chegar.|Es gibt Verkehr. Ich melde mich bei Ankunft.',
   'Voy en una Toyota Grand Highlander negra.|I’m in a black Toyota Grand Highlander.|Je suis dans un Toyota Grand Highlander noir.|Estou em um Toyota Grand Highlander preto.|Ich fahre einen schwarzen Toyota Grand Highlander.',
   'Avísame cuando tengas tu equipaje.|Let me know when you have your bags.|Prévenez-moi quand vous aurez vos bagages.|Avise quando estiver com as malas.|Melden Sie sich bitte, sobald Sie Ihr Gepäck haben.'
  ]:[
   'Ya estoy en el punto de recogida.|I’m at the pickup point.|Je suis au point de rendez-vous.|Estou no ponto de embarque.|Ich bin am Abholort.',
   'Estoy recogiendo el equipaje.|I’m collecting my bags.|Je récupère mes bagages.|Estou pegando as malas.|Ich hole mein Gepäck.',
   'Mi vuelo se retrasó.|My flight is delayed.|Mon vol est retardé.|Meu voo atrasou.|Mein Flug hat Verspätung.',
   'Estoy saliendo del barco.|I’m getting off the ship.|Je débarque du navire.|Estou desembarcando do navio.|Ich gehe gerade von Bord.',
   'No veo el vehículo. ¿Dónde te encuentro?|I can’t see the car. Where can I meet you?|Je ne vois pas la voiture. Où êtes-vous ?|Não vejo o carro. Onde nos encontramos?|Ich sehe das Auto nicht. Wo treffen wir uns?'
  ]
  return [...common,...special]
 }
 function fill61(){
  toggle61(false);phrases61.replaceChildren()
  for(const line of library62(driver)){
   const phrase=text(line)
   el(phrases61,'button',phrase,()=>{
    if(replies61.hidden||!live||!sheet.open||input.disabled||submit.disabled)return
    const next=[input.value.trimEnd(),phrase].filter(Boolean).join(' ')
    if(next.length>input.maxLength){input.focus();return}
    input.value=next;toggle61(false);input.focus();input.setSelectionRange(next.length,next.length)
    input.dispatchEvent(new Event('input',{bubbles:true}))
   })
  }
 }
 const toast=el(document.body,'button','',general62,'toast57');toast.hidden=true;toast.setAttribute('role','status')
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
 const categories60=[
 'Reservar y cotizar|Booking & fares|Réserver et tarifs|Reservas e preços|Buchen und Preise',
 'Viaje y equipaje|Ride & luggage|Trajet et bagages|Viagem e bagagem|Fahrt und Gepäck',
 'Vuelos y cruceros|Flights & cruises|Vols et croisières|Voos e cruzeiros|Flüge und Kreuzfahrten',
 'Pagos y propinas|Payments & tips|Paiement et pourboires|Pagamentos e gorjetas|Zahlung und Trinkgeld',
 'Cambios y espera|Changes & waiting|Changements et attente|Alterações e espera|Änderungen und Warten',
 'Cuenta y ayuda|Account & support|Compte et aide|Conta e ajuda|Konto und Hilfe'
 ]
 // Each record contains a short localized question, search terms and five reviewed replies.
 const answers=[
 ['¿Cómo reservo?|How do I book?|Comment réserver ?|Como reservar?|Wie buchen?','reservar reserva pedir viaje solicitar book booking programar agendar ride buchen reserver','En Viaje indica recogida, destino y hora de Houston. Revisa la cotización y envía tus datos. Conserva el enlace privado para ver la aprobación y completar el pago o la autorización.|Enter pickup, destination and Houston time in Book a Ride. Review the quote and submit your details. Save the private link for approval and payment or authorization.|Indiquez départ, destination et heure de Houston. Vérifiez le devis et envoyez la demande. Gardez le lien privé pour régler ou autoriser le paiement après accord.|Informe origem, destino e hora de Houston. Confira a estimativa e envie o pedido. Guarde o link privado para pagar ou autorizar após a aprovação.|Abholung, Ziel und Ortszeit in Houston eingeben. Preis prüfen und Anfrage senden. Privaten Link für die Bestätigung und Zahlung oder Autorisierung aufbewahren.'],
 ['¿Cuánto cuesta?|How much is a ride?|Quel prix ?|Qual é o preço?|Was kostet es?','cuanto cuesta precio tarifa valor cobran cobras costo cotizar cotizacion presupuesto peajes price fare cost quote tolls prix tarif preco valor kosten preis','Para ver un precio, introduce direcciones exactas, fecha y hora en Viaje. Influyen la distancia, el tiempo y los peajes. Dagmar revisa la tarifa. Comprueba el total aprobado en tu enlace antes de pagar.|Enter exact addresses, date and time for an estimate. Distance, time and tolls affect the fare. Check the approved total in your link before paying.|Saisissez les adresses, la date et l’heure. Distance, durée et péages influencent le prix. Vérifiez le montant approuvé dans le lien avant de payer.|Informe endereços, data e hora. Distância, tempo e pedágios influenciam o preço. Confira o total aprovado no link antes de pagar.|Genaue Adressen, Datum und Uhrzeit eingeben. Strecke, Zeit und Maut beeinflussen den Preis. Vor der Zahlung den freigegebenen Betrag im Link prüfen.'],
 ['¿Hay disponibilidad?|Is a ride available?|Disponibilités ?|Tem disponibilidade?|Ist eine Fahrt frei?','disponibilidad disponible horario madrugada noche hoy manana temprano urgente libre ahora availability available tonight today tomorrow early hours 24h horarios','Usa la hora local de Houston, incluso si estás en otra zona. Si no aparece una oferta, prueba otra hora o solicita revisión. Solo Dagmar puede confirmar disponibilidad para tu fecha.|Use Houston time even when booking elsewhere. If no quote appears, try another time or request a review. Ask Dagmar to confirm availability.|Utilisez l’heure de Houston. Sans devis, essayez un autre horaire ou demandez une révision. Dagmar confirme les disponibilités.|Use a hora de Houston. Sem estimativa, tente outro horário ou solicite análise. Confirme a disponibilidade com Dagmar.|Ortszeit Houston verwenden. Falls kein Angebot erscheint, andere Zeit wählen oder Prüfung anfordern. Verfügbarkeit direkt bei Dagmar erfragen.'],
 ['Solicitud pendiente|Pending request|Demande en attente|Pedido pendente|Offene Anfrage','solicitud pendiente pendientes solicitud enviada aprobar aprobacion confirmar confirmada estado pending request approval confirmed status','Abre Solicitudes pendientes o el enlace que guardaste. Si el precio está en revisión, aún no tienes una reserva confirmada. Tras la aprobación, completa el pago o la autorización y comprueba el estado.|Open Pending Requests or your saved link. A fare under review is still a request. After approval, pay or authorize and check the confirmation.|Ouvrez les demandes en attente ou votre lien. Le devis en révision ne garantit pas le trajet. Après accord, payez ou autorisez et vérifiez la confirmation.|Abra Pedidos pendentes ou o link salvo. O preço em análise ainda não garante a reserva. Após aprovação, pague ou autorize e confira a confirmação.|Offene Anfragen oder gespeicherten Link öffnen. Eine Anfrage ist noch keine Buchung. Nach Freigabe zahlen oder autorisieren und Bestätigung prüfen.'],
 ['Mis reservas|My rides|Mes réservations|Minhas reservas|Meine Buchungen','mis reservas historial encontrar ver buscar localizo seguimiento enlace perdido link history bookings trips rides retrouver reservas buchungen','En el menú abre Mis reservas. Si no ves tu viaje, prueba el enlace privado original y el navegador que usaste. Si perdiste el enlace, contacta a Dagmar para verificar tu identidad. No lo compartas en el chat.|Open My Reservations in the menu. Try your original link and browser if a ride is missing. If you lost the link, ask Dagmar to verify your identity. Never post it here.|Ouvrez Mes réservations. Essayez le lien privé et le navigateur d’origine. En cas de perte, contactez Dagmar pour vérifier votre identité. Ne publiez pas le lien.|Abra Minhas reservas. Tente o link e o navegador originais. Se perdeu o link, fale com Dagmar para verificar sua identidade. Não envie o link no chat.|Meine Buchungen öffnen. Ursprünglichen Browser und privaten Link versuchen. Bei Verlust Dagmar zur Identitätsprüfung kontaktieren. Link nicht im Chat teilen.'],
 ['Ida y vuelta|Round trip|Aller-retour|Ida e volta|Hin und zurück','ida vuelta regreso retorno redondo round trip roundtrip return retour volta ruckfahrt','Selecciona ida y vuelta y una hora de regreso posterior a la ida. La vuelta invierte el orden de las paradas. Si vuelves por otra ruta, consulta a Dagmar antes de pagar.|Select round trip and a later return time. Stops are reversed on the way back. Ask Dagmar about a different route before paying.|Choisissez un aller-retour et une heure de retour ultérieure. Les arrêts sont inversés. Consultez Dagmar pour un autre trajet.|Escolha ida e volta e um horário posterior para voltar. A ordem das paradas é invertida. Consulte Dagmar para outra rota.|Hin- und Rückfahrt mit späterer Rückfahrt wählen. Die Stopps erfolgen in umgekehrter Reihenfolge. Andere Route vorab mit Dagmar klären.'],

 ['¿Cuántos pasajeros?|How many riders?|Combien de passagers ?|Quantos passageiros?|Wie viele Fahrgäste?','cuantos pasajeros personas plazas caben asientos capacidad grupo grande riders people seats passengers capacity group passagers passageiros personen','El formulario admite de 1 a 6 pasajeros. Selecciona el número real e indica también las maletas. Para seis personas con equipaje voluminoso, confirma el espacio con Dagmar antes de pagar.|The form accepts 1–6 riders. Enter the actual group size and bags. For six with bulky luggage, confirm space with Dagmar before paying.|Le formulaire accepte 1 à 6 passagers. Indiquez aussi les bagages. À six avec de grandes valises, vérifiez la place avec Dagmar avant de payer.|O formulário aceita de 1 a 6 passageiros. Informe também as malas. Para seis com muita bagagem, confirme o espaço com Dagmar antes de pagar.|Das Formular erlaubt 1–6 Fahrgäste. Gepäck mit angeben. Bei sechs Personen mit großen Koffern vor der Zahlung Platz mit Dagmar klären.'],
 ['Maletas y carga|Luggage space|Bagages|Bagagem|Gepäck','equipaje maletas bultos maleta carga luggage baggage bags suitcase bagages malas bagagem gepack koffer','Indica el número de maletas y el tamaño de la mayor. Si llevas cochecito, bicicleta o cajas, envía las medidas a Dagmar. La capacidad depende también del número de pasajeros.|List your bags and the largest size. Send Dagmar dimensions for strollers, bikes or boxes. Space also depends on passenger count.|Indiquez le nombre de valises et la taille de la plus grande. Envoyez les dimensions des objets encombrants à Dagmar. La place dépend aussi des passagers.|Informe a quantidade de malas e o tamanho da maior. Envie as medidas de itens grandes a Dagmar. O espaço depende do número de passageiros.|Anzahl und Größe des größten Koffers angeben. Maße sperriger Gegenstände an Dagmar senden. Platz hängt auch von der Personenzahl ab.'],
 ['Vehículo y confort|Car & comfort|Véhicule et confort|Carro e conforto|Fahrzeug und Komfort','carro coche auto vehiculo toyota highlander suv musica silencio temperatura aire vehicle music quiet comfort confort car','El vehículo anunciado es una Toyota Grand Highlander Limited negra, modelo 2024. En las preferencias del viaje puedes indicar temperatura, música o si prefieres viajar en silencio.|The listed vehicle is a black 2024 Toyota Grand Highlander Limited. Set temperature, music and quiet ride preferences in your trip details.|Le véhicule annoncé est un Toyota Grand Highlander Limited noir de 2024. Précisez température, musique ou silence dans vos préférences.|O veículo anunciado é um Toyota Grand Highlander Limited preto 2024. Indique temperatura, música ou preferência por silêncio.|Angegeben ist ein schwarzer Toyota Grand Highlander Limited von 2024. Wünsche zu Temperatur, Musik oder Ruhe bei der Fahrt angeben.'],
 ['Paradas extra|Extra stops|Arrêts en route|Paradas extras|Zwischenstopps','paradas parada intermedia recoger varias agregar anadir extra stops stop addresses arrets paradas zwischenstopps','En Viaje toca Añadir parada. Puedes incluir hasta 5 paradas intermedias. Ponlas en orden y revisa de nuevo la duración y el precio antes de enviar la solicitud.|Use Add stop for up to 5 intermediate stops. Put them in order and check the updated duration and fare before submitting.|Ajoutez jusqu’à 5 arrêts intermédiaires dans l’ordre voulu. Vérifiez la durée et le prix avant envoi.|Adicione até 5 paradas intermediárias em ordem e confira o tempo e o preço antes de enviar.|Bis zu 5 Zwischenstopps in Reihenfolge hinzufügen. Vor dem Senden Dauer und Preis prüfen.'],
 ['Niños y sillas|Children & seats|Sièges enfants|Cadeirinhas|Kindersitze','nino ninos bebe bebes infantil silla sillita menor carseat child children baby booster childseat enfant crianca kinder','Antes de reservar, consulta a Dagmar si hay una silla adecuada disponible o si debes llevar la tuya. Indica cuántas necesitas. El formulario por sí solo no garantiza una silla.|Ask Dagmar before booking whether a suitable child seat is available or you should bring your own. Specify how many you need. Seats are not guaranteed by the form.|Avant de réserver, demandez à Dagmar si des sièges adaptés sont disponibles ou si vous devez apporter les vôtres. Précisez le nombre.|Antes de reservar, pergunte a Dagmar se há cadeirinhas adequadas ou se deve levar as suas. Indique quantas precisa.|Vorab bei Dagmar nach passenden Kindersitzen fragen oder eigene mitbringen, falls vereinbart. Anzahl angeben.'],
 ['Ayuda especial|Special requests|Besoins particuliers|Pedidos especiais|Besondere Wünsche','mascota mascotas perro gato animal asistencia accesibilidad ruedas andador silla ruedas movilidad discapacidad pets dog cat wheelchair accessible animaux animaux cachorro rollstuhl','Para una silla de ruedas, un andador o una mascota, consulta los detalles con Dagmar antes del viaje. Describe el espacio o la ayuda que necesitas para subir. Evita enviar información médica.|For wheelchairs, walkers or pets, discuss arrangements with Dagmar before your ride. Explain space or boarding needs without sharing medical records.|Pour un fauteuil, un déambulateur ou un animal, précisez vos besoins à Dagmar avant le trajet. Évitez les données médicales.|Para cadeira de rodas, andador ou animal, combine os detalhes com Dagmar. Explique o espaço ou a ajuda necessária sem enviar dados médicos.|Bei Rollstuhl, Gehhilfe oder Tier den Platzbedarf und Einstieg vorab mit Dagmar klären. Keine medizinischen Daten senden.'],

 ['IAH y Hobby|IAH & Hobby|IAH et Hobby|IAH e Hobby|IAH und Hobby','aeropuerto aeropuerto iah hou hobby bush george aeropuerto terminal aeropuerto airport flughafen aeroport aeroporto','En Inicio elige IAH (George Bush) o HOU (Hobby). Verifica si es origen o destino. Añade aerolínea, número de vuelo y terminal. Acuerda con Dagmar el punto exacto de encuentro antes de salir.|Choose IAH (George Bush) or HOU (Hobby) on Home. Check pickup versus drop-off. Add airline, flight number and terminal. Agree on a meeting point with Dagmar.|À l’accueil, choisissez IAH (George Bush) ou HOU (Hobby). Vérifiez le sens, précisez compagnie, vol et terminal. Fixez le lieu de rencontre avec Dagmar.|Escolha IAH (George Bush) ou HOU (Hobby) na página inicial. Confira o sentido, informe companhia, voo e terminal e combine o encontro com Dagmar.|Auf der Startseite IAH (George Bush) oder HOU (Hobby) wählen. Richtung prüfen, Fluggesellschaft, Flugnummer und Terminal angeben. Treffpunkt mit Dagmar vereinbaren.'],
 ['Vuelo retrasado|Flight delay|Vol retardé|Voo atrasado|Flug verspätet','vuelo vuelos aterriza avion retrasado demorado demora retraso escala vuelo retrasado flight delay delayed plane airline vol retard voo atraso flug verspatet','Si cambia tu vuelo, avisa a Dagmar con el nuevo horario de Houston, número de vuelo y terminal. Solicita el cambio en tu enlace si está disponible. La hora original sigue vigente hasta que se apruebe el cambio.|Send Dagmar your updated Houston time, flight and terminal. Request a change in your link if possible. The original time applies until approved.|Envoyez à Dagmar la nouvelle heure de Houston, le vol et le terminal. Demandez le changement dans votre lien. L’heure initiale reste valable jusqu’à approbation.|Avise Dagmar do novo horário de Houston, voo e terminal. Solicite a alteração pelo link. O horário original vale até a aprovação.|Neue Houston-Zeit, Flug und Terminal an Dagmar senden. Änderung über den Link anfragen. Bis zur Freigabe gilt die ursprüngliche Zeit.'],
 ['Puerto de Galveston|Galveston port|Port de Galveston|Porto de Galveston|Hafen Galveston','galveston crucero cruceros barco barco puerto naviera embarque desembarque cruise cruises port ship terminal crucero croisiere cruzeiro hafen','Elige Galveston y confirma con tu naviera el barco, la fecha y la terminal. Si desembarcas, deja margen para recoger el equipaje. La escala del calendario no confirma tu hora de salida.|Select Galveston. Verify ship, date and terminal with the cruise line. Allow time for luggage after disembarking. The calendar does not confirm your exit time.|Choisissez Galveston. Vérifiez navire, date et terminal auprès de la compagnie. Prévoyez les bagages. L’escale ne confirme pas l’heure de sortie.|Escolha Galveston. Confirme navio, data e terminal com a companhia. Reserve tempo para as malas. A escala não confirma a hora de saída.|Galveston wählen. Schiff, Datum und Terminal bei der Reederei prüfen. Zeit für Gepäck einplanen. Der Kalender bestätigt keine Ausstiegszeit.'],
 ['Eventos y fechas|Events & dates|Événements|Eventos e datas|Veranstaltungen','eventos evento concierto estadio concierto partido agenda calendario festival eventos y cruceros events concert stadium calendar games evenement veranstaltungen','Abre Viaje → Eventos y cruceros. Elige Hoy, Próximos o la fecha de recogida si ya la configuraste. Filtra por categoría, ciudad o nombre. Abre la fuente para verificar horario y recinto.|Open Book a Ride → Events & cruises. Choose Today, Upcoming or your pickup date. Filter by category, city or name. Verify time and venue at the source.|Dans Trajet, ouvrez Événements et croisières. Choisissez la date et filtrez par catégorie, ville ou nom. Vérifiez heure et lieu à la source.|Em Viagem, abra Eventos e cruzeiros. Selecione a data e filtre por categoria, cidade ou nome. Verifique horário e local na fonte.|Unter Fahrt die Veranstaltungen und Kreuzfahrten öffnen. Datum wählen und nach Kategorie, Ort oder Name filtern. Zeit und Ort an der Quelle prüfen.'],
 ['Tráfico y clima|Traffic & weather|Trafic et météo|Trânsito e clima|Verkehr und Wetter','pronostico clima llueve lluvia tiempo meteorologico trafico duracion demora viaje weather traffic rain duration eta meteo wetter','Inicio muestra el tiempo de Houston. En Viaje, indica el horario para consultar la previsión disponible. Los tiempos de carretera son estimaciones. Para un vuelo o crucero deja margen para tráfico y embarque.|Home shows Houston weather. Enter the trip time to see available forecasts. Travel times are estimates. Allow extra time for traffic and boarding.|L’accueil affiche la météo de Houston. Indiquez l’horaire pour les prévisions disponibles. Prévoyez une marge pour le trafic et l’embarquement.|A página inicial mostra o clima de Houston. Informe a hora para ver a previsão disponível. Reserve uma margem para trânsito e embarque.|Startseite zeigt Wetter in Houston. Fahrtzeit für Prognose eingeben. Fahrtdauer ist geschätzt. Puffer für Verkehr und Boarding einplanen.'],
 ['Punto de encuentro|Meeting point|Lieu de rendez-vous|Ponto de encontro|Treffpunkt','encuentro donde recoger recogida conductor ubicacion gps mapa localizar llega en camino meeting pickup location map tracking driver position standort','En el enlace del viaje confirmado revisa el estado y el mapa si está disponible. Para evitar confusiones, acuerda con Dagmar una puerta, nivel o referencia visible. Este asistente no ve la ubicación del conductor.|Check status and any available map in your confirmed trip link. Agree on a door, level or landmark with Dagmar. This assistant cannot see the driver’s location.|Consultez le statut et la carte dans le lien confirmé. Convenez d’une porte ou d’un niveau avec Dagmar. L’assistant ne voit pas sa position.|Confira o status e o mapa no link confirmado. Combine uma porta ou andar com Dagmar. O assistente não vê a localização do motorista.|Status und verfügbare Karte im Fahrtlink prüfen. Tür, Ebene oder Treffpunkt mit Dagmar vereinbaren. Der Assistent sieht den Fahrerstandort nicht.'],

 ['¿Cómo pago?|How do I pay?|Comment payer ?|Como pagar?|Wie bezahlen?','pagos pagar pago stripe tarjeta credito debito apple pay google pay metodos payment pay credit card payer pagamento bezahlen','Abre el enlace privado tras la aprobación. Revisa la tarifa, elige la propina si quieres y acepta las condiciones. Pulsa el botón de Stripe. Las opciones de tarjeta, Apple Pay o Google Pay dependen del dispositivo. Verifica el estado al volver.|After approval open your link, review the fare, choose an optional tip and accept terms. Select Stripe. Card, Apple Pay or Google Pay options vary by device. Check status on return.|Après accord, ouvrez le lien, vérifiez le prix, choisissez un pourboire facultatif, acceptez les conditions et passez à Stripe. Les moyens dépendent de l’appareil. Vérifiez le statut au retour.|Após aprovação, confira o valor no link, escolha a gorjeta opcional, aceite os termos e use Stripe. As opções dependem do aparelho. Confira o status ao voltar.|Nach Freigabe Preis im Link prüfen, optional Trinkgeld wählen, Bedingungen akzeptieren und Stripe öffnen. Zahlungsarten hängen vom Gerät ab. Danach Status prüfen.'],
 ['Retención de fondos|Card hold|Préautorisation|Pré-autorização|Reservierter Betrag','retencion retenido autorizacion autorizar fondos pagar al finalizar monto mayor maximum hold authorization held deposit preautorisation bloqueado','Si eliges autorizar ahora, el máximo incluye tarifa, propina confirmada y hasta $15 por recogida para espera. Al finalizar se cobra la tarifa, la propina y la espera real. Se libera la parte no usada. El banco determina cuándo vuelve a estar disponible.|An optional hold covers fare, confirmed tip and up to $15 per pickup for waiting. The final charge uses actual waiting time. Unused funds are released. Bank timing varies.|L’autorisation couvre le trajet, le pourboire et jusqu’à 15 $ par prise en charge pour l’attente. Seule l’attente réelle est facturée. Le solde est libéré selon les délais bancaires.|A autorização cobre tarifa, gorjeta e até US$ 15 por embarque para espera. Só a espera real é cobrada. A liberação do restante depende do banco.|Die Reservierung umfasst Preis, Trinkgeld und bis zu 15 USD pro Abholung für Wartezeit. Nur tatsächliche Wartezeit wird berechnet. Freigabe des Rests hängt von der Bank ab.'],
 ['Pago con error|Payment issue|Erreur de paiement|Erro no pagamento|Zahlungsproblem','fallo error rechazado cobro doble duplicado pague pagado cobrado verificado pago rechazado failed declined twice charged issue already paid erreur recusado abgelehnt','Si ya intentaste pagar, vuelve a abrir tu enlace y actualiza el estado. Si hay un cargo o una retención y no ves confirmación, consulta a Dagmar antes de repetir. Facilita solo la referencia, nunca números de tarjeta ni códigos.|Reopen your link and refresh. If charged or on hold without confirmation, ask Dagmar before trying again. Share only your booking reference, never card details or codes.|Rouvrez le lien et actualisez. En cas de débit ou blocage sans confirmation, contactez Dagmar avant de réessayer. Donnez uniquement la référence.|Reabra o link e atualize. Se houve cobrança ou bloqueio sem confirmação, fale com Dagmar antes de repetir. Informe apenas a referência.|Link erneut öffnen und aktualisieren. Bei Belastung oder Sperre ohne Bestätigung vor erneutem Versuch Dagmar kontaktieren. Nur Buchungsreferenz nennen.'],
 ['¿Cómo dejo propina?|How do I tip?|Pourboire|Gorjeta|Trinkgeld','propina propinas tips tip porcentaje voluntaria paypal venmo cashapp cash app apple cash zelle gorjeta pourboire trinkgeld','La propina es opcional. En Pagos elige un importe o un porcentaje sobre la tarifa. Si abres una app externa, verifica destinatario y monto antes de enviar. Algunas apps requieren introducirlo manualmente. La propina no paga la reserva.|Tips are optional. In Payments choose an amount or a percentage of your fare. Verify recipient and amount in the external app. Some require manual entry. Tips do not pay the fare.|Le pourboire est facultatif. Choisissez un montant ou un pourcentage. Vérifiez bénéficiaire et montant dans l’application externe. Saisie manuelle parfois nécessaire. Le trajet se règle séparément.|A gorjeta é opcional. Escolha valor ou percentual. Confira destinatário e valor no aplicativo externo. Alguns exigem digitação manual. A tarifa é separada.|Trinkgeld ist freiwillig. Betrag oder Prozentsatz auswählen. Empfänger und Betrag in der externen App prüfen, ggf. manuell eingeben. Fahrpreis separat bezahlen.'],
 ['Reembolsos|Refunds|Remboursement|Reembolso|Erstattung','reembolso devolucion devolver dinero devuelven refund money back remboursement estorno erstattung','Antes de confirmar la cancelación, revisa el cargo y la devolución calculados en el enlace. Si solo autorizaste fondos, puede haber una liberación en vez de un abono. Las propinas anticipadas no se devuelven si tú cancelas.|Check the fee and refund shown before cancelling. A hold may be released instead of refunded. Prepaid tips are not returned when you cancel.|Vérifiez frais et remboursement avant d’annuler. Une autorisation peut être libérée. Les pourboires anticipés restent acquis si vous annulez.|Veja a taxa e o reembolso antes de cancelar. Uma autorização pode ser liberada. Gorjetas antecipadas não são devolvidas se você cancelar.|Gebühr und Erstattung vor Stornierung prüfen. Eine Sperre kann aufgehoben werden. Vorausbezahltes Trinkgeld wird bei eigener Stornierung nicht erstattet.'],
 ['Prueba o pago real|Demo or real payment|Démo ou paiement réel|Demo ou pagamento real|Demo oder Zahlung','demo prueba simulacion simulador real testing test sandbox','La demo simula las reservas y el pago del viaje. Usa datos ficticios. Los enlaces externos de propina sí pueden abrir aplicaciones reales. No confirmes transferencias de prueba.|The demo simulates bookings and fares. Use fictional details. External tipping links can open real apps. Never confirm test transfers.|La démo simule les réservations et le règlement. Utilisez des données fictives. Les liens de pourboire peuvent ouvrir de vraies applications. Ne confirmez aucun transfert test.|A demo simula reservas e tarifas. Use dados fictícios. Links de gorjeta podem abrir aplicativos reais. Não confirme transferências de teste.|Die Demo simuliert Buchung und Fahrtzahlung. Testdaten verwenden. Trinkgeldlinks können echte Apps öffnen. Keine Testüberweisung bestätigen.'],

 ['Cambiar mi viaje|Change my trip|Modifier le trajet|Alterar viagem|Fahrt ändern','cambiar cambio modificar editar reprogramar horario modificar fecha direccion destino changes change reschedule modify modifier alterar andern','En tu enlace privado solicita el cambio hasta 60 minutos antes de la recogida. Revisa la nueva ruta y el precio propuesto. La solicitud no modifica la reserva hasta su aprobación. Si falta menos tiempo, habla con Dagmar.|Request changes in your link at least 60 minutes before pickup. Review the new route and fare. The original booking stands until approved. For later requests ask Dagmar.|Demandez une modification via le lien au moins 60 min avant le départ. Vérifiez trajet et tarif. La réservation reste inchangée jusqu’à accord. Plus tard, contactez Dagmar.|Solicite alterações pelo link com pelo menos 60 min de antecedência. Confira rota e preço. A reserva só muda após aprovação. Mais tarde, fale com Dagmar.|Änderungen im Link mindestens 60 Min. vorher anfragen. Strecke und Preis prüfen. Erst die Freigabe ändert die Buchung. Später Dagmar kontaktieren.'],
 ['¿Cómo cancelo?|How do I cancel?|Comment annuler ?|Como cancelar?|Wie stornieren?','cancelar cancelar reserva cancelacion anular retiro retirar cancel cancellation annuler cancelar stornieren','Abre tu enlace privado. Si todavía es una solicitud, busca Retirar solicitud. Si ya reservaste, revisa el cargo y el reembolso, verifica el correo y confirma la cancelación. Escribir aquí no cancela nada.|Open your private link. Withdraw a pending request or review the cancellation fee and refund, verify your email and confirm cancellation. Chat does not cancel rides.|Ouvrez le lien privé. Retirez la demande ou vérifiez frais et remboursement, confirmez votre e-mail puis annulez. Le chat ne peut pas annuler.|Abra seu link. Retire o pedido pendente ou confira taxa e reembolso, verifique o e-mail e confirme o cancelamento. O chat não cancela viagens.|Privaten Link öffnen. Anfrage zurückziehen oder Gebühr und Erstattung prüfen, E-Mail bestätigen und stornieren. Chat storniert keine Fahrten.'],
 ['Cargos al cancelar|Cancellation fees|Frais d’annulation|Taxas de cancelamento|Stornogebühren','penalizacion penalidad multa cargo cancelar cargos cancelar politica cancelacion cuanto pierdo fees cancellation fee penalty frais taxas stornogebuhren','Por tramo sin iniciar, según el tiempo que falte para la recogida\n• 60 min o más → 0 %\n• 30 a menos de 60 → 35 %\n• 15 a menos de 30 → 50 %\n• Menos de 15 → 75 %\n• Ausencia confirmada → 100 %\nLa tarifa se cancela gratis los primeros 5 min tras pagar o autorizar, antes de salir. Revisa el cálculo de tu enlace.|Per unstarted leg before pickup\n• 60+ min → 0%\n• 30–59 min → 35%\n• 15–29 min → 50%\n• Under 15 min → 75%\n• Confirmed no-show → 100%\nNo fare penalty within 5 min of payment or authorization before departure. Check your link.|Par trajet non commencé, avant le départ\n60 min ou plus → 0 %\n30–59 min → 35 %\n15–29 min → 50 %\nMoins de 15 min → 75 %\nAbsence confirmée → 100 %\nTarif sans frais les 5 premières minutes après paiement ou autorisation avant le départ. Vérifiez le lien.|Por trecho não iniciado, antes da saída\n60 min ou mais → 0%\n30–59 min → 35%\n15–29 min → 50%\nMenos de 15 min → 75%\nAusência confirmada → 100%\nSem taxa nos primeiros 5 min após pagamento ou autorização antes da saída. Confira no link.|Je nicht begonnener Strecke vor Abholung\nAb 60 Min. → 0 %\n30–59 Min. → 35 %\n15–29 Min. → 50 %\nUnter 15 Min. → 75 %\nBestätigtes Nichterscheinen → 100 %\nIn den ersten 5 Min. nach Zahlung oder Autorisierung vor Fahrtbeginn gebührenfrei. Link prüfen.'],
 ['Tiempo de espera|Waiting time|Temps d’attente|Tempo de espera|Wartezeit','espera esperar esperan esperas cortesia gratis minutos espera retraso pasajero waiting wait grace attente espera wartezeit','Por recogida tienes 5 minutos gratis, o 15 en aeropuertos y puertos de cruceros. Cuenta desde la hora reservada o la llegada registrada, la que sea posterior. Después son $0.50 por minuto completo, hasta $15. Ejemplo en IAH, 20 minutos de espera total cuestan $2.50.|Each pickup includes 5 free minutes, or 15 at airports and cruise ports. Timing starts at scheduled pickup or recorded arrival, whichever is later. Then $0.50 per full minute, capped at $15. At IAH, 20 minutes total costs $2.50.|5 min offertes, 15 aux aéroports et ports de croisière. Début à la plus tardive des deux heures, réservation ou arrivée enregistrée. Puis 0,50 $ par minute complète, plafond 15 $. À IAH, 20 min coûtent 2,50 $.|5 min grátis, 15 em aeroportos e portos de cruzeiro. Conta do horário reservado ou da chegada registrada, o que ocorrer depois. US$ 0,50 por minuto completo até US$ 15. Em IAH, 20 min custam US$ 2,50.|5 Min. frei, 15 an Flughäfen und Kreuzfahrthäfen. Es zählt der spätere Zeitpunkt von Buchungszeit und registrierter Ankunft. Danach 0,50 USD pro voller Minute, höchstens 15 USD. In IAH kosten 20 Min. insgesamt 2,50 USD.'],
 ['Conductor tarde|Driver late|Retard du chauffeur|Motorista atrasado|Fahrer verspätet','conductor tarde conductor retrasado conductor demora conductor no llega conductor cancela driver late driver delay chauffeur retard motorista atrasado fahrer verspatet','Comprueba el estado de tu viaje y llama a Dagmar si no lo encuentras. Si el conductor cancela o lleva más de 10 minutos de retraso, los tramos sin iniciar se pueden cancelar sin penalización de tarifa. Comprueba el importe en tu enlace.|Check trip status and call Dagmar if needed. If the driver cancels or is more than 10 minutes late, unstarted legs have no fare cancellation penalty. Check your link.|Vérifiez le statut et appelez Dagmar. Si le chauffeur annule ou dépasse 10 min de retard, les trajets non commencés sont annulables sans frais de trajet. Vérifiez le lien.|Confira o status e ligue para Dagmar. Se o motorista cancelar ou atrasar mais de 10 min, os trechos não iniciados podem ser cancelados sem taxa. Veja o link.|Status prüfen und Dagmar anrufen. Bei Absage des Fahrers oder mehr als 10 Min. Verspätung entfallen Stornogebühren für nicht begonnene Strecken. Link prüfen.'],
 ['Ausencia del pasajero|No-show|Absence|Não compareci|Nichterscheinen','ausencia ausente no show noshow no aparezco no llego perder viaje absence ausencia nichterscheinen','Si vas tarde, avisa a Dagmar. Pasar la hora no genera automáticamente un cargo del 100 %. Para confirmar ausencia, el conductor debe registrar su llegada, esperar al menos 10 minutos desde la hora más tardía entre reserva y llegada y respetar la cortesía aplicable.|Contact Dagmar if late. Missing the pickup time alone does not trigger 100%. The driver must record arrival, wait at least 10 minutes from the later of arrival and pickup time, respect the grace period and confirm absence.|Prévenez Dagmar. Les 100 % exigent une arrivée enregistrée, au moins 10 min après la plus tardive des heures prévue et réelle, la fin du délai offert et une absence confirmée.|Avise Dagmar. A taxa de 100% exige chegada registrada, pelo menos 10 min após o mais tardio entre horário e chegada, fim da cortesia e ausência confirmada.|Dagmar informieren. 100 % erst nach registrierter Ankunft, mindestens 10 Min. ab dem späteren Zeitpunkt von Abholung und Ankunft, Ablauf der Kulanz und bestätigtem Nichterscheinen.'],

 ['Crear cuenta|Create account|Créer un compte|Criar conta|Konto anlegen','cuenta registro crear login iniciar sesion correo verificacion codigo acceso email account sign up register verification code compte conta konto','Desde Inicio pulsa Iniciar sesión o crear cuenta e indica el correo. Verifica el código de un solo uso en 10 minutos. Si no llega, revisa spam, confirma la dirección y solicita otro. Nunca envíes el código por chat.|On Home choose Sign in or create account. Enter your email and verify the one-time code within 10 minutes. Check spam and your address before requesting another. Never share codes in chat.|À l’accueil, choisissez connexion ou création de compte. Vérifiez le code envoyé par e-mail sous 10 min. Vérifiez les indésirables et l’adresse. Ne partagez pas le code.|Na página inicial, entre ou crie sua conta. Verifique o código por e-mail em 10 min. Confira o spam e o endereço antes de pedir outro. Nunca envie códigos no chat.|Auf der Startseite anmelden oder Konto erstellen. E-Mail-Code binnen 10 Min. bestätigen. Spam und Adresse prüfen. Code nie im Chat teilen.'],
 ['Face ID y passkey|Face ID & passkey|Clé d’accès|Chave de acesso|Passkey','passkey face id faceid touchid huella pin biometria contrasena password fingerprint cle acces biometria','Tras verificar el correo, abre tu perfil y elige Crear passkey. El dispositivo ofrece los métodos compatibles, como Face ID, Touch ID, huella o PIN. Si falla, vuelve a entrar por correo.|Verify your email and choose Create passkey in your profile. Your device offers supported options such as Face ID, Touch ID, fingerprint or PIN. Use email if needed.|Vérifiez l’e-mail et créez une clé d’accès dans votre profil. Face ID, Touch ID, empreinte ou PIN dépendent de l’appareil. Sinon, utilisez l’e-mail.|Verifique o e-mail e crie uma chave de acesso no perfil. Face ID, Touch ID, digital ou PIN dependem do aparelho. Se necessário, use o e-mail.|Nach E-Mail-Prüfung im Profil Passkey erstellen. Face ID, Touch ID, Fingerabdruck oder PIN hängen vom Gerät ab. Alternativ E-Mail nutzen.'],
 ['Dagmar Club|Dagmar Club|Dagmar Club|Dagmar Club|Dagmar Club','club puntos descuento recompensa fidelidad lealtad canjear points rewards loyalty discount points pontos punkte','Cada reserva completada y pagada suma 1 punto. Con 5 puedes ahorrar $5 si la tarifa lo permite. Abre Club con tu cuenta y usa el mismo correo, teléfono y código de lealtad. Guarda ese código en privado.|Each completed paid booking earns 1 point. Five can save $5 on eligible fares. Open Club and use the same email, phone and private loyalty code.|Chaque réservation terminée et payée rapporte 1 point. Avec 5, économisez 5 $ sur les tarifs éligibles. Utilisez les mêmes e-mail, téléphone et code privé dans Club.|Cada reserva concluída e paga vale 1 ponto. Com 5, economize US$ 5 em tarifas elegíveis. Use o mesmo e-mail, telefone e código privado no Club.|Pro abgeschlossener bezahlter Buchung 1 Punkt. Mit 5 Punkten bei passenden Tarifen 5 USD sparen. Gleiche E-Mail, Telefonnummer und privaten Code im Club nutzen.'],
 ['Alertas y SMS|Alerts & SMS|Alertes et SMS|Avisos e SMS|Hinweise und SMS','notificacion notificaciones sonido avisos alerta sms mensajes audio campana alerts notifications sound notifications avisos ton','Activa los avisos de la solicitud y permite el sonido tras tocar la página. Si eliges SMS, confirma el consentimiento. El navegador puede suspender avisos al cerrar la página. Consulta también tu enlace privado.|Enable request alerts and tap the page to allow sound. Opt in separately for SMS. Closing the page can pause browser alerts. Check your private link too.|Activez les alertes et touchez la page pour le son. Acceptez les SMS séparément. Fermer la page peut suspendre les alertes. Consultez aussi le lien.|Ative os avisos e toque na página para o som. Autorize SMS separadamente. Fechar a página pode suspender alertas. Confira o link privado.|Hinweise aktivieren und für Ton Seite antippen. SMS separat zulassen. Schließen der Seite kann Hinweise unterbrechen. Privaten Link prüfen.'],
 ['Objeto perdido|Lost item|Objet perdu|Objeto perdido|Fundsache','olvide deje perdido perdida objetos celular telefono cartera mochila olvido pertenencias lost item forgot left behind trouve objet esqueci verloren','Contacta a Dagmar con la fecha, hora aproximada y descripción del objeto. Indica en qué asiento viajabas. No publiques contraseñas, contenido de documentos ni datos de tarjetas. Solo Dagmar puede confirmar si apareció.|Contact Dagmar with date, approximate time, item and seat. Do not share passwords, document contents or card details. Only Dagmar can confirm recovery.|Indiquez à Dagmar date, heure, objet et siège. Ne transmettez ni mot de passe ni données de documents ou cartes. Dagmar vérifiera.|Informe a Dagmar data, hora, objeto e assento. Não envie senhas nem dados de cartões ou documentos. Dagmar poderá verificar.|Dagmar Datum, Uhrzeit, Gegenstand und Sitzplatz nennen. Keine Passwörter, Ausweis- oder Kartendaten senden. Dagmar prüft den Fund.'],
 ['Hablar con Dagmar|Talk to Dagmar|Parler à Dagmar|Falar com Dagmar|Dagmar kontaktieren','hablar humano persona agente contactar contacto whatsapp llamar llamada comunicar directo ayuda chat agent human support contact help sprechen','Pulsa Chat con Dagmar para escribir o abre Contacto para llamar, usar WhatsApp o enviar correo. Dagmar puede tardar en responder si conduce. La demo de chat solo comunica pestañas de este navegador.|Select Chat with Dagmar or open Contact for phone, WhatsApp and email. Replies may take time while driving. Demo chat only connects tabs in this browser.|Choisissez Chat avec Dagmar ou Contact pour téléphone, WhatsApp ou e-mail. Une réponse peut tarder en conduite. La démo relie uniquement les onglets de ce navigateur.|Use Chat com Dagmar ou Contato para ligação, WhatsApp e e-mail. A resposta pode demorar enquanto dirige. A demo conecta apenas abas deste navegador.|Chat mit Dagmar oder Kontakt für Anruf, WhatsApp und E-Mail wählen. Antworten während der Fahrt können dauern. Demo-Chat verbindet nur Tabs dieses Browsers.']
 ]
 const norm60=(s       )=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
 const skip60=new Set('como donde para con por que una los las del hay quiero puedo saber tengo del me mi son el es los viaje viajes you your the for what how can are and does can ride trip sur les est pour quel une mon com uma meu para die und was ich der wie'.split(' '))
 const tokens60=s=>Array.from(new Set        (norm60(s).split(' ').filter(w=>w.length>2&&!skip60.has(w))))
 const index60=answers.map(([title,words])=>tokens60(title+' '+words))
 const weights60=new Map([...new Set(index60.flat())].map(w=>[w,1/Math.sqrt(index60.filter(v=>v.includes(w)).length)]))
 const rules60                  =[

 [/\b(perdi|olvide|lost|forgot).*(enlace|link)\b/,4],
 [/\b(contacto|contactar|hablar con dagmar|numero de telefono)\b$/,35],
 [/\b(servicio|disponible|disponibilidad|disponibilite|available|availability)\b/,2],
 [/\b(para mi|donde esta|donde viene|ubicacion|donde va|where is|tracking|rastrear|seguimiento).*(conductor|chofer|driver|dagmar|viaje|viaje confirmado)\b/,17],
 [/\b(cuanto dura|cuanto tarda|duracion|how long|traffic|trafico|clima|weather|wetter|meteo)\b/,16],
 [/\b(apple pay|google pay|stripe|tarjetas?|card|credito|debito)\b/,18],
 [/\b(stop|paradas?|stops|arrets|zwischenstopps)\b/,9],
 [/\b(hablar con|talk to|speak to|falar com|parler a|humano|human|agent|agente|whatsapp|llamar|contactar|contact|ayuda humana)\b/,35],
 [/\b(objeto|olvide|forgot|lost item|deje mi|perdi mi (celular|cartera|telefono)|fundsache)\b/,34],
 [/\b(silla de ruedas|wheelchair|fauteuil|cadeira de rodas|rollstuhl)\b/,11],
 [/\b(child seat|car seat|infantil|bebe|ninos?|kindersitze?)\b/,10],
 [/\b(no show|ausencia|no aparezco|noshow)\b/,29],
 [/(conductor|chofer|driver|dagmar|motorista|chauffeur|fahrer).*(tarde|retras|demora|no llega|cancel|late|delay|atras|retard|verspat)/,28],
 [/\b(espera|esperan|esperar|waiting|wait|attente|wartezeit|cortesia)\b/,27],
 [/\b(reembolso|refund|devuelven|devolucion|estorno|erstattung|remboursement)\b/,22],
 [/(cuanto|cobr|penal|cargo|precio|multa|fee|cost|frais|taxa|pago|politica).*cancel|cancel.*(cobr|cuanto|penal|cargo|gratis|tiempo|fee|cost|free|frais|taxa|precio|minut)|stornogeb/,26],
 [/\b(cancelar|cancelacion|cancel|annuler|stornieren|retirar)\b/,25],
 [/\b(vuelo|flight|avion|voo|flug|vol)\b.*(retras|tarde|delay|late|atras|retard|verspat|demor)|(retras|delay|atras|retard).*(vuelo|flight|voo|vol)/,13],
 [/\b(eventos y cruceros|events and cruises|eventos e cruzeiros)\b/,15],
 [/\b(apple cash|cash app|tip|tips|propinas?|gorjeta|trinkgeld|pourboire)\b/,21],
 [/\b(ya pague|cobraron dos|pago doble|pago.*(error|rechaz|fall)|charged twice|payment failed|declined|erro no pagamento)\b/,20],
 [/\b(retencion|retuvieron|retuvie[a-z]+|autoriz[a-z]+|hold|pagar al finalizar)\b/,19],
 [/\b(cuantos pasajeros|cuantas personas|how many passengers|how many people|capacidad|cuantos caben)\b/,6],
 [/\b(maletas?|equipaje|luggage|bags|bagagem|gepack)\b/,7],
 [/\b(ida y vuelta|round trip|ida e volta|aller retour)\b/,5],
 [/\b(cuanto cuesta|cuanto cobran|cuanto vale|cuanto sale|tarifa|precio|costaria|how much|price|fare|preco|prix|kostet)\b/,1],
 [/\b(iah|hou|hobby|bush|aeropuerto|airport)\b/,12],
 [/\b(puntos|points|pontos|club|punkte)\b/,32],
 [/\b(passkey|face id|touch id|huella|pin)\b/,31],
 [/\b(mis reservas|my bookings|mis viajes|my rides|perdi el enlace)\b/,4],
 [/\b(pendiente|pendientes|confirmed|confirmada|pending)\b/,3],
 [/\b(reservar|book|reservar viaje|reserver|buchen)\b/,0]
 ]
 function find60(q       ){
  const normalized=norm60(q)
  const exact=answers.findIndex(a=>a[0].split('|').some(t=>norm60(t)===normalized))
  if(exact>=0)return exact
  const rule=rules60.find(([re])=>re.test(normalized))
  if(rule)return rule[1]
  const tokens=tokens60(q)
  const hits=index60.map((terms,i)=>({i,score:tokens.reduce((v,w)=>v+(terms.includes(w)?weights60.get(w):0),0)})).sort((a,b)=>b.score-a.score)
  return hits[0].score>=.5&&hits[0].score>hits[1].score+.09?hits[0].i:-1
 }
 const topics60=()=>text('Ver los 6 temas|Browse 6 topics|Voir les 6 thèmes|Ver os 6 temas|6 Themen ansehen')
 const back60=()=>text('Inicio de ayuda|Help home|Accueil de l’aide|Início da ajuda|Hilfeübersicht')
 function options60(list         ,group=-1){
  chips.replaceChildren();chips.scrollTop=0
  for(const i of list)el(chips,'button',text(answers[i][0]),()=>ask60(text(answers[i][0]),i))
  el(chips,'button',topics60(),groups60,'more60')
  if(group!==-1)el(chips,'button',back60(),start60)
  else el(chips,'button',text('Hablar con Dagmar|Talk to Dagmar|Parler à Dagmar|Falar com Dagmar|Dagmar kontaktieren'),()=>open57(true))
 }
 function groups60(){
  chips.replaceChildren();chips.scrollTop=0
  categories60.forEach((label,i)=>el(chips,'button',text(label),()=>options60(Array.from({length:6},(_,k)=>6*i+k),i)))
  el(chips,'button',back60(),start60,'more60')
 }
 function start60(){
  const path=location.pathname
  const list=location.hash==='#club'||node('club')?.hidden===false?[32,30,31,4]:path.endsWith('pending.html')?[3,4,24,25]:path.endsWith('myreservations.html')?[4,17,24,25]:path.includes('paymentmethods')?[21,18,20,23]:path.includes('payment')?[18,19,20,21]:path.includes('contactus')?[35,34,17,33]:path.includes('bookaride')?[1,5,9,15]:[0,1,12,14]
  options60(list)
 }
 function ask60(q       ,i=find60(q)){
  if(answerTimer||live)return
  const greeting=/^(hola|buenos dias|buenas|buenas tardes|hello|hi|bonjour|ola|hallo)$/.test(norm60(q))
  const fallback=greeting?text('¡Hola! Puedo ayudarte a cotizar, reservar o resolver dudas sobre tu viaje. ¿Por dónde empezamos?|Hi! I can help with fares, booking or your ride. Where should we start?|Bonjour ! Je peux vous aider avec les tarifs et les réservations. Par où commencer ?|Olá! Posso ajudar com preços ou reservas. Por onde começamos?|Hallo! Ich helfe bei Preisen und Buchungen. Womit beginnen wir?'):text('No tengo una respuesta segura para esa pregunta. Puedes elegir un tema o preguntar a Dagmar. Este asistente no consulta datos privados ni modifica reservas.|I am unsure. Pick a topic or ask Dagmar. This assistant cannot read private records or change bookings.|Choisissez un thème ou contactez Dagmar. Je ne peux pas lire ni modifier vos réservations.|Escolha um tema ou fale com Dagmar. Não posso consultar dados privados nem alterar reservas.|Bitte Thema wählen oder Dagmar fragen. Ich kann keine privaten Buchungen einsehen oder ändern.')
  const related=[[1,2,3],[0,9,5],[0,3,35],[18,4,25],[3,17,24],[9,24,26],[7,10,11],[6,11,8],[6,7,11],[5,1,24],[6,7,11],[7,10,35],[13,17,27],[24,17,27],[15,17,27],[14,16,0],[15,2,12],[28,27,33],[19,20,21],[27,20,22],[19,4,35],[18,23,22],[25,26,19],[18,21,35],[25,26,35],[26,22,24],[25,22,29],[29,28,19],[17,25,22],[27,26,35],[31,4,32],[30,33,35],[30,4,1],[3,4,35],[35,4,17],[34,17,33]]
  answer58(q,i<0?fallback:text(answers[i][2]),()=>{
   if(!greeting&&(i<0||[2,10,11,13,20,28,34,35].includes(i))){
    const button=el(log,'button',human.textContent+' →',()=>open57(true),'handoff60')
    button.setAttribute('aria-label',human.textContent)
   }
   options60(i<0?[0,4,18]:related[i],1)
   log.scrollTop=log.scrollHeight
  })
 }
 function bubble(s,own=false){el(log,'p',s,null,own?'own57':'');log.scrollTop=log.scrollHeight}
 const channel=demo&&'BroadcastChannel'in window?new BroadcastChannel('dagmar.demo.chat60'):null
 const params60=new URLSearchParams(location.search)
 const id60=params60.get('chat60')||params60.get('request')||({3:'DR-00003',4:'DR-00004'}[params60.get('preview')]||(!ride&&!driver&&location.pathname.endsWith('payment.html')?'DR-00004':''))
 if(demo&&!driver&&/^[a-z0-9-]{1,64}$/i.test(id60))room='t:'+id60
 const messages60=new Map              (),names60=new Map               (),alerts60=new Map               ()
 let counts60=new Map               ()
 function badges60(){
  if(!driver)return
  for(const control of document.querySelectorAll             ('[data-chat]')){
   const n=(demo?alerts60:counts60).get('t:'+control.dataset.chat)||0
   const base=control.dataset.caption62||control.getAttribute('aria-label')||'Chat'
   control.dataset.caption62=base
   control.setAttribute('aria-label',base+(n?' · '+caption()+' ('+n+')':''))
   if(n)control.dataset.alert=String(n)
   else delete control.dataset.alert
  }
 }
 function general62(){
  if(driver){stop58();generation++;room='';cursor=0;previous=queued58=roomList58=''}
  open57(driver||unread>0)
 }
 function preview62(value){
  if(!driver||!value||!unread)return
  trigger.querySelector('.peek62')?.remove()
  const tag=el(trigger,'span',String(value).slice(0,65),'','peek62')
  const r=trigger.getBoundingClientRect()
  tag.style.left=Math.max(8,Math.min(innerWidth-204,r.right-196))-r.left+'px'
  tag.style.top=r.top<95?'110%':'auto'
  tag.style.bottom=r.top<95?'auto':'110%'
  setTimeout(()=>tag.remove(),8000)
 }
 function alert62(id,value){
  if(driver&&sheet.open&&!id&&room.startsWith('t:')){
   const tag=el(sheet,'button','● '+general60+' · '+String(value||caption()).slice(0,44),()=>{tag.remove();general62()},'toast57 tripToast62')
   setTimeout(()=>tag.remove(),5500)
  }
  if(driver&&id.startsWith('t:')){
   ping();document.title='● '+document.title.replace(/^● /,'')
   const tag=el(sheet.open?sheet:document.body,'button','● '+caption()+' · '+id.slice(2,10),()=>{
    tag.remove();window.dispatchEvent(new CustomEvent('trip-chat60',{detail:{id:id.slice(2),label:id.slice(2,10)}}))
   },'toast57 tripToast62')
   setTimeout(()=>tag.remove(),5500)
  }else{notify57();preview62(value)}
 }
 // Short-lived, local test conversations. No private messages are written here.
 const history62=demo&&'indexedDB'in window?new Promise             (resolve=>{
  const q=indexedDB.open('dagmar-demo62',1)
  q.onupgradeneeded=()=>q.result.createObjectStore('notes',{keyPath:'id'}).createIndex('time','time')
  q.onsuccess=()=>resolve(q.result)
  q.onerror=()=>resolve(null)
 }):null
 // Save a receipt synchronously as a tab may close before IndexedDB commits.
 function receipt62(m,mark=false){
  if(!demo||!m.time||m.sender===side)return
  const key='dagmar.demo.read62.'+side
  try{
   const seen=JSON.parse(localStorage.getItem(key)||'{}')
   if(mark){
    seen[m.id]=m.time
    localStorage.setItem(key,JSON.stringify(Object.fromEntries(Object.entries(seen).filter(([,t])=>Number(t)>Date.now()-1800000).slice(-100))))
   }else if(seen[m.id]===m.time)m.read62=true
  }catch{}
 }
 async function save62(m){
  try{
   const db=await history62
   if(db&&m.time)db.transaction('notes','readwrite').objectStore('notes').put(m)
  }catch{}
 }
 async function restore62(){
  const db=await history62
  if(!db||driver&&node('app').hidden)return
  const tx=db.transaction('notes','readwrite'),q=tx.objectStore('notes').index('time').openCursor(null,'prev')
  const rows=[]
  q.onsuccess=()=>{
   const c=q.result
   if(c){
    if(c.value.time<Date.now()-1800000||rows.length>=100)c.delete()
    else rows.push(c.value)
    c.continue();return
   }
   for(const m of rows.reverse())accept({...m,old:true,restore62:true})
   labels();menu60()
   if(driver&&unread)preview62(messages60.get('')?.at(-1)?.message)
  }
 }
 function read62(){
  if(!demo||!sheet.open||!live||document.hidden)return
  for(const m of messages60.get(room)||[]){
   if(m.sender!==side&&!m.read62){m.read62=true;receipt62(m,true);void save62(m)}
  }
  alerts60.delete(room)
  unread=alerts60.get(driver?'':room)||0;labels();menu60()
 }
 document.addEventListener('visibilitychange',read62)
 if(demo)setInterval(()=>{
  const cut=Date.now()-1800000
  for(const [id,rows] of messages60){
   const keep=rows.filter(m=>m.time>cut)
   if(rows.length===keep.length)continue
   messages60.set(id,keep)
   alerts60.set(id,keep.filter(m=>m.sender!==side&&!m.read62).length)
   if(id===room&&sheet.open&&live)showDemo60()
  }
  unread=alerts60.get(driver?'':room)||0;labels();badges60()
  history62?.then(db=>{if(db)db.transaction('notes','readwrite').objectStore('notes').index('time').openCursor(IDBKeyRange.upperBound(cut)).onsuccess=e=>{
   const c=(e.target              ).result;if(c){c.delete();c.continue()}
  }})
 },60000)
 if(driver){
  new MutationObserver(()=>{
   if(node('app').hidden){
    generation++;sheet.close();counts60.clear();messages60.clear();alerts60.clear();translations62.clear()
    cursor=unread=0;room=previous=queued58=roomList58='';rooms.replaceChildren();labels();toast.hidden=true
   }else if(demo)void restore62()
   else void sync()
  }).observe(node('app'),{attributes:true,attributeFilter:['hidden']})
  window.addEventListener('chat-list60',()=>{
   badges60();controls62()
   if(channel)for(const id of new Set(Array.from(document.querySelectorAll             ('[data-chat]'),b=>b.dataset.chat))){
    channel.postMessage({room:'t:'+id,state62:(globalThis       ).tripStatus62?.(id)})
   }
  })
 }else if(demo)void restore62()

 const general60=text('General|General|Général|Geral|Allgemein')
 names60.set('',general60)
 function menu60(){
  if(!driver||!demo)return
  badges60();rooms.replaceChildren()
  for(const [id,label] of names60){
   if(id!==room)continue
   const count=alerts60.get(id)||0
   rooms.add(new Option(label+(id?' · '+id.slice(2,10):'')+(count?' ('+count+')':''),id))
  }
  rooms.value=room;rooms.hidden=true
 }
 function showDemo60(){
  log.replaceChildren()
  for(const m of messages60.get(room)||[])message62(m)
 }
 function accept(m){
  if(driver&&node('app').hidden||!m||typeof m.room!=='string'||(m.room&&!/^t:[a-z0-9-]{1,64}$/i.test(m.room)))return
  const same=m.room===room
  if(!driver&&!same)return
  if(m.sender===(driver?'client':'driver')&&typeof m.typing==='boolean'){if(live&&same)typing(m.typing);return}
  if(!['driver','client'].includes(m.sender)||typeof m.message!=='string'||m.message.length>600)return
  const list=messages60.get(m.room)||[]
  if(list.some(x=>x.id===m.id))return
  list.push(m);if(list.length>60)list.shift()
  messages60.set(m.room,list)
  if(!names60.has(m.room))names60.set(m.room,text('Viaje|Ride|Trajet|Viagem|Fahrt'))
  if(m.restore62)receipt62(m)
  if(m.restore62&&m.sender!==side&&!m.read62){
   if(sheet.open&&live&&same&&!document.hidden){m.read62=true;receipt62(m,true);void save62(m)}
   else{alerts60.set(m.room,1+(alerts60.get(m.room)||0));unread=alerts60.get(driver?'':room)||0}
  }
  if(m.sender!==side&&!m.old){
   if(live&&same)typing(false)
   if(!sheet.open||!live||!same||document.hidden){
    alerts60.set(m.room,1+(alerts60.get(m.room)||0))
    unread=alerts60.get(driver?'':room)||0
    labels();menu60();alert62(m.room,m.message)
   }else{m.read62=true;receipt62(m,true);void save62(m);ping()}
  }
  if(sheet.open&&live&&same)message62(m)
 }
 if(channel){
  channel.onmessage=e=>{
   const m=e.data
   if(!driver&&m?.state62&&m.room===room){states62.set(room,m.state62);controls62();return}
   if(driver&&m?.request60&&m.room&&!node('app').hidden){
    channel.postMessage({state62:(globalThis       ).tripStatus62?.(m.room.slice(2)),room:m.room})
    for(const row of messages60.get(m.room)||[])channel.postMessage({...row,old:true})
   }else if(!m?.old||!driver)accept(m)
  }
  if(!driver&&room)channel.postMessage({request60:true,room})
 }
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
  if(demo)channel?.postMessage({sender:side,typing:on,room})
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
 function answer58(q       ,reply       ,done         ){
  if(answerTimer||live)return
  bubble(q,true);typing(true,true);submit.disabled=true
  chips.querySelectorAll('button').forEach(b=>b.disabled=true)
  answerTimer=window.setTimeout(()=>{
   answerTimer=0;typing(false)
   if(!sheet.open||live)return
   bubble(reply);done();submit.disabled=false;chips.querySelectorAll('button').forEach(b=>b.disabled=false)
  },Math.min(1150,480+reply.length*3))
 }
 let queued58='',roomList58=''
 const mic=el(form,'button','',record62,'mic62')
 mic.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3"/></svg>'
 const tools62=el(sheet,'div',null,null,'voice62'),clock62=el(tools62,'span'),review62=document.createElement('audio')
 review62.controls=true;tools62.append(review62)
 const discard62=el(tools62,'button','×',()=>cancel62(true))
 form.before(tools62);tools62.hidden=mic.hidden=true
 let clip62,rec62              ,stream62            ,speech62,timer62=0,nonce62=0,draft62='',recording62=false,sending62=false,consent62=false
 const states62=new Map               ()
 function controls62(){
  const enabled=sheet.open&&live&&ready()&&!input.disabled
  const confirmed=driver?(globalThis       ).tripStatus62?.(room.slice(2))==='confirmed':!ride?(globalThis       ).bookingStatus62?.()==='confirmed':states62.get(room)==='confirmed'
  replies61.hidden=!enabled||!confirmed||recording62||!!clip62||driver&&!room.startsWith('t:')
  mic.hidden=!enabled||!!clip62||!navigator.mediaDevices?.getUserMedia||!globalThis.MediaRecorder
  mic.disabled=sending62
  form.classList.toggle('sound62',!mic.hidden)
  mic.setAttribute('aria-pressed',String(recording62))
  mic.title=recording62?text('Detener|Stop|Arrêter|Parar|Stopp'):text('Nota de voz|Voice note|Message vocal|Áudio|Sprachnachricht')
  mic.setAttribute('aria-label',mic.title)
  discard62.setAttribute('aria-label',text('Descartar audio|Discard audio|Supprimer|Descartar|Verwerfen'))
  discard62.disabled=sending62
  input.readOnly=recording62||sending62
  submit.disabled=input.disabled||recording62||sending62||!!queued58
 }
 function release62(){
  clearInterval(timer62)
  try{speech62?.abort()}catch{}
  speech62=null
  stream62?.getTracks().forEach(t=>t.stop());stream62=null
 }
 function cancel62(restore=false){
  nonce62++;release62()
  if(rec62?.state==='recording')rec62.stop()
  rec62=null;clip62=null;recording62=sending62=false
  tools62.hidden=true;review62.pause();review62.removeAttribute('src');review62.load()
  if(restore)input.value=draft62
  controls62()
 }
 async function record62(){
  if(recording62){if(rec62?.state==='recording')rec62.stop();else cancel62(true);return}
  if(!live||!ready()||sending62)return
  if(!consent62&&!confirm(text('La transcripción puede procesar tu voz en el servicio del navegador o en el servidor privado al enviar. ¿Grabar hasta 20 segundos?|Speech may be processed by your browser service or the private server on send. Record up to 20 seconds?|Le service vocal du navigateur ou le serveur privé peut traiter la voix. Enregistrer 20 s maximum ?|O navegador ou servidor privado pode processar sua voz. Gravar até 20 s?|Browserdienst oder privater Server kann Sprache verarbeiten. Bis zu 20 s aufnehmen?')))return
  consent62=true
  const n=++nonce62
  recording62=true;draft62=input.value;controls62()
  clock62.textContent='…';tools62.hidden=false;review62.hidden=true
  function fail(){
   if(n!==nonce62)return
   cancel62(true);status.textContent=text('Revisa el micrófono o graba una nota más corta.|Check microphone access or record a shorter note.|Vérifiez le micro ou faites un enregistrement plus court.|Verifique o microfone ou grave menos tempo.|Mikrofon prüfen oder kürzer aufnehmen.')
  }
  try{
   const stream=await navigator.mediaDevices.getUserMedia({audio:true})
   if(n!==nonce62){stream.getTracks().forEach(t=>t.stop());return}
   stream62=stream
   const mimeType=['audio/mp4','audio/webm;codecs=opus','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported(t))
   const recorder=rec62=new MediaRecorder(stream,{mimeType,audioBitsPerSecond:32000})
   const chunks       =[]
   recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   recorder.onerror=fail
   recorder.onstop=()=>{
    if(n!==nonce62)return
    release62()
    const type=(chunks[0]?.type||recorder.mimeType).split(';')[0]
    const blob=new Blob(chunks,{type})
    if(!blob.size||blob.size>405000||!['audio/webm','audio/ogg','audio/mp4'].includes(type)){fail();return}
    const reader=new FileReader()
    reader.onerror=fail
    reader.onload=()=>{
     if(n!==nonce62)return
     clip62={type,data:String(reader.result).split(',')[1]}
     review62.src=String(reader.result);review62.hidden=false;clock62.textContent=''
     recording62=false;controls62()
    }
    reader.readAsDataURL(blob)
   }
   recorder.start()
   const start=Date.now()
   clock62.textContent='● 0:00 / 0:20'
   timer62=window.setInterval(()=>{
    const t=Math.floor((Date.now()-start)/1000)
    clock62.textContent='● 0:'+String(t).padStart(2,'0')+' / 0:20'
    if(t>=20&&recorder.state==='recording')recorder.stop()
   },250)
   try{
    const Speech=(window       ).SpeechRecognition||(window       ).webkitSpeechRecognition
    const sr=speech62=new Speech()
    sr.lang=sel.value;sr.interimResults=sr.continuous=true
    sr.onresult=e=>{
     if(n===nonce62&&recording62)input.value=[draft62,...Array.from(e.results,(r    )=>r[0].transcript)].join(' ').trim().slice(0,600)
    }
    sr.start()
   }catch{}
  }catch{fail()}
 }
 window.addEventListener('pagehide',()=>cancel62(true))
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&recording62)cancel62(true)})
 window.addEventListener('booking62',controls62)
 async function call62(body,auth=token()){
  const r=await fetch(api+(driver?'/manage':ride?'/rider/chat':'/chat'),{method:'POST',cache:'no-store',credentials:driver?'same-origin':'omit',redirect:'error',headers:{'Content-Type':'application/json',...(ride?{Authorization:auth}:{})},body:JSON.stringify({action:'chat',room,lang:sel.value,access:!ride&&!driver?auth:undefined,...body}),signal:AbortSignal.timeout(30000)})
  if(!r.ok)throw Error()
  return r.json()
 }
 const engines62=new Map(),translations62=new Map()
 async function translate62(m){
  const target=sel.value,source=m.lang
  const exact=[...library62(m.sender==='driver'),'Hola|Hello|Bonjour|Olá|Hallo','¿Cuánto falta?|How much longer?|Encore combien de temps ?|Quanto tempo falta?|Wie lange noch?'].find(line=>line.split('|').some(v=>norm60(v)===norm60(m.message)))
  if(exact)return text(exact)
  const templates=[
   'Estoy en la terminal #|I am at terminal #|Je suis au terminal #|Estou no terminal #|Ich bin am Terminal #',
   'Puerta #|Door #|Porte #|Porta #|Tür #',
   'Estoy en la puerta #|I am at door #|Je suis à la porte #|Estou na porta #|Ich bin an Tür #',
   'Llego en # minutos|I will arrive in # minutes|J’arrive dans # minutes|Chego em # minutos|Ich komme in # Minuten an'
  ]
  for(const line of templates){
   const template=norm60(line.split('|')[langs.indexOf(source)].replace('#','value62'))
   const match=norm60(m.message).match(new RegExp('^'+template.replace('value62','([a-z0-9]{1,5})')+'$'))
   if(match)return text(line).replace('#',match[1].toUpperCase())
  }
  const pair={sourceLanguage:source,targetLanguage:target},key=source+target
  try{
   const Translator=(globalThis       ).Translator
   if(Translator&&await Translator.availability(pair)==='available'){
    if(!engines62.has(key))engines62.set(key,Translator.create(pair))
    return await (await engines62.get(key)).translate(m.message)
   }
  }catch{}
  if(!demo&&m.seq&&ready()&&m.context62===room&&m.generation62===generation){
   const key=m.seq+':'+target
   if(!translations62.has(key))translations62.set(key,call62({translateSeq:m.seq}).then(j=>j.content).catch(()=>null))
   const out=await translations62.get(key)
   if(!out)translations62.delete(key)
   return out
  }
 }
 function message62(m){
  const p=el(log,'p',null,null,m.sender===side?'own57':'')
  const tx=el(p,'span',m.message)
  const context62=room
  if(m.mime||m.voice){
   const player=(v)=>{
    if(!v||!['audio/mp4','audio/webm','audio/ogg'].includes(v.type)||typeof v.data!=='string'||v.data.length>540000||!/^[A-Za-z0-9+/]+=*$/.test(v.data))throw Error()
    const a=document.createElement('audio');a.controls=true;a.preload='none';a.src='data:'+v.type+';base64,'+v.data;p.append(a);return a
   }
   if(demo){try{player(m.voice)}catch{}}
   else{
    const play=el(p,'button','▶ '+text('Escuchar|Listen|Écouter|Ouvir|Anhören'),async()=>{
     if(!p.isConnected||context62!==room)return
     play.disabled=true
     try{
      const j=await call62({audioSeq:m.seq})
      if(!p.isConnected||context62!==room)return
      const a=player(j.voice);play.remove();void a.play().catch(()=>{})
     }catch{play.disabled=false;play.textContent='↻ Audio'}
    },'play62')
   }
  }
  if(langs.includes(m.lang)&&m.lang!==sel.value&&m.message!=='🎙'){
   const note=el(p,'small','…')
   translate62({...m,context62,generation62:generation}).then(result=>{
    if(!p.isConnected)return
    if(!result){note.textContent=text('Original · Traducción no disponible|Original · Translation unavailable|Original · Traduction indisponible|Original · Tradução indisponível|Original · Übersetzung nicht verfügbar');return}
    tx.textContent=result;note.remove()
    const details=el(p,'details');el(details,'summary','Original · '+m.lang.toUpperCase());el(details,'span',m.message)
    if(p===log.lastElementChild)log.scrollTop=log.scrollHeight
   }).catch(()=>note.textContent='Original')
  }
  log.scrollTop=log.scrollHeight
 }

 async function sync(message        ,presence58         ){
  if(!ready()||demo||loading)return
  const old=generation,auth=token()
  loading=true
  try{
   const j=await call62({cursor,typing:message?false:presence58??(lastTyped&&Date.now()-lastTyped<3200?true:undefined),read:sheet.open&&live&&!document.hidden,message,voice:message?clip62:undefined},auth)
   if(old!==generation||auth!==token()||!ready())return
   if(j.error)throw Error()
   if(driver&&room&&room!==j.room){
    room='';cursor=0;previous=queued58='';log.replaceChildren();input.value='';input.disabled=submit.disabled=true
    if(sheet.open){sheet.close();notify57();toast.textContent=text('Viaje no disponible|Ride unavailable|Trajet indisponible|Viagem indisponível|Fahrt nicht verfügbar')}
    return
   }
   if(message&&live){input.value='';cancel62()}
   if(!driver)states62.set(room,j.confirmed?'confirmed':'other')
   if(driver){
    if(queued58&&room!==j.room){queued58='';input.value=''}
    for(const item of j.rooms){
     if(item.room.startsWith('t:')&&item.unread>(counts60.get(item.room)||0)&&!(sheet.open&&live&&room===item.room&&!document.hidden))alert62(item.room,null)
    }
    counts60=new Map(j.rooms.map(r=>[r.room,r.unread]));badges60()
    const visible=j.rooms.filter(r=>r.room.startsWith('r:'))
    const signature=JSON.stringify(visible.map(r=>[r.room,r.label,r.unread]))
    if(signature!==roomList58){
     roomList58=signature;rooms.replaceChildren()
     for(const r of visible)rooms.add(new Option(r.label+' · '+r.room.slice(2,10)+(r.unread?' ('+r.unread+')':''),r.room))
    }
    rooms.hidden=j.room.startsWith('t:')||!visible.length||!live
    room=j.room;rooms.value=room
   }
   const count=driver?j.rooms.filter(r=>r.room.startsWith('r:')).reduce((sum,r)=>sum+r.unread,0):j.messages.filter(m=>!m.seen&&m.sender!==side).length
   const fresh=count>unread
   if(!count&&!Array.from(counts60.values()).some(Boolean))document.title=document.title.replace(/^● /,'')
   if(count!==unread){unread=count;labels()}
   if(fresh)alert62('',j.rooms?.find(r=>r.room.startsWith('r:')&&r.unread)?.preview)
   if(sheet.open&&live){
    typing(!!j.typing)
    status.textContent=driver&&!room?text('Aún no hay conversaciones.|No conversations yet.'):text('Chat privado · No envíes claves ni datos bancarios.|Private chat · Never send passwords or bank details.')
    input.disabled=driver&&!room;controls62()
    const stamp=sel.value+room+':'+j.messages.at(-1)?.seq
    if(stamp!==previous){
     log.replaceChildren();for(const m of j.messages)message62(m)
     previous=stamp;cursor=j.messages.at(-1)?.seq||0
    }
   }
  }catch{if(old===generation&&sheet.open&&live)status.textContent=text('No se pudo actualizar. Comprueba tu sesión y vuelve a intentar.|Could not refresh. Check your session and try again.')}
  finally{
   loading=false
   const pending=queued58;queued58=''
   if(old!==generation&&sheet.open&&live)void sync()
   else if(pending&&auth===token()&&old===generation&&ready()&&(!driver||room))void sync(pending)
   else if(sheet.open&&live){sending62=false;controls62()}
  }
 }
 if(driver)window.addEventListener('trip-chat60',(event            )=>{
  if(!ready()||!event.detail?.id)return
  stop58();generation++;cursor=0;previous=queued58='';room='t:'+event.detail.id
  names60.set(room,event.detail.label)
  open57(true)
 })
 rooms.onchange=()=>{stop58();cancel62();toggle61(false);room=rooms.value;if(demo){open57(true);return}queued58='';input.disabled=submit.disabled=true;cursor=0;previous='';generation++;log.replaceChildren();input.value='';void sync()}
 function open57(chat        ){
  stop58();cancel62();answerTimer=0
  if(!sheet.open)sheet.showModal()
  trigger.setAttribute('aria-expanded','true')
  sheet.classList.toggle('human58',chat)
  if(chat)fill61()
  input.placeholder=chat?text('Escribe un mensaje|Type a message|Votre message|Escreva uma mensagem|Nachricht schreiben'):text('Escribe tu pregunta|Ask a question|Votre question|Faça uma pergunta|Frage eingeben')
  input.setAttribute('aria-label',input.placeholder)
  document.title=document.title.replace(/^● /,'');toast.hidden=true;live=chat;previous='';log.replaceChildren();chips.replaceChildren();input.value='';rooms.hidden=true
  title.textContent=driver?'Chat · '+(room.startsWith('t:')?(names60.get(room)||room.slice(2,10)):general60):'Dagmar Rides'
  human.setAttribute('aria-pressed',String(live));faq.setAttribute('aria-pressed',String(!live))
  input.disabled=submit.disabled=false;controls62()
  if(!live){
   status.textContent=text('Guía de viaje · 36 preguntas frecuentes|Ride guide · 36 FAQs|Guide · 36 questions|Guia · 36 perguntas|Reisehilfe · 36 Fragen')
   bubble(text('¿Cómo puedo ayudarte? Escribe tu pregunta o elige una opción. Puedo explicar las condiciones, pero no ver tu reserva ni cambiarla.|What can I help with? Ask a question or choose an option. I can explain policies but cannot view or change your booking.|Posez une question ou choisissez une option. Je peux expliquer les règles, mais pas consulter ni modifier votre réservation.|Digite uma pergunta ou escolha uma opção. Posso explicar as regras, mas não consultar nem alterar a reserva.|Frage eingeben oder Option wählen. Ich erkläre Regeln, kann aber keine Buchung einsehen oder ändern.'))
   start60()
   return
  }
  if(demo){
   read62();menu60();if(!driver&&room)channel?.postMessage({request60:true,room})
   status.textContent=channel?text('Demo · Historial local de 30 min en este navegador. No uses datos reales.|Demo · 30 min local history in this browser. Use test data only.|Démo · Historique local de 30 min. Données fictives uniquement.|Demo · Histórico local de 30 min. Use dados fictícios.|Demo · 30 Min. lokaler Verlauf. Nur Testdaten.'):text('Demo local · Sin conexión con otras pestañas.|Local demo · No other tabs connected.')
   showDemo60()
   el(chips,'a',driver&&room?text('Abrir como cliente|Open rider view|Vue client|Ver como cliente|Als Fahrgast')+' ↗':driver?'Dagmar Rides ↗':'Dagmar Driver ↗').href=driver?'home.html'+(room?'?chat60='+encodeURIComponent(room.slice(2)):''):'driver.html'
   const a=chips.querySelector('a');a.target='_blank';a.rel='noopener'
  }else if(!ready()){
   status.textContent=ride?text('Entra en tu cuenta para escribir.|Sign in to send messages.'):text('Abre el enlace privado de tu viaje para escribir.|Open your private trip link to chat.')
   if(ride)el(chips,'button',text('Iniciar sesión|Sign in'),()=>{sheet.close();globalThis.riderUI52?.open()})
   input.disabled=submit.disabled=true
  }else{status.textContent='…';input.disabled=submit.disabled=true;controls62();void sync()}
 }
 form.onsubmit=e=>{
  e.preventDefault();if(recording62||sending62||submit.disabled)return
  const message=input.value.trim()||(clip62?'🎙':'')
  if(!message||message.length>600)return
  if(!live){if(!answerTimer){ask60(message);input.value=''}return}
  toggle61(false);clearTimeout(sendTimer);lastTyped=lastSent=0
  if(demo){
   const m={message,sender:side,room,id:crypto.randomUUID(),lang:sel.value,voice:clip62,time:Date.now()}
   accept(m);void save62(m).then(()=>channel?.postMessage(m));input.value='';cancel62()
  }
  else if(!submit.disabled){
   sending62=true;controls62()
   if(loading)queued58=message
   else void sync(message)
  }
 }
 sheet.onclose=()=>{generation++;queued58='';stop58();cancel62();trigger.setAttribute('aria-expanded','false');log.replaceChildren();input.value='';previous='';replies61.hidden=true}
 window.addEventListener('rider54',()=>{generation++;room=previous='';unread=cursor=0;sheet.close();labels()})
 sel.addEventListener('change',()=>{labels();if(sheet.open&&live){fill61();controls62();if(demo)showDemo60();else void sync()}});labels()
 if(demo&&!driver&&room&&params60.has('chat60'))open57(true)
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
 // Generated from src/releases.json by setup/releases.mjs, also for offline use.
 const releases66                                                             =/* releases:start */[{"version":"6.2.1","fix":"En Dagmar Driver, las animaciones de las cabeceras se desplazan a la derecha y se atenúan detrás de los títulos para facilitar la lectura.|In Dagmar Driver, header animations sit on the right and fade behind titles for easier reading.|Dans Dagmar Driver, les animations se placent à droite et s’estompent derrière les titres pour faciliter la lecture.|No Dagmar Driver, as animações ficam à direita e suavizam atrás dos títulos para facilitar a leitura.|In Dagmar Driver stehen Animationen rechts und verblassen hinter den Überschriften, damit diese besser lesbar sind."},{"version":"6.3","new":"Desde el botón de instalación puedes elegir Dagmar Rides o Dagmar Driver y consultar los pasos para tu dispositivo.|Use the install button to choose Dagmar Rides or Dagmar Driver and see instructions for your device.|Le bouton d’installation permet de choisir Dagmar Rides ou Dagmar Driver et d’afficher les étapes adaptées à votre appareil.|Use o botão de instalação para escolher Dagmar Rides ou Dagmar Driver e ver as instruções para o seu dispositivo.|Über die Installation wählst du Dagmar Rides oder Dagmar Driver und siehst die Anleitung für dein Gerät.","improved":"El mapa del viaje distingue al pasajero y al conductor con marcadores y colores propios.|The trip map uses distinct markers and colors for rider and driver.|La carte distingue le passager du chauffeur par des repères et des couleurs.|O mapa diferencia passageiro e motorista com marcadores e cores próprias.|Die Karte zeigt Fahrgast und Fahrer mit unterschiedlichen Farben und Symbolen."},{"version":"6.4","new":"En Mi cuenta puedes subir una foto o elegir entre 12 avatares animados. Tu imagen aparece en Club, reservas y la lista de clientes del conductor.|Upload a photo or pick one of 12 animated avatars in My account. Your picture appears in Club, bookings and the driver’s customer list.|Dans Mon compte, ajoutez une photo ou choisissez parmi 12 avatars animés. L’image apparaît dans le Club, les réservations et la liste des clients du chauffeur.|Em Minha conta, envie uma foto ou escolha entre 12 avatares animados. A imagem aparece no Clube, nas reservas e na lista de clientes do motorista.|Unter Mein Konto kannst du ein Foto hochladen oder aus 12 animierten Avataren wählen. Dein Bild erscheint im Club, in Buchungen und in der Kundenliste des Fahrers.","improved":"Los efectos del clima se adaptan a la foto de inicio. El mapa recuerda si prefieres el estilo Dagmar o el original.|Weather effects fit the home photo. The map remembers your choice of Dagmar or Original style.|Les effets météo s’adaptent à la photo d’accueil. La carte mémorise votre choix entre Dagmar et Original.|Os efeitos do clima se ajustam à foto inicial. O mapa lembra sua escolha entre Dagmar e Original.|Wettereffekte passen sich dem Startbild an. Die Karte merkt sich den gewählten Stil Dagmar oder Original.","fix":"Alineamos los botones de búsqueda, filtros y herramientas del conductor para que los iconos mantengan sus proporciones.|Driver search, filter and tool buttons now line up and keep their proportions.|Les boutons de recherche, filtres et outils du chauffeur sont alignés et gardent leurs proportions.|Os botões de busca, filtros e ferramentas do motorista estão alinhados e mantêm as proporções.|Die Schaltflächen für Suche, Filter und Werkzeuge in der Fahreransicht sind ausgerichtet und behalten ihre Proportionen."},{"version":"6.5","new":"Toca el número de versión para consultar los cambios de Dagmar Rides y Dagmar Driver. Abre una versión anterior para ver sus novedades.|Tap the version number to see what changed in Dagmar Rides and Dagmar Driver. Expand an earlier version to read its notes.|Touchez le numéro de version pour voir les changements de Dagmar Rides et Dagmar Driver. Dépliez une version précédente pour lire ses notes.|Toque na versão para ver as mudanças no Dagmar Rides e no Dagmar Driver. Abra uma versão anterior para consultar as novidades.|Tippe auf die Versionsnummer, um Änderungen in Dagmar Rides und Dagmar Driver zu sehen. Klappe eine frühere Version auf, um deren Hinweise zu lesen.","improved":"En Viaje, elige Dagmar u Original bajo el mapa sin perder la ruta. El seguimiento y el mapa del conductor recuerdan tu elección en este navegador.|Choose Dagmar or Original below the trip map without losing the route. Tracking and driver maps remember your choice in this browser.|Sous la carte du trajet, choisissez Dagmar ou Original sans perdre votre itinéraire. Le suivi et la carte du chauffeur mémorisent ce choix dans ce navigateur.|Escolha Dagmar ou Original abaixo do mapa sem perder a rota. Os mapas de acompanhamento e do motorista lembram a escolha neste navegador.|Wähle unter der Karte Dagmar oder Original, ohne die Route zu verlieren. Live-Ansicht und Fahrerkarte merken sich die Wahl in diesem Browser.","fix":"Contacto e Instalación ahora muestran el mismo número de versión.|Contact and Installation now show the same version number.|Contact et Installation affichent désormais le même numéro de version.|Contato e Instalação agora mostram o mesmo número de versão.|Kontakt und Installation zeigen jetzt dieselbe Versionsnummer an."}]/* releases:end */
 const current66=releases66[releases66.length-1].version
 const local66=(s       )=>s.split('|')[index()]
 const heading66=()=>local66('Novedades|What’s new|Nouveautés|Novidades|Neuigkeiten')
 const notes66=el(document.body,'dialog',null,null,'sheet48 notes66')
 notes66.setAttribute('aria-labelledby','title66')
 const seen66='dagmar.notes.'+(role==='driver'?'driver':'ride')
 function unread66(){
  try{return localStorage.getItem(seen66)!==current66}catch{return false}
 }
 function label66(button            ){
  button.replaceChildren()
  el(button,'b','v'+current66)
  el(button,'span',heading66())
  el(button,'span','›').setAttribute('aria-hidden','true')
  button.classList.toggle('unread66',unread66())
 }
 function link66(parent            ){
  const b=el(parent,'button',null,show66,'release66')
  b.setAttribute('aria-haspopup','dialog')
  label66(b)
 }
 function show66(){
  const t=local66
  notes66.replaceChildren()
  const bar=el(notes66,'div',null,null,'head48')
  el(bar,'strong',heading66()).id='title66'
  el(bar,'button','×',()=>notes66.close()).ariaLabel=tr('close')
  el(notes66,'small','Dagmar Rides  ·  Dagmar Driver')
  const tags={new:t('Nuevo|New|Nouveau|Novo|Neu'),improved:t('Mejoras|Improvements|Améliorations|Melhorias|Verbesserungen'),fix:t('Correcciones|Fixes|Correctifs|Correções|Fehlerbehebungen')}
  for(const release of [...releases66].reverse()){
   const active=release.version===current66
   const row=document.createElement('details')
   notes66.append(row);row.open=active
   const summary=el(row,'summary','v'+release.version)
   if(active)el(summary,'small',t('Actual|Current|Actuelle|Atual|Aktuell'))
   for(const key of ['new','improved','fix']         ){
    const line=release[key]
    if(line){
     el(row,'b',tags[key],null,key+'66')
     el(row,'p',t(line))
    }
   }
  }
  notes66.showModal();notes66.scrollTop=0
  try{localStorage.setItem(seen66,current66)}catch{}
  document.querySelectorAll('.release66').forEach(b=>b.classList.remove('unread66'))
 }
 const privacy66=document.querySelector             ('#contact [data-c45="app"]')?.closest('details')
 if(privacy66){
  link66(privacy66)
  const footer=privacy66.nextElementSibling
  if(footer instanceof HTMLElement&&footer.tagName==='SMALL'){
   footer.textContent='Dagmar Rides · Houston, Texas'
   link66(footer)
  }
 }
 let installed64=false
 const apps64=()=>{
  const t=(s       )=>s.split('|')[index()]
  const local=/[/-]demo[.]html$/.test(location.pathname)?'./docs/':'./'
  const home=role==='ride'?local:api?'__RIDES_HOME__':local
  const driver=role==='driver',passenger=role==='ride'
  const ready=installed64||navigator.standalone||matchMedia('(display-mode: standalone)').matches
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1)
  const android=/Android/.test(navigator.userAgent)
  const mac=/Mac/.test(navigator.platform)&&!navigator.userAgent.includes('Chrome')
  const platform=ios?'iPhone · iPad':android?'Android':mac?'Mac · Safari':/Win/.test(navigator.platform)?'Windows':'Chrome · Edge'
  const title=t('Aplicaciones|Apps|Applications|Aplicativos|Apps')
  if(!modal.open)open(title)
  const panel=modal.querySelector             ('.apps64')||el(modal,'div',null,null,'apps64')
  panel.replaceChildren()
  const selected=t('En esta página|On this page|Sur cette page|Nesta página|Auf dieser Seite')
  const guide=t('Cómo instalar|How to install|Installation|Como instalar|Installation')
  el(panel,'small',platform+(!api?'  ·  DEMO':''),null,'platform64')
  for(const isDriver of (driver?[true,false]:[false,true])){
   const here=isDriver?driver:passenger
   const item=el(panel,here?'div':'a',null,null,here?'app64 current64':'app64')
   const folder=isDriver?(api?api+'/':local):home
   if(!here){
    item.href=folder+(isDriver?'driver':'home')+'.html?apps=1'
    item.rel='noreferrer'
   }
   if(!api||here||passenger){
    const icon=el(item,'img');icon.alt='';icon.src=folder+(isDriver?'driver-192.png':'192.png')
   }else el(item,'span','D',null,'appMark64')
   const info=el(item,'div')
   el(info,'b',isDriver?'Dagmar Driver':'Dagmar Rides')
   el(info,'small',isDriver?t('Conductor|Driver|Chauffeur|Motorista|Fahrer'):t('Pasajeros|Riders|Passagers|Passageiros|Fahrgäste'))
   el(item,'span',here?'✓':'↗').setAttribute('aria-hidden','true')
   if(here)item.setAttribute('aria-label',selected)
  }
  link66(panel)
  if(!driver&&!passenger){
   el(panel,'p',t('Abre una de las dos aplicaciones para instalarla.|Open either app to install it.|Ouvrez une app pour l’installer.|Abra um aplicativo para instalá-lo.|Öffne eine App zur Installation.'));return
  }
  const app=driver?'Dagmar Driver':'Dagmar Rides'
  if(ready){el(panel,'p',app+' · '+tr('installed'));return}
  if(prompt)el(panel,'button',t('Instalar|Install|Installer|Instalar|Installieren')+' '+app,async()=>{
   const request=prompt
   if(!request)return
   prompt=null
   try{await request.prompt();await request.userChoice}catch{}
   if(modal.open&&modal.querySelector('.apps64'))apps64()
  },'action48')
  el(panel,'b',guide+' · '+app)
  const steps=el(panel,'ol')
  const message=ios?tr('ios')+' → '+t('Activa «Abrir como app web» y pulsa Añadir|Turn on “Open as Web App” and tap Add|Activez « Ouvrir comme app web » et ajoutez|Ative « Abrir como App da Web » e adicione|„Als Web-App öffnen“ aktivieren und hinzufügen'):mac?tr('mac'):android?tr('other'):t('Chrome o Edge → Menú del navegador → Busca «Instalar» o el icono de instalación en la barra de direcciones.|Chrome or Edge → Browser menu → Look for Install or the install icon in the address bar.|Chrome ou Edge → Menu → Cherchez Installer ou l’icône dans la barre d’adresse.|Chrome ou Edge → Menu → Procure Instalar ou o ícone na barra de endereços.|Chrome oder Edge → Menü → Installieren oder das Symbol in der Adressleiste wählen.')
  for(const step of message.split(' → '))el(steps,'li',step)
  if(!api)el(panel,'small',t('Aplicaciones web de prueba. Usa solo datos ficticios.|Demo web apps. Use test data only.|Apps web de démo. Données fictives uniquement.|Aplicativos de teste. Use dados fictícios.|Demo-Web-Apps. Nur Testdaten.'))
 }
 const install=tool('',apps64,'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4')
 install.id='install48'
 const refresh64=()=>{if(modal.open&&modal.querySelector('.apps64'))apps64()}
 globalThis.addEventListener?.('beforeinstallprompt',refresh64)
 globalThis.addEventListener?.('appinstalled',()=>{installed64=true;refresh64()})
 if(typeof matchMedia==='function'&&new URLSearchParams(location.search).get('apps')==='1'&&(role==='ride'||role==='driver')){
  const url=new URL(location.href)
  const notes=url.searchParams.get('notes')==='1'
  url.searchParams.delete('notes')
  url.searchParams.delete('apps')
  if(location.protocol==='https:')history.replaceState(history.state,'',url.href)
  apps64()
  if(notes)show66()
 }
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
 document.querySelectorAll             ('.release66').forEach(label66)
 language.innerHTML=flag(index())+' '+langs[index()].toUpperCase()
 for(const [b,k] of [[language,'language'],[install,'install'],[nav,'menu']]                      )b.setAttribute('aria-label',b.title=tr(k))
 }
 sel.addEventListener('change',()=>{if(role!=='driver')try{localStorage.setItem('dagmar_lang',sel.value)}catch{}refresh()});refresh()
 if(!api&&role!=='ride'&&'serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{})
 }
 return {init,el,langs,layers65,face65,names65,tripFace65,demoFace65,updateFaces65,clearPhotos65:()=>photoCache65.clear()}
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
 // Load only visible portraits. Keep private data out of browser storage.
 const portraits65=new Map                        ()
 const visible65=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   const link=entry.target                     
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
 const locator=el(stage,'span',null,'location64')
 locator.hidden=true
 if(typeof matchMedia==='function')RideSuite.layers65(stage,tr)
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
 const ratio=Math.min(Math.max(90,w-136)/(Math.max(...x)-Math.min(...x)||.0001),Math.max(72,h-130)/(Math.max(...y)-Math.min(...y)||.0001))
 z=Math.min(16,Math.max(1,Math.floor(Math.log2(ratio/256))))
 cx+=20/scale()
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
 for(const option of list)if(option!==geo&&option.path)draw('polyline',{points:line(option.path),fill:'none',stroke:'var(--alt64,#92abc6)','stroke-opacity':.92,'stroke-width':4,'stroke-linejoin':'round'})
 if(geo.path||geo.points.every(Boolean)){
 const points=line(geo.path||geo.points)
 for(const [stroke,width] of [['#072337',9],[geo.path?'#44e4c4':'#ffc76f',5]])draw('polyline',{...(geo.path&&animate?{'data-route':'',pathLength:1}:{}),points,stroke,'stroke-width':width,'stroke-linejoin':'round','stroke-linecap':'round','stroke-dasharray':geo.path?animate?'1':'none':'7 7',fill:'none'})
 }
 animate=false
 const pins=[]
 geo.points.forEach((point,i)=>{
 if(!point)return
 let [x,y]=px(point)
 const marker=i===0?'A':i===geo.points.length-1?'B':String(i)
 const shift=pins.filter(p=>Math.hypot(p[0]-x,p[1]-y)<28).length
 pins.push([x,y]);if(shift){draw('line',{x1:x,y1:y,x2:x+27*shift,y2:y-14,stroke:'white'});x+=27*shift;y-=14}
 draw('circle',{cx:x,cy:y,r:16,fill:'#072337',class:'stop64'})
 draw('circle',{cx:x,cy:y,r:13,fill:i===0?'#56e7cb':i===geo.points.length-1?'#ffcc78':'#f4f9ff',stroke:'#ffffff','stroke-width':1.3})
 draw('text',{x,y:y+4,fill:'#0a1b2a','font-weight':800,'font-size':12,'text-anchor':'middle'},marker)
 })
 locator.hidden=!markers.length
 if(markers.length)locator.textContent=demo?tr('GPS local|Local GPS|GPS local|GPS local|Lokales GPS'):tr('GPS reciente|Recent GPS|GPS récent|GPS recente|Aktuelles GPS')
 for(const p of markers){
  const [x,y]=px([p.x,p.y]),isCar=p.side==='driver',color=isCar?'#4df1cc':'#ffcc78'
  if(x<0||y<0||x>w||y>h)continue
  const name=tr(isCar?'Conductor|Driver|Chauffeur|Motorista|Fahrer':'Pasajero|Rider|Passager|Passageiro|Fahrgast')
  const width=Math.max(93,name.length*7+36)
  const dx=Math.max(width/2+6,Math.min(w-width/2-54,x))
  const offset=isCar?(y<57?40:-40):(y>h-55?-40:40)
  const dy=Math.max(16,Math.min(h-16,y+offset))
  draw('circle',{cx:x,cy:y,r:19,fill:color,opacity:.27,class:'halo64'})
  draw('line',{x1:x,y1:y,x2:dx,y2:dy,stroke:'#072337','stroke-width':4})
  draw('line',{x1:x,y1:y,x2:dx,y2:dy,stroke:color,'stroke-width':2})
  draw('circle',{cx:x,cy:y,r:7,fill:color,stroke:'#072337','stroke-width':3})
  draw('rect',{x:dx-width/2,y:dy-14,width,height:28,rx:14,fill:'#071e32',stroke:color,'stroke-width':1.5,class:'tag64'})
  draw('path',{d:isCar?'M2 14V9L5 3H15L18 9V14H2ZM2 9H18M5 12H6M14 12H15M4 14V16M16 14V16':'M6 6a4 4 0 1 0 8 0a4 4 0 1 0-8 0M3 17a7 6 0 0 1 14 0Z',transform:'translate('+(dx-width/2+8)+' '+(dy-9)+')',stroke:color,fill:'none','stroke-width':1.7,'stroke-linejoin':'round','stroke-linecap':'round'})
  draw('text',{x:dx+11,y:dy+4,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'#f5ffff'},name)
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
  const demoRider65=['alex','ana'].includes(d.demoRider65)?d.demoRider65:undefined
  const body=JSON.stringify({demoRider65,route,routePath,gps,pickup,back,passengers,bags,miles,minutes,inputs,estimate,tip,comm,language,preferences:{...preferences,guest:undefined},name:demoRider65==='ana'?'Ana Díaz · Demo':'Alex Morgan · Demo',email:demoRider65==='ana'?'ana@example.com':'alex@example.com',phone:demoRider65==='ana'?'+17135550121':'+17135550120',tipPolicy:'T44',waitPolicy:'W43'})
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
 if(typeof globalThis.matchMedia==='function')window.dispatchEvent(new Event('booking62'))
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
 Object.assign(globalThis,{pass57:()=>access,bookingStatus62:()=>data?.status})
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
