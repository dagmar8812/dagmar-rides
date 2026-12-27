"use strict";(()=>{var H={account:"Mi cuenta|My account|Mon compte|Minha conta|Mein Konto",sign:"Iniciar sesi\xF3n o crear cuenta|Sign in or create account|Connexion ou inscription|Entrar ou criar conta|Anmelden oder registrieren",email:"Correo electr\xF3nico|Email|E-mail|E-mail|E-Mail",code:"C\xF3digo de 6 d\xEDgitos|6-digit code|Code \xE0 6 chiffres|C\xF3digo de 6 d\xEDgitos|6-stelliger Code",send:"Enviar c\xF3digo|Send code|Envoyer le code|Enviar c\xF3digo|Code senden",confirm:"Verificar c\xF3digo|Verify code|V\xE9rifier le code|Verificar c\xF3digo|Code best\xE4tigen",verified:"Confirma tu correo|Check your email|V\xE9rifiez votre e-mail|Confira seu e-mail|E-Mail best\xE4tigen",info:"Recibir\xE1s un c\xF3digo de un solo uso. Si eres nuevo, se crear\xE1 tu cuenta al verificarlo.|We\u2019ll email a one-time code. New accounts are created when you verify it.|Un code \xE0 usage unique vous sera envoy\xE9. La v\xE9rification cr\xE9e votre compte si n\xE9cessaire.|Enviaremos um c\xF3digo de uso \xFAnico. A verifica\xE7\xE3o cria sua conta se necess\xE1rio.|Ein Einmalcode kommt per E-Mail. Nach Best\xE4tigung wird bei Bedarf ein Konto erstellt.",demo:"Demostraci\xF3n con datos ficticios. No se enviar\xE1n correos.|Demo with sample data. No emails will be sent.|D\xE9mo avec donn\xE9es fictives. Aucun envoi.|Demonstra\xE7\xE3o com dados fict\xEDcios. Sem envio de e-mails.|Demo mit Beispieldaten. Keine E-Mails.",start:"Probar con una cuenta de ejemplo|Try a sample account|Tester un compte fictif|Testar conta de exemplo|Demokonto testen",back:"Cambiar correo|Change email|Changer d\u2019adresse|Trocar e-mail|E-Mail \xE4ndern",name:"Nombre y apellido|Full name|Nom complet|Nome completo|Vor- und Nachname",phone:"Tel\xE9fono|Phone|T\xE9l\xE9phone|Telefone|Telefon",save:"Guardar perfil|Save profile|Enregistrer|Salvar perfil|Profil speichern",edit:"Editar perfil|Edit profile|Modifier le profil|Editar perfil|Profil bearbeiten",create:"Completa tu perfil|Complete your profile|Compl\xE9tez votre profil|Complete seu perfil|Profil vervollst\xE4ndigen",fill:"Usar mis datos para reservar|Book with my details|R\xE9server avec mes coordonn\xE9es|Reservar com meus dados|Mit meinen Daten buchen",rides:"Mis viajes|My rides|Mes trajets|Minhas viagens|Meine Fahrten",empty:"Aqu\xED ver\xE1s las reservas que hagas con esta cuenta.|Bookings made with this account will appear here.|Vos r\xE9servations avec ce compte appara\xEEtront ici.|Suas reservas com esta conta aparecer\xE3o aqui.|Buchungen mit diesem Konto erscheinen hier.",close:"Cerrar|Close|Fermer|Fechar|Schlie\xDFen",end:"Cerrar sesi\xF3n|Sign out|D\xE9connexion|Sair|Abmelden",fail:"No se pudo completar. Revisa los datos o solicita otro c\xF3digo.|Check your details or request a new code.|V\xE9rifiez vos donn\xE9es ou demandez un nouveau code.|Confira os dados ou solicite outro c\xF3digo.|Daten pr\xFCfen oder neuen Code anfordern.",wait:"Demasiados intentos. Espera unos minutos.|Too many attempts. Wait a few minutes.|Trop de tentatives. Patientez.|Muitas tentativas. Aguarde.|Zu viele Versuche. Bitte warten.",offline:"Acceso temporalmente no disponible. Puedes reservar como invitado.|Sign-in unavailable. You may book as a guest.|Connexion indisponible. R\xE9servation en invit\xE9 possible.|Acesso indispon\xEDvel. Reserve como visitante.|Anmeldung nicht verf\xFCgbar. Gastbuchung m\xF6glich.",duration:"El c\xF3digo vence en 10 minutos.|The code expires in 10 minutes.|Code valable 10 minutes.|V\xE1lido por 10 minutos.|Code 10 Minuten g\xFCltig.",pending:"Pendiente|Pending|En attente|Pendente|Ausstehend",awaiting_payment:"Por pagar|Awaiting payment|\xC0 payer|A pagar|Zahlung offen",confirmed:"Confirmado|Confirmed|Confirm\xE9|Confirmado|Best\xE4tigt",cancelled:"Cancelado|Cancelled|Annul\xE9|Cancelado|Storniert"},a=(x,T="",t="")=>{let g=document.createElement(x);return g.textContent=T,g.className=t,g};function z(x){let T=document.getElementById("language"),t=e=>H[e].split("|")[Math.max(0,["es","en","fr","pt","de"].indexOf(T.value))],g=document.getElementById("form"),h=e=>g.elements.namedItem(e),d=!x,N=[{id:"alex",name:"Alex Morgan",email:"alex@example.com",phone:"+17135550120"},{id:"ana",name:"Ana D\xEDaz",email:"ana@example.com",phone:"+17135550121"}],m=a("dialog","","sheet48");m.id="account52";let s=a("form"),v=a("p","","accountError52");v.setAttribute("role","status"),m.append(s,v),document.body.append(m);let o=null,p="",b=0,M="",f="",l=0,B,K=document.querySelectorAll("[data-account52]"),C=()=>K.forEach(e=>{e.textContent=o?.name?t("account")+" \xB7 "+o.name.split(" ")[0]:t("sign")}),k=()=>{if(o){for(let[e,i]of Object.entries({client:o.name,email:o.email,phone:o.phone}))h(e).value=i,h(e).dispatchEvent(new Event("input",{bubbles:!0}));h("email").readOnly=!0}},E=()=>{o=null,p="",b=0,M="",f="",l++,clearTimeout(B),h("email").readOnly=!1;for(let e of["client","phone","email"])h(e).value="",h(e).setCustomValidity("");m.close(),s.replaceChildren(),C()};async function w(e,i={}){let n=await fetch(x+"/rider/"+e,{method:"POST",keepalive:e==="logout",cache:"no-store",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",headers:{"Content-Type":"application/json",...p?{Authorization:"Bearer "+p}:{}},body:JSON.stringify(i),signal:AbortSignal.timeout(13e3)});if(!n.ok)throw n.status===401&&p&&E(),Error(n.status===429?"wait":n.status>=500?"offline":"fail");return n.json()}let y=(e,i,n=!1)=>{let r=a("button",e,n?"primary":"item48");return r.type="button",r.onclick=i,s.append(r),r};function A(e){l++,s.replaceChildren(),v.textContent="",m.setAttribute("aria-label",e);let i=a("div","","head48"),n=a("button","\xD7");n.type="button",n.setAttribute("aria-label",t("close")),n.onclick=()=>m.close(),i.append(a("strong",e),n),s.append(i),d&&s.append(a("small",t("demo"),"demoNote52")),s.onsubmit=r=>r.preventDefault()}let P=(e,i,n,r="")=>{let c=a("label",t(e)),u=a("input");return u.type=i,u.name=e,u.setAttribute("autocomplete",n),u.value=r,u.required=!0,c.append(u),s.append(c),u};function S(e,i){let n=y(t(e),()=>{},!0);n.type="submit",s.onsubmit=async r=>{if(r.preventDefault(),!n.disabled){v.textContent="",n.disabled=!0;try{await i()}catch(c){v.textContent=t(c instanceof Error&&c.message==="wait"?"wait":c instanceof Error&&c.message==="fail"?"fail":"offline")}finally{n.disabled=!1}}}}function O(){if(A(t("sign")),d){for(let i of N)y(t("start")+" \xB7 "+i.name,()=>{f=i.email,V()});return}s.append(a("p",t("info")));let e=P("email","email","email",f);e.maxLength=150,S("send",async()=>{f=e.value.trim();let i=l,n=await w("request",{email:f});i===l&&(M=n.id,V())})}function V(){A(t("verified")),s.append(a("p",f),a("small",d?"Demo \xB7 123456":t("duration")));let e=P("code","text","one-time-code",d?"123456":"");e.pattern="[0-9]{6}",e.inputMode="numeric",e.maxLength=6,S("confirm",async()=>{let i=l;if(d&&e.value!=="123456")throw Error("fail");let n=d?{user:N.find(r=>r.email===f),token:"",expires:Date.now()+36e5}:await w("verify",{id:M,code:e.value});i===l&&({user:o,token:p,expires:b}=n,M="",B=window.setTimeout(E,Math.max(1,b-Date.now())),C(),o.name?(k(),L()):D())}),y(t("back"),O)}function D(){if(!o)return;A(t(o.name?"edit":"create")),s.append(a("p",o.email));let e=P("name","text","name",o.name),i=P("phone","tel","tel",o.phone);e.maxLength=100,i.maxLength=30,S("save",async()=>{let n=l,r=await w("save",{name:e.value,phone:i.value});n===l&&(o=r.user,k(),C(),L())}),j()}function j(){y(t("end"),()=>{d||w("logout").catch(()=>{}),E(),d||location.reload()})}function L(){if(!o)return;A(t("account")),s.append(a("h2",o.name),a("p",o.email+" \xB7 "+o.phone)),y(t("fill"),()=>{k(),m.close(),document.querySelector('nav a[href="bookaride.html"]')?.click()},!0),d||y(t("edit"),D),s.append(a("h3",t("rides")));let e=a("div","","rideList52");s.append(e);let i=l,n=r=>{if(i===l){r.length||e.append(a("small",t("empty")));for(let c of r){let u=a("article");u.append(a("b",JSON.parse(c.route).join(" \u2192 ")),a("small",c.pickup.replace("T"," ")+" CT \xB7 "+(Object.hasOwn(H,c.status)?t(c.status):c.status))),e.append(u)}}};d?n([{id:o.id,route:JSON.stringify(o.id==="alex"?["IAH","Houston"]:["Houston","Galveston"]),pickup:"2027-01-18T09:30",status:"confirmed"}]):w("trips").then(r=>n(r.trips)).catch(()=>{i===l&&(e.textContent=t("offline"))}),j()}function q(){o&&Date.now()>=b&&E(),o?o.name?L():D():O(),m.showModal()}return m.onclose=()=>{l++,s.replaceChildren(),v.textContent=""},T.addEventListener("change",C),K.forEach(e=>e.onclick=q),g.addEventListener("reset",()=>setTimeout(k,0)),window.addEventListener("pageshow",()=>{o&&Date.now()>=b&&E()}),C(),{open:q,label:()=>t("account"),headers:()=>p?{Authorization:"Bearer "+p}:{}}}Object.assign(globalThis,{initRider52:z});})();

;
'use strict'
const $=(id       )=>document.getElementById(id)           , F=$('form').elements                                                                , pages=['home','ride','agenda','pay','contact']
const paths={
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
 ride:'M3 17h18v-6l-3-6H6l-3 6Zm0-6h18M5 17v3m14-3v3M6 14h2m8 0h2',
 agenda:'M3 5h18v16H3zM3 10h18M7 3v4m10-4v4M8 15h1m5 0h1',
 pay:'M2 5h20v14H2zM2 10h20M6 15h4',
 contact:'M19 21a7 7 0 0 0-14 0M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 arrow:'M3 12h17m-7-7 7 7-7 7',chev:'m9 6 6 6-6 6',
 plane:'m3 13 7-4V4a2 2 0 0 1 4 0v5l7 4v3l-7-2v4l2 2v2l-4-1-4 1v-2l2-2v-4l-7 2Z',
 ship:'M5 18l-2-6 9-3 9 3-2 6M6 11V6h12v5M10 6V3h4v3M3 21q3-3 6 0 3-3 6 0 3-3 6 0M12 9v7',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 moon:'M21 14A10 10 0 0 1 10 3a9 9 0 1 0 11 11Z'}
const icon=k=>'<i><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg></i>'
DagmarDevice.theme('theme',$('theme'),light=>{$('theme').innerHTML=icon(light?'moon':'sun')})
const make=(tag       ,parent            ,text               ,click             )=>{const e=document.createElement(tag)           ;if(tag==='button')e.type='button';if(text!=null)e.textContent=String(text);if(click)e.onclick=click;parent.append(e);return e}
const fetchJSON=async(url,opts={})=>{const r=await fetch(url,{signal:AbortSignal.timeout(9500),...opts});if(!r.ok)throw Error(String(r.status));return r.json()}
let dict,labels,calendar,step=0,filter='all',map,layer,chosen=0,points=[],routes=[],version=0,timer,weatherVersion=0,liveToken='',bookToken='',bookWidget,liveWidget
const t=k=>dict[current][k]??labels[k]?.[['es','en','fr','pt','de'].indexOf(current)]??k
const presets                                =[['IAH','George Bush Intercontinental',-95.3414,29.987],['HOU','William P. Hobby',-95.2789,29.654],['Galveston','Port of Galveston',-94.7963,29.3073]]
let guest44=null
const randomClub=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('')
try{$('club44').value=localStorage.getItem('rides44.member')||randomClub()}catch{$('club44').value=randomClub()}
const initialClub47=$('club44').value
function displayGuest(){
 $('me44').setAttribute('aria-pressed',String(!guest44))
 $('other44').setAttribute('aria-pressed',String(!!guest44))
 $('rider44').textContent=guest44?[guest44.name,guest44.phone,guest44.senior?t('senior44'):''].filter(Boolean).join(' · '):''
}
$('me44').onclick=()=>{guest44=null;$('guestForm44').reset();displayGuest()}
$('other44').onclick=()=>{$('guest44').showModal();$('person44').focus()}
$('return44').onclick=()=>$('guest44').close()
$('phone44').oninput=()=>{const v=$('phone44').value;$('phone44').setCustomValidity(/^\+?[0-9 .()-]+$/.test(v)&&v.replace(/\D/g,'').length>=7?'':t('gphone44'))}
$('guestForm44').onsubmit=e=>{
 e.preventDefault()
 if(!$('person44').value.trim())return $('person44').focus()
 guest44={name:$('person44').value.trim(),phone:$('phone44').value.trim(),senior:$('senior44').checked,consent:$('permission44').checked}
 displayGuest();$('guest44').close()
}
$('size44').onchange=()=>{F.bags.value=String($('size44').value==='none'?0:Math.max(1,+F.bags.value||0))}
F.bags.oninput=()=>{$('size44').value=+F.bags.value>0?$('size44').value==='none'?'L':$('size44').value:'none'}
function pref44(){return {air:$('air44').value,music:$('music44').value,chat:$('chat44').value,size:$('size44').value}}
function summary44(){
 const p=pref44()
 return [guest44?.name,guest44?.phone,guest44?.senior?t('senior44'):'',t(p.air+'44'),t('music44')+' · '+t(p.music+'44'),t(p.chat+'44'),p.size==='none'?t('none44'):p.size].filter(Boolean).join(' · ')
}

const links50={home:'home.html',ride:'bookaride.html',agenda:'events.html',pay:'paymentmethods.html',contact:'contactus.html'}
const titles50={home:'Home',ride:'Book a Ride',agenda:'Events & Cruises',pay:'Payment Methods',contact:'Contact Us'}
function translate(){
 if(!config.api)$('reserve').dataset.t='test50'
 DagmarCompact.refresh(current)
 displayGuest()
 const home=$('findHome'),quick=$('useHome')
 home.onfocus=home.oninput=()=>{}
 home.setAttribute('aria-label',t('quick43'));quick.setAttribute('aria-label',t('continue43'))
 const go=(name       ,xy         ,meta                        )=>{home.value='';home.dataset.chosen='';$('places-home').replaceChildren();destination(name,xy,undefined,meta)}
 const accept=DagmarPlaces.attach({field:home,list:$('places-home'),current:'home',labels:t,source:config.search,backend:config.places,events:()=>RideAgenda.rows(calendar.eventos,houston(Date.now()).slice(0,10)),select:go})
 home.placeholder=t('quick43')
 quick.onmousedown=e=>e.preventDefault()
 quick.onclick=()=>{if(!home.checkValidity())return home.reportValidity();if(home.value.trim()&&accept())return;if(home.value.trim())go(home.value.trim(),null);else location.hash='ride'}

 $('payWait').textContent=$('waitCost').textContent=RideWait.text(current,'rule');$('reserveRule').textContent=RideWait.text(current,'first')
 document.querySelectorAll             ('[data-t]').forEach(n=>n.textContent=t(n.dataset.t))
 document.querySelectorAll             ('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon))
 document.querySelector('nav').innerHTML=pages.map(k=>'<a href="'+links50[k]+'">'+icon(k)+t(k)+'</a>').join('')
 $('shortcuts').replaceChildren()
 presets.forEach(([a,b,x,y],i)=>{make('button',$('shortcuts'),null,()=>destination(a+' · '+b,[x,y])).innerHTML=icon(i===2?'ship':'plane')+'<span>'+a+'<small>'+b+'</small></span>'+icon('chev')})
 $('factors').replaceChildren()
 for(const [name,key,values,keys] of [['period',35,['auto','dawn','day','afternoon','night'],[36,37,38,39,40]],['traffic',41,['auto','normal','medium','heavy'],['auto',42,43,44]],['weather',45,['auto','clear','rain','severe'],['auto',47,48,49]],['event',52,['none','sport','music','other'],[53,54,55,56]]]                                                ){
 const s=make('select',make('label',$('factors'),t(key)));s.name=name;values.forEach((v,i)=>s.add(new Option(t(keys[i]),v)))}
 addresses();agenda();simulateCancel();showStep(step);page();weather();
}
function page(){
 const file=location.pathname?.split('/').pop(),legacy=pages.find(x=>location.hash==='#'+x)
 const key=legacy||pages.find(k=>links50[k]===file||links50[k]===file+'.html')||'home'
 document.title=titles50[key]+' · Dagmar Rides | Houston & Galveston'
 if(legacy&&globalThis.history?.replaceState&&location.protocol!=='file:')history.replaceState(null,'',links50[key]+location.search)
 const canonical=document.querySelector                 ('link[rel=canonical]')
 if(canonical&&location.protocol==='https:')canonical.href=new URL(links50[key],location.href).href
 document.querySelector             ('nav').style.setProperty('--tab',String(pages.indexOf(key)))
 pages.forEach(id=>{$(id).hidden=id!==key;const a=document.querySelector('nav a[href="'+links50[id]+'"]');a.classList.toggle('on',key===id);if(key===id)a.setAttribute('aria-current','page');else a.removeAttribute?.('aria-current')})
 if(key==='ride'){initMap();setTimeout(draw,150)}
 window.scrollTo(0,0)
}
function destination(name       ,xy         ,date        ,meta                        ){
 if(step===2&&$('reserve').disabled){location.reload();return}
 if(date!==undefined)F.time.value=date
 points.at(-1).value=name;points.at(-1).xy=xy;points.at(-1).meta=meta;chosen=points.length-1;addresses();changed();showStep(0);location.hash='ride';reveal(points.at(-1))
}
let ops         ={port:portSnapshot},originalShips=[],foundEvents=[],liveSearch=0,onlineTM=false
let localEvents=[],remote=[],feedNote='',limit=6
async function syncEvents(){
 if(!config.api||document.hidden)return
 try{
 const response=await fetchJSON(config.api+'/events')
 channels50(response.channels)
 $('tipFold45').hidden=$('bookingTip').hidden=response.tipping===false||$('reserve').disabled
 ops={...response.ops,port:response.ops?.port||portSnapshot}
 calendar.cruceros.escalas=RideOutlook.mergeShips(originalShips,ops.port)
 onlineTM=!!response.configured
 if(!onlineTM){agenda();refreshBanner();return}
 const feeds=response.feeds
 remote=feeds.flatMap(f=>f.events)
 feedNote=feeds.map(f=>f.city+' · '+(f.fresh?houston(f.fresh).replace('T',' ')+' CT':'—')+(f.stale?' · '+t('stale'):'')).join(' / ')||t('stale')
 }catch{feedNote=t('stale');remote=[];ops={port:portSnapshot};onlineTM=false}
 const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
 const same=(a,b)=>a.fecha===b.fecha&&norm(a.recinto)===norm(b.recinto)&&(norm(a.nombre)===norm(b.nombre)||a.hora_inicio&&a.hora_inicio===b.hora_inicio)
 const merged=new Map()
 for(const a of remote){
 if(a.oculto)continue
 const found=localEvents.find(b=>same(a,b))
 merged.set(a.id,{...a,recargo_sugerido_porcentaje:found?.recargo_sugerido_porcentaje||0})
 }
 calendar.eventos=[...localEvents.filter(b=>!remote.some(a=>same(a,b))),...merged.values()]
 agenda();refreshBanner()
}
function agenda(){
 $('filters').replaceChildren();$('dates').replaceChildren()
 $('feed').textContent=RideAgenda.stamp(houston,t('stale'))+(feedNote?' · Ticketmaster · '+feedNote:'')
 RideAgenda.links($('sources47'))
 $('portsStamp').textContent='Port of Galveston · '+(ops.port?.fresh?houston(ops.port.fresh).replace('T',' ')+' CT':'—')+(ops.port?.stale?' · '+t('local'):'')
 $('faaStamp').textContent=ops.faa&&!ops.faa.stale?'FAA · '+houston(ops.faa.at).replace('T',' ')+' CT · '+['IAH','HOU'].map(k=>k+' '+ops.faa.alerts[k].length).join(' / '):'FAA · —'
 $('discover').hidden=!onlineTM||filter==='ships'
 $('discover').disabled=$('lookup').value.trim().length<3
 $('lookup').placeholder=t('lookupText')
 for(let k of ['all','events','ships'])make('button',$('filters'),t(k),()=>{filter=k;limit=6;agenda()}).classList.toggle('active',k===filter)
 const query=$('lookup').value.toLowerCase().trim(),city=$('city').value,day=$('eventDay').value,today=houston(Date.now()).slice(0,10)
 const norm=DagmarPlaces.simplify
 const matches=a=>foundEvents.some(b=>a.id===b.id||a.fecha===b.fecha&&a.hora_inicio===b.hora_inicio&&norm(a.recinto)===norm(b.recinto))
 const rows=[...foundEvents.filter(a=>!a.oculto),...RideAgenda.rows(calendar.eventos,today).filter(a=>!matches(a)),...calendar.cruceros.escalas].filter(a=>{
 const place=a.ciudad||'Galveston'
 return (filter==='all'||!!a.buques===(filter==='ships'))&&(!city||city===place)&&(day?a.fecha===day:a.fecha>=today)&&(foundEvents.includes(a)||norm(query).split(' ').every(w=>norm([a.nombre,a.buques,a.recinto,place,a.categoria].join(' ')).includes(w)))
 }).sort((a,b)=>(a.fecha+(a.hora_inicio||'')).localeCompare(b.fecha+(b.hora_inicio||'')))
 if(!rows.length)make('p',$('dates'),t('noEvents'))
 for(const a of rows.slice(0,limit)){
 const ship=!!a.buques
 const el=make('article',$('dates'));el.className='event card'
 make('time',el,a.fecha+' '+(a.hora_inicio||'—'));const info=make('div',el)
 make('b',info,a.nombre||a.buques.join(' · '));const url=ship?calendar.cruceros.fuente:a.fuente
 const link=make(url?'a':'span',make('small',info),(a.recinto||calendar.cruceros.puerto)+(url?' ↗':''))
 if(url){link.href=url;link.target='_blank';link.rel='noopener'}
 make('small',info,[a.ciudad||'Galveston',a.origen||t('local'),a.categoria].filter(Boolean).join(' · '))
 if(a.fecha>=today)make('button',el,t('ride')+' →',()=>destination(ship?'Port of Galveston':a.recinto+', '+a.ciudad+', TX',ship?presets[2].slice(2):a.gps||null,a.hora_inicio?a.fecha+'T'+a.hora_inicio:''))
 }
 if(rows.length>limit)make('button',$('dates'),t('more'),()=>{limit+=6;agenda()})
}
for(const k of ['lookup','eventDay','city'])$(k).oninput=()=>{liveSearch++;foundEvents=[];$('liveInfo').textContent='';limit=6;agenda()}
$('discover').onclick=async()=>{
 const q=$('lookup').value.trim(),id=++liveSearch
 if(!onlineTM||q.length<3)return
 $('discover').disabled=true;$('liveInfo').textContent='Ticketmaster…'
 try{
 const j=await fetchJSON(config.api+'/discover',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q,day:$('eventDay').value,city:$('city').value}),signal:AbortSignal.timeout(13000)})
 if(id!==liveSearch)return
 foundEvents=j.items;limit=6
 $('liveInfo').textContent=t('count44')+' · '+j.items.filter(a=>!a.oculto).length+' · '+houston(j.at).replace('T',' ')+' CT'
 }catch{if(id===liveSearch)$('liveInfo').textContent=t('liveFail')}
 if(id===liveSearch)agenda()
}
$('lookup').onkeydown=e=>{if(e.key==='Enter'&&!$('discover').hidden&&!$('discover').disabled)$('discover').click()}
const bookingTip=DagmarTip.widget($('bookingTip'),()=>current)
function update45(){
 const vals=['air44','music44','chat44','size44'].map(k=>$(k))
 $('preference45').textContent=vals.filter(s=>s.selectedIndex>0).map(s=>s.selectedOptions[0].textContent).join(' · ')
 $('savedNotes45').textContent=F.notes.value||F.flight.value?'✓':''
 $('custom45').textContent=Array.from($('factors').querySelectorAll                   ('select')).some(s=>s.selectedIndex>0)?'✓':''
 $('change45').textContent=$('compare').value||$('lyft').value?'✓':''
}
function showTip45(q){
 bookingTip.show(q.viable?q.cents:0,'request',n=>{
 $('selectedTip45').textContent=n==null?'…':n?usd(n):DagmarCompact.t('sets',current)
 $('bookingWarning45').hidden=!(n>0)
 })
}
$('form').addEventListener('input',update45)
$('form').addEventListener('change',update45)
function houston(ms){return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago',dateStyle:'short',timeStyle:'short',hourCycle:'h23'}).format(ms).replace(' ','T')}
function instant(s){return [5,6].map(h=>Date.parse(s+'Z')+h*3600000).find(ms=>Number.isFinite(ms)&&houston(ms)===s)}
function showStep(n){
 $([ 'contactFirst48','contactQuote48','contactFinal48' ][n]).append($('identity48'))
 $('identity48').hidden=$('reserve').disabled

 update45();DagmarCompact.close()
 step=n;Array.from($('form').querySelectorAll                  ('fieldset')).forEach((e,i)=>e.hidden=i!==n)
 $('steps').innerHTML=['ride','cost','contact'].map((k,i)=>'<span class="'+(n===i?'cur':'')+'">'+(i+1)+' · '+t(k)+'</span>').join('')
 $('next').hidden=n===2;$('prev').hidden=n===0
 if(!n){setTimeout(draw,80);captcha()}
 if(n===1){version++;clearTimeout(timer);forecast()}else priceVersion++
 if(n===2){$('review').textContent=summary();const q=verifiedPrice||RideModel.fare(quoteData());showTip45(q);captcha()}
 window.scrollTo(0,0)
}
$('prev').onclick=()=>showStep(step-1)
$('form').noValidate=true
function checkClient48(input,show){
 const ok=RideIdentity[input.name](input.value.trim())&&input.validity.typeMismatch!==true
 const note=$('invalid'+input.name)
 note.hidden=ok||!show
 input.setAttribute('aria-invalid',String(!note.hidden))
 return ok
}
for(const key of ['client','phone','email']){
 const input=F[key]
 input.addEventListener('input',()=>checkClient48(input,input.getAttribute('aria-invalid')==='true'))
 input.addEventListener('blur',()=>checkClient48(input,step===2||!!input.value.trim()))
}
function valid(){
 if(step===2){
 const invalid=['client','phone','email'].map(k=>F[k]).filter(x=>!checkClient48(x,true))
 if(invalid.length){invalid[0].focus();invalid[0].scrollIntoView({block:'center'});return false}
 }
 for(const el of $('form').querySelectorAll                  ('fieldset:not([hidden]) input')){
 if(el.closest('#identity48'))continue
 if(el.required&&!el.value.trim()){el.setCustomValidity('Required');el.addEventListener('input',()=>el.setCustomValidity(''),{once:true})}
 if(!el.checkValidity()){const fold=el.closest('details');if(fold)fold.open=true;el.reportValidity();return false}}
 return true
}
$('form').onsubmit=e=>{e.preventDefault();if(step===2||!valid())return
 if(!(instant(F.time.value)>Date.now())||($('round').checked&&!(instant(F.returnAt.value)>instant(F.time.value)))){showStep(0);$('routeMsg').textContent=t('invalid');return}
 showStep(step+1)}
$('round').onchange=()=>{draw();$('backHint').hidden=$('back').hidden=!$('round').checked;F.returnAt.required=$('round').checked;if(!F.returnAt.required)F.returnAt.value=''}
function addresses(){
 $("live").hidden=points.length>2||!config.traffic
 for(const p of points)p.field?.stopSearch?.()
 $('addresses').replaceChildren()
 $('target').replaceChildren()
 points.forEach((p,i)=>$('target').add(new Option(i===0?t(27):i===points.length-1?t(28):t('stop')+' '+i,String(i))))
 $('target').selectedIndex=chosen
 $('target').onchange=()=>{chosen=$('target').selectedIndex;reveal(points[chosen])}
 points.forEach((p,i)=>{
 const l=make('label',$('addresses'),i===0?t(8):i===points.length-1?t(9):t('stop')+' '+i)
 if(i&&i<points.length-1)make('button',l,'−',()=>{points.splice(i,1);chosen=0;addresses();changed()})
 const field=make('input',l);p.field=field;field.required=true;field.maxLength=250;field.value=p.value;field.dataset.chosen=p.xy?'1':'';field.autocomplete='off'
 const list=make('div',$('addresses'));list.className='suggest'
 field.onfocus=()=>chosen=$('target').selectedIndex=i
 field.oninput=()=>{p.xy=null;p.meta=null;p.value=field.value;changed()}
 DagmarPlaces.attach({field,list,current:i,labels:t,source:config.search,backend:config.places,events:()=>RideAgenda.rows(calendar.eventos,houston(Date.now()).slice(0,10)),select:(name,xy,meta)=>{
 p.value=field.value=name;p.xy=xy;p.meta=meta;chosen=$('target').selectedIndex=i;changed();reveal(p)
 }})
 })
 $('add').disabled=points.length>=7
}
function address(f){const a=f.properties;return [a.name,[a.housenumber,a.street].filter(Boolean).join(' '),a.city||a.locality,a.state,a.postcode].filter(Boolean).join(', ')}
$('add').onclick=()=>{points.splice(-1,0,{value:''});addresses();points.at(-2).field.focus();changed()}
async function pin(i,xy){
 chosen=i;const p=points[i];p.xy=xy;p.meta=null;p.value=xy.slice().reverse().map(x=>x.toFixed(6)).join(', ');addresses();changed();reveal(p)
 try{const d=await fetchJSON(config.search+'/reverse?lon='+xy[0]+'&lat='+xy[1]+'&limit=1')
 if(!step&&points.includes(p)&&p.xy===xy&&d.features[0]){p.value=p.field.value=address(d.features[0])||p.value;draw()}}catch{}
}
$('gps').onclick=()=>{const id=requestId;const failed=()=>{if(id===requestId)$('gpsmsg').textContent=t(81)};$('gpsmsg').textContent=t(82)
 if(!navigator.geolocation)return failed()
 navigator.geolocation.getCurrentPosition(r=>{if(id!==requestId||step!==0)return;$('gpsmsg').textContent='';pin(0,[r.coords.longitude,r.coords.latitude])},failed,{timeout:12000})}
let started=false
function script(src,ready,fail){const s=make('script',document.head);s.onload=ready;s.onerror=fail;s.src=src}
function initMap(){
 if(started){captcha();return}started=true
 script('leaflet.js',()=>{
 map=L.map('map').setView([29.76,-95.37],10);layer=L.layerGroup().addTo(map)
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',maxZoom:19}).addTo(map)
 map.on('click',e=>{pin(chosen,[e.latlng.lng,e.latlng.lat]);chosen=$('target').selectedIndex=Math.min(points.length-1,chosen+1)});draw()
 },()=>{$('map').textContent=t(83)})
 if(config.traffic||config.api)script('https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit',captcha,()=>{$('live').disabled=true})
}
function captcha(){
 if(!window.turnstile||$('ride').hidden)return
 if(step===1&&estimateWidget==null)requestEstimate()
 if(config.traffic&&liveWidget==null&&step===0)liveWidget=turnstile.render('#verify',{sitekey:config.siteKey,size:'flexible',...(config.api&&config.traffic===config.api+'/route'?{action:'traffic'}:{}),callback:x=>{liveToken=x;autoTraffic48()},'expired-callback':()=>liveToken=''})
 if(config.api&&bookWidget==null&&step===2)bookWidget=turnstile.render('#bookingCaptcha',{sitekey:config.siteKey,size:'flexible',action:'booking',callback:x=>bookToken=x,'expired-callback':()=>bookToken=''})
}
let selected=-1,focused=null
function reveal(p){
 focused=p?.xy?p:null
 draw()
 if(focused)setTimeout(()=>{
 if(focused!==p||step||$('ride').hidden)return
 $('mapBox').scrollIntoView?.({block:'center',behavior:window.matchMedia?.('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 },180)
}
function draw(){
 if($('ride').hidden||step)return
 if(!points.includes(focused)||!focused?.xy)focused=null
 const shown=focused||points.find(p=>p.xy)
 const label=i=>i===0?t(8):i===points.length-1?t(9):t('stop')+' '+i
 const google=$('openMaps47')
 google.replaceChildren()
 if(focused)RideMaps.anchor(google,'Google Maps · '+t('googlePoint47'),RideMaps.query(focused.xy),'pin47')
 if(points.length>=2&&points.every(p=>RideMaps.valid(p.xy))){
 for(const back of ($('round').checked?[false,true]:[false])){
 const parts=RideMaps.sections(points,back)
 parts.forEach(({url},i)=>{
 const action=(back?t('return'):t('googlePath47'))+(parts.length>1?' · '+t('googleLeg47')+' '+(i+1):'')
 RideMaps.anchor(google,(!focused&&!back&&!i?'Google Maps · ':'')+action,url,'path47')
 })
 }
 }
 $('mapInfo').hidden=!shown
 $('mapAll').hidden=points.filter(p=>p.xy).length<2
 $('pointNav').replaceChildren()
 for(const [i,p] of points.entries())if(p.xy){
 const b=make('button',$('pointNav'),label(i),()=>{chosen=$('target').selectedIndex=i;reveal(p)})
 b.classList.toggle('active',p===focused)
 }
 $('mapBox').classList.toggle('hasPoints45',!!shown)
 if(shown){
 $('pinTitle').textContent=focused?label(points.indexOf(focused)):t('mapAll')
 $('pinAddress').textContent=focused?focused.value:points.filter(p=>p.xy).map(p=>p.value).join(' → ')
 $('pinAlert45').textContent=focused&&(focused.meta?.wide||focused.meta?.road||focused.meta?.estimated||focused.meta?.municipal)?t('approx431'):''
 $('pinDetail').textContent=focused?[focused.meta?.provider,focused.xy.slice().reverse().map(n=>n.toFixed(5)).join(', ')].filter(Boolean).join(' · '):''
 const p=points.find(p=>!p.xy)||shown
 $('editPoint').textContent=t('editPoint')+' · '+label(points.indexOf(p))
 $('editPoint').onclick=()=>{p.field.focus();p.field.scrollIntoView?.({block:'center'})}
 $('pinLink').href='https://www.openstreetmap.org/?mlat='+shown.xy[1]+'&mlon='+shown.xy[0]+'#map=17/'+shown.xy[1]+'/'+shown.xy[0]
 $('pinLink').hidden=!focused
 }
 if(!map)return
 map.invalidateSize();layer.clearLayers()
 const bounds=[]
 routes.forEach((r,i)=>{if(i!==selected)L.geoJSON(r.geometry,{style:{color:'#839aba',weight:4}}).addTo(layer)})
 if(routes[selected])L.geoJSON(routes[selected].geometry,{style:{color:'#10c9a8',weight:6}}).addTo(layer)
 points.forEach((point,i)=>{
 const xy=point.xy
 if(!xy)return
 const ll=[xy[1],xy[0]];bounds.push(ll)
 const icon=L.divIcon({className:'ridePin'+(point===focused?' chosenPin':'')+(i===points.length-1?' finalPin':''),html:'<span><b>'+String(i+1)+'</b></span>',iconSize:[34,42],iconAnchor:[17,41]})
 L.marker(ll,{icon,draggable:true,title:label(i),zIndexOffset:point===focused?500:0}).addTo(layer).on('click',()=>{chosen=$('target').selectedIndex=i;reveal(point)}).on('dragend',e=>{const p=e.target.getLatLng();pin(i,[p.lng,p.lat])})
 })
 if(focused){
 const ll=[focused.xy[1],focused.xy[0]],zoom=focused.meta?.wide?12:focused.meta?.road?15:17
 map.setView(ll,zoom,{animate:false})
 }else if(bounds.length)map.fitBounds(bounds,{padding:[34,48],maxZoom:16,animate:false})
}
$('mapAll').onclick=()=>{focused=null;draw()}
let autoKey48='',retry48                                     =0
function autoTraffic48(){
 clearTimeout(retry48)
 if(!liveToken||!config.traffic||step!==0||points.length!==2||!points.every(p=>p.xy))return
 const key=JSON.stringify([points.map(p=>p.xy),F.time.value])
 if(autoKey48===key)return
 retry48=setTimeout(()=>{
 if(!liveToken||step!==0||key!==JSON.stringify([points.map(p=>p.xy),F.time.value]))return
 autoKey48=key;route(true)
 },950)
}
function changed(){
 clearTimeout(retry48);autoKey48=''
 $('compare').value=$('lyft').value=''
 version++;clearTimeout(timer);routes=[];selected=-1;F.miles.value='';$('options').replaceChildren();$('routeMsg').textContent='';draw()
 if(points.every(p=>p.xy))timer=setTimeout(()=>route(false),380)
}
F.time.onchange=()=>{if(routes.some(r=>r.live))changed();else autoTraffic48()}
F.miles.oninput=()=>{clearTimeout(retry48);version++;clearTimeout(timer);selected=-1;draw();$('options').querySelectorAll             ('button').forEach(b=>b.classList.remove('active'))}
async function route(live){
 if(!points.every(p=>p.xy)){$('routeMsg').textContent=t('manual');return}
 if(live&&(!config.traffic||points.length!==2))return
 if(live&&!liveToken){$('routeMsg').textContent=t(67);return}
 clearTimeout(timer);clearTimeout(retry48)
 if(live)autoKey48=JSON.stringify([points.map(p=>p.xy),F.time.value])
 const id=++version,coords=points.map(p=>p.xy);$('routeMsg').textContent='…'
 try{
 let all
 if(live){
 const r=await fetchJSON(config.traffic,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({origin:coords[0],destination:coords.at(-1),turnstileToken:liveToken,departAt:F.time.value?new Date(instant(F.time.value)).toISOString():null})})
 if(r.geometry?.type!=='LineString'||!Array.isArray(r.geometry.coordinates)||!r.geometry.coordinates.every(RideMaps.valid)||!Number.isFinite(r.durationSeconds)||r.durationSeconds<=0||!Number.isFinite(r.distanceMeters)||r.distanceMeters<804.672||r.distanceMeters>804672)throw Error()
 const planned=instant(F.time.value)>Date.now()+45*60000
 const delay=Number.isFinite(r.trafficDelaySeconds)?Math.ceil(Math.max(0,r.trafficDelaySeconds)/60):null
 all=[{distance:r.distanceMeters,duration:r.durationSeconds,geometry:r.geometry,live:true,planned,delay,checked:houston(Date.now()).slice(11)},...routes.filter(x=>!x.live)]
 }else{
 const d=await fetchJSON(config.routing+coords.map(p=>p.join(',')).join(';')+'?overview=full&geometries=geojson&alternatives=true')
 all=d.routes
 }
 if(id!==version||step!==0)return
 all=all.filter(r=>r.geometry?.type==='LineString'&&Array.isArray(r.geometry.coordinates)&&r.geometry.coordinates.every(RideMaps.valid)&&r.distance>=804.672&&r.distance<=804672&&r.duration>0)
 if(!all.length)throw Error()
 routes=all;$('options').replaceChildren()
 routes.forEach((r,i)=>make('button',$('options'),(r.live?'TomTom · '+t(r.planned?'trafficPlan48':'realTraffic')+(r.delay==null?'':' +'+r.delay+' min')+' · '+r.checked+' CT':'OSRM')+' · '+(r.distance/1609.344).toFixed(1)+' mi · '+Math.round(r.duration/60)+' min',()=>{
 if(!focused||selected!==-1)focused=null;selected=i;F.miles.value=(r.distance/1609.344).toFixed(1);Array.from($('options').children).forEach((b,j)=>b.classList.toggle('active',j===i));draw()}))
 $('options').firstElementChild?.dispatchEvent(new MouseEvent('click'));$('routeMsg').textContent=(!live&&config.traffic&&(!liveToken||points.length!==2))?t('trafficOff48'):''
 }catch{if(id===version)$('routeMsg').textContent=live||routes.length?t('trafficOff48'):t('manual')}
 finally{if(live){
 liveToken='';if(liveWidget!=null)turnstile.reset(liveWidget)
 if(id===version&&step===0&&!routes.length&&points.every(p=>p.xy))route(false)
 }else if(id===version)autoTraffic48()}
}
$('live').onclick=()=>route(true)
let periods=[]
function renderSky(el             ,place        ,p                    ){
 el.replaceChildren();const desc=p?.shortForecast||''
 const sky=make('div',el);sky.className='sky '+(!p?'':/rain|storm|shower|snow/i.test(desc)?'rain':/cloud|fog/i.test(desc)||!p.isDaytime?'cloud':'sun')
 make('i',sky);make('b',sky);const data=make('div',el);make('b',data,place+(p?' · '+p.temperature+'°'+p.temperatureUnit:''))
 make('small',data,p?[RideWeather.summary(desc,current),RideWeather.wind(p.windSpeed,current)].filter(Boolean).join(' · '):t(71))
 const stamp=RideWeather.stamp(p?.updated,current)
 const a=make('a',make('small',data),(stamp?stamp+' · ':'')+'NOAA / NWS ↗');a.href='https://www.weather.gov/hgx/';a.target='_blank';a.rel='noopener'
}
const forecasts47=new Map()
async function nws([x,y],force=false){
 const key=x.toFixed(4)+','+y.toFixed(4)
 const stored=forecasts47.get(key)
 if(!force&&stored&&Date.now()-stored.at<900000)return stored.data
 const data=(async()=>{
 const d=await fetchJSON('https://api.weather.gov/points/'+y.toFixed(4)+','+x.toFixed(4))
 const url=new URL(d.properties.forecastHourly)
 if(url.origin!=='https://api.weather.gov')throw Error('NWS')
 const {properties}=await fetchJSON(url.href)
 return properties.periods.map(p=>({...p,updated:properties.updateTime||properties.generatedAt}))
 })()
 if(forecasts47.size>12)forecasts47.delete(forecasts47.keys().next().value)
 forecasts47.set(key,{data,at:Date.now()})
 try{return await data}catch(e){if(forecasts47.get(key)?.data===data)forecasts47.delete(key);throw e}
}
const periodAt=(ps,ms)=>ps.find(p=>Date.parse(p.startTime)<=ms&&ms<Date.parse(p.endTime))
let homeSky47,homeVersion47=0,tripSkyKey47=''
async function weather(){
 const v=++homeVersion47
 const show=()=>renderSky($('weather'),'Houston, TX',homeSky47)
 if(homeSky47&&Date.parse(homeSky47.endTime)<=Date.now())homeSky47=null
 show()
 try{
 const data=await nws([-95.3698,29.7604])
 if(v===homeVersion47){homeSky47=periodAt(data,Date.now());show()}
 }catch{}
}
async function forecast(force=false){
 const key=JSON.stringify([points[0].xy,F.time.value,points.at(-1).xy,F.returnAt.value])
 if(tripSkyKey47!==key)periods=[]
 tripSkyKey47=key
 const v=++weatherVersion;renderSky($('forecast'),t(68),periods[0]);requestEstimate()
 if(!points[0].xy)return
 const fetchLeg=async(p,s)=>{try{return periodAt(await nws(p.xy,force),instant(s))}catch{return null}}
 const results=await Promise.all([fetchLeg(points[0],F.time.value),F.returnAt.value?fetchLeg(points.at(-1),F.returnAt.value):null])
 if(v!==weatherVersion||step!==1)return
 periods=results;renderSky($('forecast'),t(68),periods[0]);if(verifiedPrice||!config.api||!window.turnstile)price()
}
$('refresh').onclick=()=>forecast(true)
function conditions(time,i){
 const p=periods[i],desc=p?.shortForecast||''
 const weather=F.weather.value==='auto'?!p?'unknown':/thunder|storm|tornado|hail|ice|freezing|snow|blizzard|hurricane|flood|severe/i.test(desc)||parseInt(p?.windSpeed)>=55?'severe':/rain|shower|drizzle/i.test(desc)||p?.probabilityOfPrecipitation?.value>=55?'rain':'clear':F.weather.value
 const day=time.slice(0,10),road=points.map(p=>p.value).join(' ').toLowerCase()
 const ev=localEvents.find(a=>a.fecha===day&&a.hora_inicio&&points.some(p=>p.value.toLowerCase().includes(a.recinto.toLowerCase())||p.xy&&a.gps&&Math.hypot((p.xy[0]-a.gps[0])*.87,p.xy[1]-a.gps[1])<.009)&&Math.abs(Date.parse(a.fecha+'T'+a.hora_inicio+'Z')-Date.parse(time+'Z'))<=10800000)
 const cruise=/galveston|cruise|crucero/.test(road)&&calendar.cruceros.escalas.some(a=>a.fecha===day)
 return {traffic:F.traffic.value,period:F.period.value,weather,event:!!ev||cruise||F.event.value!=='none',eventName:ev?.nombre||(cruise?t('ships'):''),live:!i&&!!routes[selected]?.live,holiday:!!dagmarHolidayInfo(new Date(day+'T12:00'))}
}
const usd=c=>'$'+(c/100).toFixed(2)
const inputs=()=>[F.time.value,F.returnAt.value].filter(Boolean).map(conditions)
const minutes=()=>Math.max(1,Math.ceil(routes[selected]?.duration/60||+F.miles.value*2.4))
let verifiedPrice=null,priceVersion=0,estimateWidget=null
function marketRates(){
 const amount=k=>$(k).value?Math.round(100*Number($(k).value)):null
 return {uber:amount('compare'),lyft:amount('lyft')}
}
function quoteData(){
 return {id:requestId,market:marketRates(),pickup:F.time.value,back:F.returnAt.value,miles:+F.miles.value,minutes:minutes(),route:points.map(p=>p.value),gps:points.map(p=>p.xy||null),inputs:inputs()}
}
function requestEstimate(){
 verifiedPrice=null;const version=++priceVersion
 price()
 if(!config.api||step!==1||!window.turnstile)return
 $('estimateState').textContent=t('checking')
 if(estimateWidget!=null)turnstile.remove(estimateWidget)
 estimateWidget=turnstile.render('#quoteProof',{sitekey:config.siteKey,size:'flexible',action:'estimate',callback:async token=>{
 if(step!==1||version!==priceVersion)return
 try{
 const q=await fetchJSON(config.api+'/estimate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...quoteData(),token}),signal:AbortSignal.timeout(22000)})
 if(step===1&&version===priceVersion){verifiedPrice=q;price()}
 }catch{if(version===priceVersion)$('estimateState').textContent=t('rough')}
 },'error-callback':()=>{if(version===priceVersion)$('estimateState').textContent=t('rough')}})
}
function refreshBanner(q=verifiedPrice){
 if(!step)return
 const data=quoteData()
 const shown=RideOutlook.make({...data,routePath:routeSnapshot()},q?.legs,[...foundEvents.filter(a=>!a.oculto),...RideAgenda.rows(calendar.eventos,houston(Date.now()).slice(0,10))],calendar.cruceros.escalas,{...ops,trafficAt:q?.at})
 RideOutlook.render($('outlook'),shown,current);RideOutlook.render($('reviewOps'),shown,current)
}
function price(){
 const data=quoteData()
 const q=verifiedPrice||RideModel.fare(data)
 const expanded=!!$('price').querySelector?.('details')?.open
 $('estimateState').textContent=verifiedPrice?t('dispatch')+' · '+houston(q.at).slice(11)+' CT':t('rough')
 const compare=Math.min(...Object.values(marketRates()).filter(x=>x>0))
 if(globalThis.DagmarFare){
  DagmarFare.render($('price'),{q,expanded,compare,t,usd,title:DagmarCompact.t('price',current),
   missing:q.legs.map((leg,i)=>!(verifiedPrice?leg.weatherAvailable:periods[i])&&F.weather.value==='auto')})
 }else{
 $('price').replaceChildren();make('b',$('price'),q.viable?usd(q.cents)+' USD':t('reviewPrice'))
 if(!q.viable)make('small',$('price'),t('newTime'))
  const breakdown=DagmarCompact.fold($('price'),DagmarCompact.t('price',current),expanded)
 q.legs.forEach((leg,i)=>{
 const values=Object.entries(leg.factors).filter(([,v])=>Number(v)>0).map(([k,v])=>t(k==='event'?52:k==='weather'?45:k)+' +'+v+'%')
 const route=leg.travel
 const traffic=({live:'realTraffic',historical:'historical',tomtom:'predicted',proxy:'predicted'})[route.source]||'modeled'
 make('small',breakdown,[i?t('return'):t('ride'),q.viable?usd(leg.cents):'',route.miles.toFixed(1)+' mi',route.minutes+' min',t(traffic),'+'+leg.percent+'%',...values,leg.event,!(verifiedPrice?leg.weatherAvailable:periods[i])&&F.weather.value==='auto'?t(71):''].filter(Boolean).join(' · '))
 if(leg.ref)make('small',breakdown,t('average')+' · '+leg.ref[0]+' · '+usd(leg.ref[3])+' · 24/12/2026')
 })
 if(q.viable&&Number.isFinite(compare))make('small',$('price'),t('diff')+' '+(compare>=q.cents?'−':'+')+usd(Math.abs(compare-q.cents)))
 }
 refreshBanner(q)
 return q.viable?usd(q.cents):t('reviewPrice')
}
$('factors').onchange=requestEstimate
for(const k of ['compare','lyft']){
 $(k).oninput=()=>{priceVersion++;verifiedPrice=null;price()}
 $(k).onchange=requestEstimate
}
function summary(){return points.map(p=>p.value).join(' → ')+'\n'+[F.time.value,F.returnAt.value].filter(Boolean).join(' ↔ ')+' CT\n'+(verifiedPrice?verifiedPrice.legs.map(l=>l.travel.miles.toFixed(1)+' mi').join(' + '):F.miles.value+' mi × '+(F.returnAt.value?2:1))+' · '+price()}
function routeSnapshot(){
 const path=routes[selected]?.geometry?.coordinates
 if(!Array.isArray(path)||path.length<2)return
 const count=Math.min(160,path.length)
 return Array.from({length:count},(_,i)=>path[Math.round(i*(path.length-1)/(count-1))].slice(0,2).map(n=>+n.toFixed(5)))
}
function payload(){return {id:requestId,tipPolicy:'T44',guest:guest44,preferences:pref44(),club:$('club44').value,waitPolicy:'W43',routePath:routeSnapshot(),passengers:+F.passengers.value,bags:+F.bags.value,flight:F.flight.value.trim(),notes:F.notes.value.trim(),market:marketRates(),name:F.client.value.trim(),phone:F.phone.value.trim(),email:F.email.value,route:points.map(p=>p.value),gps:points.map(p=>p.xy||null),pickup:F.time.value,back:F.returnAt.value,miles:+F.miles.value,minutes:minutes(),inputs:inputs(),policy:DR.policy,estimate:price(),details:$('price').textContent.slice(0,1600),consent:F.consent.checked}}
let requestId=crypto.randomUUID?.()||''
const draftDialog47=$('restartDialog47')
$('editTrip47').onclick=()=>{if(!$('reserve').disabled)showStep(0)}
$('resetDraft47').onclick=()=>{
 if(step!==2||$('reserve').disabled)return
 draftDialog47.showModal()
 $('keepDraft47').focus()
}
$('keepDraft47').onclick=()=>draftDialog47.close()
$('discardDraft47').onclick=()=>{
 if(!draftDialog47.open||step!==2||$('reserve').disabled)return
 draftDialog47.close()
 // Invalidate old callbacks before rebuilding the draft. Never touch a submitted trip.
 requestId=crypto.randomUUID?.()||randomClub()
 clearTimeout(timer);version++;priceVersion++;weatherVersion++
 for(const p of points)p.field?.stopSearch?.()
 for(const widget of [estimateWidget,liveWidget,bookWidget]){
 if(widget!=null)try{window.turnstile?.remove(widget)}catch{}
 }
 clearTimeout(retry48);autoKey48='';estimateWidget=liveWidget=bookWidget=null;liveToken=bookToken=''
 verifiedPrice=null;periods=[];tripSkyKey47='';forecasts47.clear()
 guest44=null;focused=null;chosen=0;routes=[];selected=-1
 for(const form of [$('form'),$('guestForm44')]){
 form.reset()
 for(const field of form.querySelectorAll                  ('input,select,textarea'))field.setCustomValidity('')
 for(const section of form.querySelectorAll                    ('details'))section.open=false
 }
 for(const key of ['client','phone','email'])checkClient48(F[key],false)
 $('club44').value=initialClub47
 $('round').checked=false;F.returnAt.required=false;$('back').hidden=$('backHint').hidden=true
 bookingTip.reset();$('bookingWarning45').hidden=true
 globalThis.DagmarFare?.clear($('price'))
 for(const key of ['price','review','reviewOps','outlook','forecast','pinAddress','pinDetail','pinAlert45','pinTitle','estimateState','selectedTip45','result','pointNav','openMaps47','options'])$(key).replaceChildren()
 $('outlook').hidden=$('reviewOps').hidden=$('mapInfo').hidden=true
 $('pinLink').removeAttribute('href');$('editPoint').onclick=null
 points=[{value:''},{value:''}]
 displayGuest();addresses();showStep(0);changed()
 map?.setView([29.76,-95.37],10,{animate:false})
 $('gpsmsg').textContent=t('clear47')
 points[0].field.focus({preventScroll:true})
}
$('form').addEventListener('input',()=>{if(!step)$('gpsmsg').textContent=''})

function channels50(options={}){
 const sel=$('channel50')
 for(const o of Array.from(sel.options||[]))o.disabled=o.value!=='app'&&!!config.api&&!options[o.value]
 if(sel.selectedOptions?.[0]?.disabled)sel.value='app'
 sel.onchange=()=>{
 const sms=sel.value==='sms'
 $('smsOpt50').hidden=!sms;$('opt50').required=sms
 if(!sms)$('opt50').checked=false
 }
 sel.onchange(new Event('change'))
}
channels50()
$('form').addEventListener('reset',()=>setTimeout(()=>$('channel50').onchange(new Event('change')),0))
$('demo50').hidden=!!config.api
$('my50').href=(config.api?config.api+'/':'')+'myreservations.html'
$('reserve').onclick=async()=>{
 if(step!==2||$('reserve').disabled)return
 if(!$('club44').value)$('club44').value=randomClub()
 if(!valid())return
 if(!(instant(F.time.value)>Date.now())){showStep(0);$('routeMsg').textContent=t('invalid');return}
 if(config.api&&!bookToken){$('result').textContent=t('check');return}
 const tip=$('bookingTip').hidden?0:bookingTip.value()
 if(!$('bookingTip').hidden&&bookingTip.value()==null)$('tipFold45').open=true
 if(!$('bookingTip').hidden&&!bookingTip.approve())return
 $('draftActions47').hidden=true;$('prev').disabled=true;$('reserve').disabled=true;$('result').textContent='…'
 try{
 const booking={...payload(),tip,tipConfirmed:tip>0,language:current,comm:$('channel50').value,smsConsent:$('opt50').checked}
 if(!config.api){
 const id=RidePreview.create(booking)
 location.assign((location.protocol==='file:'&&location.pathname.endsWith('rides-demo.html')?'docs/':'')+'pending.html?request='+id+'&lang='+current);return
 }
 const res=await fetchJSON(config.api+'/book',{method:'POST',headers:{'Content-Type':'application/json',...globalThis.riderUI52?.headers()},body:JSON.stringify({...booking,token:bookToken}),signal:AbortSignal.timeout(32000)})
 $('result').textContent=t('ok')+' · '+res.id.slice(0,8)
 try{localStorage.setItem('rides44.member',$('club44').value)}catch{}
 if(!res.access)throw Error('access')

 location.replace(config.api+'/pending.html?lang='+current+'#'+res.access)
 }catch{$('result').textContent=t('fail');$('draftActions47').hidden=false;$('prev').disabled=false;$('reserve').disabled=false}
 finally{bookToken='';if(config.api)turnstile.reset(bookWidget)}
}
function simulateCancel(){
 const amount=Math.min(99999999,Math.max(0,Math.round(100*Number($('paidExample').value))))
 const remaining=Number($('cancelMinutes').value),now=Date.now()
 const absent=$('tryNoShow').checked
 $('cancelMinutes').disabled=!!absent
 const c=absent?DR.noShow({total:amount,first:now-600000,stage:'arrived',arrivedAt:now-600000,paidAt:now-3600000,now}):DR.cancel({total:amount,first:now+remaining*60000,stage:'waiting',paidAt:now-3600000,now})
 $('leftTime').textContent=absent?t('noShow'):remaining<0?Math.abs(remaining)+' min · '+t('after'):remaining+' min'
 $('simCharge').textContent=usd(c.fee)
 $('simRefund').textContent=usd(c.refund)
 $('refundLine').style.width=(amount?100*c.refund/amount:0)+'%'
 $('cap').textContent=c.rate+'%'
}
for(const i of [90,60,45,24,10,-5])make('button',$('choices'),(i<0?'−':'')+Math.abs(i),()=>{$('tryNoShow').checked=false;$('cancelMinutes').value=String(i);simulateCancel()})
$('tryNoShow').onchange=$('paidExample').oninput=$('cancelMinutes').oninput=simulateCancel
$('sample').onclick=()=>{$('paidExample').value=(((verifiedPrice||RideModel.fare(quoteData())).legs[0].cents||8000)/100).toFixed(2);simulateCancel();$('sim45').open=true;location.hash='pay';setTimeout(()=>$('sim45').scrollIntoView?.({block:'start'}),120)}

async function boot(){
 [dict,calendar]=await Promise.all(['translations.json','eventos.json'].map(u=>fetchJSON(u)))
 const lines=await (await fetch('labels.txt')).text()
 labels=Object.fromEntries(lines.trim().split('\n').map(line=>[line.split(' ')[0],line.slice(line.indexOf(' ')+1).split('|')]))
 // Keep the original translation archive intact. Show only the chosen language.
 Object.assign(dict.es,{11:'🌦️ Pronóstico para la hora del viaje',47:'☀️ Seco',48:'🌧️ Lluvia',49:'⛈️ Adverso'})
 localEvents=calendar.eventos.slice();originalShips=calendar.cruceros.escalas;calendar.cruceros.escalas=RideOutlook.mergeShips(originalShips,ops.port)
 points=[{value:''},{value:''}];translate()
 if(document.createElement('dialog').showModal&&typeof globalThis.matchMedia==='function'){
 
for(const target of document.querySelectorAll('#home .homeFinder, #identity48 .identityGrid48')){
 if(target.previousElementSibling?.hasAttribute('data-account52'))continue
 const button=document.createElement('button')
 button.type='button'
 button.setAttribute('data-account52','')
 target.before(button)
}
for(const note of document.querySelectorAll('#contact small'))if(note.textContent.startsWith('Dagmar Rides 5.1'))note.textContent=note.textContent.replace('5.1','5.2')
globalThis.riderUI52=globalThis.initRider52?.(config.api)
 RideSuite.init($('language'),'ride',config.api)
 RidePrivate.init()
 }
 const reload47=()=>{if(!document.hidden)RideAgenda.load(false,agenda).catch(()=>{})}
 reload47()
 if(typeof setInterval==='function')setInterval(reload47,1800000)
 document.addEventListener('visibilitychange',reload47)
 if(typeof setInterval==='function')setInterval(()=>{if(!document.hidden)weather()},900000)
 if(config.api){
 syncEvents();setInterval(syncEvents,120000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncEvents()})
 try{const access=sessionStorage.getItem('myTrip');if(/^[0-9a-f]{64}$/.test(access||'')){$('savedTrip').href=config.api+'/pending.html?lang='+current+'#'+access;$('savedTrip').hidden=false;sessionStorage.removeItem('myTrip')}}catch{}}
 $('language').addEventListener('change',()=>{const vals=Array.from($('factors').querySelectorAll                   ('select'),e=>e.value);translate();Array.from($('factors').querySelectorAll                   ('select')).forEach((e,i)=>e.value=vals[i]);if(step===1)requestEstimate();if(step===2){$('review').textContent=summary();const q=verifiedPrice||RideModel.fare(quoteData());showTip45(q)}})
 window.onhashchange=page
 window.onpopstate=page
 document.addEventListener('click',e=>{
 const link=(e.target           ).closest?.                   ('a[href]')
 if(!link||e.defaultPrevented||e.metaKey||e.shiftKey||e.ctrlKey||e.altKey||link.target||e.button)return
 const k=pages.find(k=>links50[k]===link.getAttribute('href')?.replace(/^\.\//,''))
 if(!k)return
 e.preventDefault()
 if(location.protocol==='file:'){location.hash=k;return}
 if(!location.pathname.endsWith('/'+links50[k]))history.pushState(null,'',links50[k])
 page()
 })
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
}
boot().catch(e=>{console.error(e);make('p',document.querySelector             ('header'),'Reload · HTTPS')})

if(typeof matchMedia==='function'&&matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
 for(const pane of document.querySelectorAll             ('.hero,.glass')){
 pane.addEventListener('pointermove',e=>{
 const box=pane.getBoundingClientRect()
 pane.style.setProperty('--px',Math.round(e.clientX-box.left)+'px')
 pane.style.setProperty('--py',Math.round(e.clientY-box.top)+'px')
 },{passive:true})
 }
}

if(typeof globalThis.matchMedia==="function"){
 document.querySelector             ('[data-action48="0"]').onclick=()=>{showPayment('paypal')}
 document.querySelector             ('[data-action48="1"]').onclick=()=>{showPayment('zelle')}
 document.querySelector             ('[data-action48="2"]').onclick=()=>{selectPaypal('email')}
 document.querySelector             ('[data-action48="3"]').onclick=()=>{selectPaypal('qr')}
 document.querySelector             ('[data-action48="4"]').onclick=()=>{selectZelle('phone')}
 document.querySelector             ('[data-action48="5"]').onclick=()=>{selectZelle('email')}
 document.querySelector             ('[data-action48="6"]').onclick=()=>{selectZelle('qr')}
 document.querySelector             ('[data-action48="7"]').onclick=()=>{copyPhone()}
 document.querySelector             ('[data-action48="8"]').onclick=()=>{copyPayment()}
 document.querySelector             ('[data-action48="9"]').onclick=()=>{$('dialog').close()}
}
