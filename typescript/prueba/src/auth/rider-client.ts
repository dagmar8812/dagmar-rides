import {startRegistration,startAuthentication,browserSupportsWebAuthn} from '@simplewebauthn/browser'
import type {PublicKeyCredentialCreationOptionsJSON,PublicKeyCredentialRequestOptionsJSON} from '@simplewebauthn/browser'
type Challenge<T>={nonce:string,options:T}
type Person={id:string,email:string,name:string,phone:string}
type Trip={id:string,route:string,pickup:string,status:string,back?:string,gps?:string}
type Login={user:Person,token:string,expires:number}
const copy={
 useKey:'Entrar con passkey|Sign in with a passkey|Connexion par clé d’accès|Entrar com chave de acesso|Mit Passkey anmelden',
 addKey:'Crear passkey|Create a passkey|Créer une clé d’accès|Criar chave de acesso|Passkey erstellen',
 device:'Face ID, Touch ID, huella o PIN según tu dispositivo.|Face ID, Touch ID, fingerprint or PIN, depending on your device.|Face ID, Touch ID, empreinte ou PIN selon votre appareil.|Face ID, Touch ID, digital ou PIN conforme o dispositivo.|Je nach Gerät Face ID, Touch ID, Fingerabdruck oder PIN.',
 added:'Passkey creada.|Passkey created.|Clé créée.|Chave criada.|Passkey erstellt.',
 simulated:'Simulación completada. No se guardó ninguna clave.|Simulation only. No key saved.|Simulation sans enregistrement.|Simulação sem salvar a chave.|Simulation ohne Speicherung.',
 keyFail:'No se completó. Reintenta o usa el correo.|Try again or use email.|Réessayez ou utilisez votre e-mail.|Tente novamente ou use o e-mail.|Erneut versuchen oder E-Mail nutzen.',
 remove:'Revocar todas las passkeys|Revoke all passkeys|Révoquer toutes les clés|Revogar todas as chaves|Alle Passkeys widerrufen',
 warning:'¿Revocar todas las passkeys y cerrar todas las sesiones? Para volver necesitas tu correo.|Revoke all keys and sessions? Email will be required.|Révoquer les clés et sessions ? E-mail requis.|Revogar chaves e sessões? Exige e-mail.|Alle Passkeys und Sitzungen widerrufen? E-Mail erforderlich.',
 account:'Mi cuenta|My account|Mon compte|Minha conta|Mein Konto',
 sign:'Iniciar sesión o crear cuenta|Sign in or create account|Connexion ou inscription|Entrar ou criar conta|Anmelden oder registrieren',
 email:'Correo electrónico|Email|E-mail|E-mail|E-Mail',
 code:'Código de 6 dígitos|6-digit code|Code à 6 chiffres|Código de 6 dígitos|6-stelliger Code',
 send:'Enviar código|Send code|Envoyer le code|Enviar código|Code senden',
 confirm:'Verificar código|Verify code|Vérifier le code|Verificar código|Code bestätigen',
 verified:'Confirma tu correo|Check your email|Vérifiez votre e-mail|Confira seu e-mail|E-Mail bestätigen',
 info:'Recibirás un código de un solo uso. Si eres nuevo, se creará tu cuenta al verificarlo.|We’ll email a one-time code. New accounts are created when you verify it.|Un code à usage unique vous sera envoyé. La vérification crée votre compte si nécessaire.|Enviaremos um código de uso único. A verificação cria sua conta se necessário.|Ein Einmalcode kommt per E-Mail. Nach Bestätigung wird bei Bedarf ein Konto erstellt.',
 demo:'Demostración con datos ficticios. No se enviarán correos.|Demo with sample data. No emails will be sent.|Démo avec données fictives. Aucun envoi.|Demonstração com dados fictícios. Sem envio de e-mails.|Demo mit Beispieldaten. Keine E-Mails.',
 start:'Probar con una cuenta de ejemplo|Try a sample account|Tester un compte fictif|Testar conta de exemplo|Demokonto testen',
 back:'Cambiar correo|Change email|Changer d’adresse|Trocar e-mail|E-Mail ändern',
 name:'Nombre y apellido|Full name|Nom complet|Nome completo|Vor- und Nachname',
 phone:'Teléfono|Phone|Téléphone|Telefone|Telefon',
 save:'Guardar perfil|Save profile|Enregistrer|Salvar perfil|Profil speichern',
 edit:'Editar perfil|Edit profile|Modifier le profil|Editar perfil|Profil bearbeiten',
 create:'Completa tu perfil|Complete your profile|Complétez votre profil|Complete seu perfil|Profil vervollständigen',
 fill:'Usar mis datos para reservar|Book with my details|Réserver avec mes coordonnées|Reservar com meus dados|Mit meinen Daten buchen',
 rides:'Mis viajes|My rides|Mes trajets|Minhas viagens|Meine Fahrten',
 empty:'Aquí verás las reservas que hagas con esta cuenta.|Bookings made with this account will appear here.|Vos réservations avec ce compte apparaîtront ici.|Suas reservas com esta conta aparecerão aqui.|Buchungen mit diesem Konto erscheinen hier.',
 close:'Cerrar|Close|Fermer|Fechar|Schließen',
 end:'Cerrar sesión|Sign out|Déconnexion|Sair|Abmelden',
 fail:'No se pudo completar. Revisa los datos o solicita otro código.|Check your details or request a new code.|Vérifiez vos données ou demandez un nouveau code.|Confira os dados ou solicite outro código.|Daten prüfen oder neuen Code anfordern.',
 wait:'Demasiados intentos. Espera unos minutos.|Too many attempts. Wait a few minutes.|Trop de tentatives. Patientez.|Muitas tentativas. Aguarde.|Zu viele Versuche. Bitte warten.',
 offline:'Acceso temporalmente no disponible. Puedes reservar como invitado.|Sign-in unavailable. You may book as a guest.|Connexion indisponible. Réservation en invité possible.|Acesso indisponível. Reserve como visitante.|Anmeldung nicht verfügbar. Gastbuchung möglich.',
 duration:'El código vence en 10 minutos.|The code expires in 10 minutes.|Code valable 10 minutes.|Válido por 10 minutos.|Code 10 Minuten gültig.',
 pending:'Pendiente|Pending|En attente|Pendente|Ausstehend',awaiting_payment:'Por pagar|Awaiting payment|À payer|A pagar|Zahlung offen',confirmed:'Confirmado|Confirmed|Confirmé|Confirmado|Bestätigt',cancelled:'Cancelado|Cancelled|Annulé|Cancelado|Storniert'
}
type Key=keyof typeof copy
const element=<K extends keyof HTMLElementTagNameMap>(tag:K,text='',cls='')=>{
 const n=document.createElement(tag);n.textContent=text;n.className=cls;return n
}
function init(api:string,sky:(el:HTMLElement,time:string,xy:number[]|null,back:boolean)=>void){
 const selector=document.getElementById('language') as HTMLSelectElement
 const tr=(k:Key)=>copy[k].split('|')[Math.max(0,['es','en','fr','pt','de'].indexOf(selector.value))]
 const booking=document.getElementById('form') as HTMLFormElement
 const field=(key:string)=>booking.elements.namedItem(key) as HTMLInputElement
 const mock=!api
 const sample:Person[]=[{id:'alex',name:'Alex Morgan',email:'alex@example.com',phone:'+17135550120'},{id:'ana',name:'Ana Díaz',email:'ana@example.com',phone:'+17135550121'}]
 const modal=element('dialog','','sheet48');modal.id='account52'
 const body=element('form'),error=element('p','','accountError52')
 error.setAttribute('role','status')
 modal.append(body,error);document.body.append(modal)
 let user:Person|null=null,token='',expires=0,challenge='',email='',version=0
 let timer:number|undefined
 const buttons=document.querySelectorAll<HTMLButtonElement>('[data-account52]')
 const paint=()=>buttons.forEach(b=>{b.textContent=user?.name?tr('account')+' · '+user.name.split(' ')[0]:tr('sign')})
 const fill=()=>{
  if(!user)return
  for(const [key,value] of Object.entries({client:user.name,email:user.email,phone:user.phone})){
   field(key).value=value;field(key).dispatchEvent(new Event('input',{bubbles:true}))
  }
  field('email').readOnly=true
 }
 const clear=()=>{
  user=null;token='';expires=0;challenge='';email='';version++
  clearTimeout(timer);field('email').readOnly=false
  for(const name of ['client','phone','email']){field(name).value='';field(name).setCustomValidity('')}
  modal.close();body.replaceChildren();paint();window.dispatchEvent(new Event('rider54'))
 }
 async function call<T>(op:string,data:object={}):Promise<T>{
  const response=await fetch(api+'/rider/'+op,{method:'POST',keepalive:op==='logout',cache:'no-store',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(data),signal:AbortSignal.timeout(13000)})
  if(!response.ok){
   if(response.status===401&&token)clear()
   throw Error(response.status===429?'wait':response.status>=500?'offline':'fail')
  }
  return response.json()
 }
 const button=(label:string,fn:()=>void,primary=false)=>{
  const b=element('button',label,primary?'primary':'item48')
  b.type='button';b.onclick=fn;body.append(b);return b
 }
 function screen(title:string){
  version++;body.replaceChildren();error.textContent=''
  modal.setAttribute('aria-label',title)
  const head=element('div','','head48'),x=element('button','×')
  x.type='button';x.setAttribute('aria-label',tr('close'));x.onclick=()=>modal.close()
  head.append(element('strong',title),x);body.append(head)
  if(mock)body.append(element('small',tr('demo'),'demoNote52'))
  body.onsubmit=e=>e.preventDefault()
 }
 const input=(label:Key,type:string,autocomplete:string,value='')=>{
  const l=element('label',tr(label)),i=element('input')
  i.type=type;i.name=label;i.setAttribute('autocomplete',autocomplete);i.value=value;i.required=true
  l.append(i);body.append(l);return i
 }
 function submit(label:Key,fn:()=>Promise<void>){
  const b=button(tr(label),()=>{},true);b.type='submit'
  body.onsubmit=async e=>{
   e.preventDefault();if(b.disabled)return
   error.textContent='';b.disabled=true
   try{await fn()}catch(err){error.textContent=tr(err instanceof Error&&err.message==='wait'?'wait':err instanceof Error&&err.message==='fail'?'fail':'offline')}
   finally{b.disabled=false}
  }
 }
 function signedIn(result:Login){
  ;({user,token,expires}=result);challenge=''
  clearTimeout(timer);timer=window.setTimeout(clear,Math.max(1,expires-Date.now()))
  paint();window.dispatchEvent(new Event('rider54'))
  if(user.name){fill();profile()}else edit()
 }
 function passkey(enroll:boolean){
  if(!mock&&!browserSupportsWebAuthn())return
  const b=button((mock?'Demo · ':'')+tr(enroll?'addKey':'useKey'),async()=>{
   const n=version
   b.disabled=true;error.textContent=''
   try{
    if(mock){
     if(enroll)error.textContent=tr('simulated')
     else {
      screen(tr('useKey'))
      for(const person of sample)button(person.name,()=>signedIn({user:person,token:'',expires:Date.now()+3600000}))
      button(tr('back'),begin)
     }
    }else if(enroll){
     const {nonce,options}=await call<Challenge<PublicKeyCredentialCreationOptionsJSON>>('register')
     if(n!==version)return
     const response=await startRegistration({optionsJSON:options})
     if(n!==version)return
     await call('enroll',{nonce,response})
     if(n===version)error.textContent=tr('added')
    }else{
     const {nonce,options}=await call<Challenge<PublicKeyCredentialRequestOptionsJSON>>('challenge')
     if(n!==version)return
     const response=await startAuthentication({optionsJSON:options})
     if(n!==version)return
     const result=await call<Login>('authenticate',{nonce,response})
     if(n===version)signedIn(result)
    }
   }catch{if(n===version)error.textContent=tr('keyFail')}
   finally{b.disabled=false}
  })
  body.append(element('small',tr('device')))
  if(enroll&&!mock)button(tr('remove'),async()=>{
   if(!confirm(tr('warning')))return
   try{await call('remove-keys');clear()}catch{error.textContent=tr('offline')}
  })
 }
 function begin(){
  screen(tr('sign'))
  passkey(false)
  if(mock){
   for(const person of sample)button(tr('start')+' · '+person.name,()=>{email=person.email;verify()})
   return
  }
  body.append(element('p',tr('info')))
  const i=input('email','email','email',email);i.maxLength=150
  submit('send',async()=>{
   email=i.value.trim();const n=version
   const reply=await call<{id:string}>('request',{email})
   if(n===version){challenge=reply.id;verify()}
  })
 }
 function verify(){
  screen(tr('verified'))
  body.append(element('p',email),element('small',mock?'Demo · 123456':tr('duration')))
  const code=input('code','text','one-time-code',mock?'123456':'')
  code.pattern='[0-9]{6}';code.inputMode='numeric';code.maxLength=6
  submit('confirm',async()=>{
   const n=version
   if(mock&&code.value!=='123456')throw Error('fail')
   const result=mock?{user:sample.find(x=>x.email===email)!,token:'',expires:Date.now()+3600000}:await call<Login>('verify',{id:challenge,code:code.value})
   if(n!==version)return
   signedIn(result)
  })
  button(tr('back'),begin)
 }
 function edit(){
  if(!user)return
  screen(tr(user.name?'edit':'create'))
  body.append(element('p',user.email))
  const name=input('name','text','name',user.name),phone=input('phone','tel','tel',user.phone)
  name.maxLength=100;phone.maxLength=30
  submit('save',async()=>{
   const n=version
   const result=await call<{user:Person}>('save',{name:name.value,phone:phone.value})
   if(n!==version)return
   user=result.user;fill();paint();profile();window.dispatchEvent(new Event('rider54'))
  })
  logout()
 }
 function logout(){
  button(tr('end'),()=>{
   if(!mock)void call('logout').catch(()=>{})
   clear()
   if(!mock)location.reload()
  })
 }
 function profile(){
  if(!user)return
  screen(tr('account'))
  body.append(element('h2',user.name),element('p',user.email+' · '+user.phone))
  button(tr('fill'),()=>{fill();modal.close();document.querySelector<HTMLAnchorElement>('nav a[href="bookaride.html"]')?.click()},true)
  if(!mock)button(tr('edit'),edit)
  passkey(true)
  body.append(element('h3',tr('rides')))
  const list=element('div','','rideList52');body.append(list)
  const n=version
  const render=(rows:Trip[])=>{
   if(n!==version)return
   if(!rows.length)list.append(element('small',tr('empty')))
   for(const row of rows){
    const item=element('article')
    item.append(element('b',JSON.parse(row.route).join(' → ')),element('small',(Object.hasOwn(copy,row.status)?tr(row.status as Key):row.status)))
    const gps=JSON.parse(row.gps||'[]')||[]
    sky(item,row.pickup,gps[0]||null,false)
    if(row.back)sky(item,row.back,gps.at(-1)||null,true)
    list.append(item)
   }
  }
  if(mock)render([{id:user.id,route:JSON.stringify(user.id==='alex'?['IAH','Houston']:['Houston','Galveston']),pickup:user.id==='alex'?'2027-01-18T09:30':'2027-01-18T21:30',status:'confirmed'}])
  else void call<{trips:Trip[]}>('trips').then(r=>render(r.trips)).catch(()=>{if(n===version)list.textContent=tr('offline')})
  logout()
 }
 function open(){
  if(user&&Date.now()>=expires)clear()
  if(!user)begin();else if(user.name)profile();else edit()
  modal.showModal()
 }
 modal.onclose=()=>{version++;body.replaceChildren();error.textContent=''}
 selector.addEventListener('change',paint)
 buttons.forEach(b=>b.onclick=open)
 booking.addEventListener('reset',()=>setTimeout(fill,0))
 window.addEventListener('pageshow',()=>{if(user&&Date.now()>=expires)clear()})
 paint()
 const club=async(code:string)=>{
  if(mock)return user?.id==='ana'?5:3
  if(!token||!user)return null
  const {balance}=await call<{balance:number|null}>('club',{code})
  return balance
 }
 return {open,club,label:()=>tr('account'),headers:()=>token?{Authorization:'Bearer '+token}:{}}
}
Object.assign(globalThis,{initRider52:init})
