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
