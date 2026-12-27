"use strict";(()=>{function x(e){let r=new Uint8Array(e),c="";for(let g of r)c+=String.fromCharCode(g);return btoa(c).replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,"")}function U(e){let r=e.replace(/-/g,"+").replace(/_/g,"/"),c=(4-r.length%4)%4,n=r.padEnd(r.length+c,"="),g=atob(n),v=new ArrayBuffer(g.length),s=new Uint8Array(v);for(let w=0;w<g.length;w++)s[w]=g.charCodeAt(w);return v}function N(){return Oe.stubThis(globalThis?.PublicKeyCredential!==void 0&&typeof globalThis.PublicKeyCredential=="function")}var Oe={stubThis:e=>e};function Z(e){let{id:r}=e;return{...e,id:U(r),transports:e.transports}}function Q(e){return e==="localhost"||/^((xn--[a-z0-9-]+|[a-z0-9]+(-[a-z0-9]+)*)\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/i.test(e)}var b=class extends Error{constructor({message:r,code:c,cause:n,name:g}){super(r,{cause:n}),Object.defineProperty(this,"code",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.name=g??n.name,this.code=c}};function Re({error:e,options:r}){let{publicKey:c}=r;if(!c)throw Error("options was missing required publicKey property");if(e.name==="AbortError"){if(r.signal instanceof AbortSignal)return new b({message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:e})}else if(e.name==="ConstraintError"){if(c.authenticatorSelection?.requireResidentKey===!0)return new b({message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:e});if(r.mediation==="conditional"&&c.authenticatorSelection?.userVerification==="required")return new b({message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:e});if(c.authenticatorSelection?.userVerification==="required")return new b({message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:e})}else{if(e.name==="InvalidStateError")return new b({message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:e});if(e.name==="NotAllowedError")return new b({message:e.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:e});if(e.name==="NotSupportedError")return c.pubKeyCredParams.filter(g=>g.type==="public-key").length===0?new b({message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:e}):new b({message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:e});if(e.name==="SecurityError"){let n=globalThis.location.hostname;if(Q(n)){if(c.rp.id!==n)return new b({message:`The RP ID "${c.rp.id}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:e})}else return new b({message:`${globalThis.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:e})}else if(e.name==="TypeError"){if(c.user.id.byteLength<1||c.user.id.byteLength>64)return new b({message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:e})}else if(e.name==="UnknownError")return new b({message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:e})}return e}var ue=class{constructor(){Object.defineProperty(this,"controller",{enumerable:!0,configurable:!0,writable:!0,value:void 0})}createNewAbortSignal(){if(this.controller){let c=new Error("Cancelling existing WebAuthn API call for new one");c.name="AbortError",this.controller.abort(c)}let r=new AbortController;return this.controller=r,r.signal}cancelCeremony(){if(this.controller){let r=new Error("Manually cancelling existing WebAuthn API call");r.name="AbortError",this.controller.abort(r),this.controller=void 0}}},X=new ue;var Ne=["cross-platform","platform"];function ee(e){if(e&&!(Ne.indexOf(e)<0))return e}async function Ae(e){!e.optionsJSON&&e.challenge&&(console.warn("startRegistration() was not called correctly. It will try to continue with the provided options, but this call should be refactored to use the expected call structure instead. See https://simplewebauthn.dev/docs/packages/browser#typeerror-cannot-read-properties-of-undefined-reading-challenge for more information."),e={optionsJSON:e});let{optionsJSON:r,useAutoRegister:c=!1}=e;if(!N())throw new Error("WebAuthn is not supported in this browser");let n={...r,challenge:U(r.challenge),user:{...r.user,id:U(r.user.id)},excludeCredentials:r.excludeCredentials?.map(Z)},g={};c&&(g.mediation="conditional"),g.publicKey=n,g.signal=X.createNewAbortSignal();let v;try{v=await navigator.credentials.create(g)}catch(A){throw Re({error:A,options:g})}if(!v)throw new Error("Registration was not completed");let{id:s,rawId:w,response:p,type:d}=v,h;typeof p.getTransports=="function"&&(h=p.getTransports());let o;if(typeof p.getPublicKeyAlgorithm=="function")try{o=p.getPublicKeyAlgorithm()}catch(A){de("getPublicKeyAlgorithm()",A)}let S;if(typeof p.getPublicKey=="function")try{let A=p.getPublicKey();A!==null&&(S=x(A))}catch(A){de("getPublicKey()",A)}let T;if(typeof p.getAuthenticatorData=="function")try{T=x(p.getAuthenticatorData())}catch(A){de("getAuthenticatorData()",A)}return{id:s,rawId:x(w),response:{attestationObject:x(p.attestationObject),clientDataJSON:x(p.clientDataJSON),transports:h,publicKeyAlgorithm:o,publicKey:S,authenticatorData:T},type:d,clientExtensionResults:v.getClientExtensionResults(),authenticatorAttachment:ee(v.authenticatorAttachment)}}function de(e,r){console.warn(`The browser extension that intercepted this WebAuthn API call incorrectly implemented ${e}. You should report this error to them.
`,r)}function Ce(){if(!N())return me.stubThis(new Promise(r=>r(!1)));let e=globalThis.PublicKeyCredential;return e?.isConditionalMediationAvailable===void 0?me.stubThis(new Promise(r=>r(!1))):me.stubThis(e.isConditionalMediationAvailable())}var me={stubThis:e=>e};function Se({error:e,options:r}){let{publicKey:c}=r;if(!c)throw Error("options was missing required publicKey property");if(e.name==="AbortError"){if(r.signal instanceof AbortSignal)return new b({message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:e})}else{if(e.name==="NotAllowedError")return new b({message:e.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:e});if(e.name==="SecurityError"){let n=globalThis.location.hostname;if(Q(n)){if(c.rpId!==n)return new b({message:`The RP ID "${c.rpId}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:e})}else return new b({message:`${globalThis.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:e})}else if(e.name==="UnknownError")return new b({message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:e})}return e}async function Te(e){!e.optionsJSON&&e.challenge&&(console.warn("startAuthentication() was not called correctly. It will try to continue with the provided options, but this call should be refactored to use the expected call structure instead. See https://simplewebauthn.dev/docs/packages/browser#typeerror-cannot-read-properties-of-undefined-reading-challenge for more information."),e={optionsJSON:e});let{optionsJSON:r,useBrowserAutofill:c=!1,verifyBrowserAutofillInput:n=!0}=e;if(!N())throw new Error("WebAuthn is not supported in this browser");let g;r.allowCredentials?.length!==0&&(g=r.allowCredentials?.map(Z));let v={...r,challenge:U(r.challenge),allowCredentials:g},s={};if(c){if(!await Ce())throw Error("Browser does not support WebAuthn autofill");if(document.querySelectorAll("input[autocomplete$='webauthn']").length<1&&n)throw Error('No <input> with "webauthn" as the only or last value in its `autocomplete` attribute was detected');s.mediation="conditional",v.allowCredentials=[]}s.publicKey=v,s.signal=X.createNewAbortSignal();let w;try{w=await navigator.credentials.get(s)}catch(T){throw Se({error:T,options:s})}if(!w)throw new Error("Authentication was not completed");let{id:p,rawId:d,response:h,type:o}=w,S;return h.userHandle&&(S=x(h.userHandle)),{id:p,rawId:x(d),response:{authenticatorData:x(h.authenticatorData),clientDataJSON:x(h.clientDataJSON),signature:x(h.signature),userHandle:S},type:o,clientExtensionResults:w.getClientExtensionResults(),authenticatorAttachment:ee(w.authenticatorAttachment)}}var Pe={useKey:"Entrar con passkey|Sign in with a passkey|Connexion par cl\xE9 d\u2019acc\xE8s|Entrar com chave de acesso|Mit Passkey anmelden",addKey:"Crear passkey|Create a passkey|Cr\xE9er une cl\xE9 d\u2019acc\xE8s|Criar chave de acesso|Passkey erstellen",device:"Face ID, Touch ID, huella o PIN seg\xFAn tu dispositivo.|Face ID, Touch ID, fingerprint or PIN, depending on your device.|Face ID, Touch ID, empreinte ou PIN selon votre appareil.|Face ID, Touch ID, digital ou PIN conforme o dispositivo.|Je nach Ger\xE4t Face ID, Touch ID, Fingerabdruck oder PIN.",added:"Passkey creada.|Passkey created.|Cl\xE9 cr\xE9\xE9e.|Chave criada.|Passkey erstellt.",simulated:"Simulaci\xF3n completada. No se guard\xF3 ninguna clave.|Simulation only. No key saved.|Simulation sans enregistrement.|Simula\xE7\xE3o sem salvar a chave.|Simulation ohne Speicherung.",keyFail:"No se complet\xF3. Reintenta o usa el correo.|Try again or use email.|R\xE9essayez ou utilisez votre e-mail.|Tente novamente ou use o e-mail.|Erneut versuchen oder E-Mail nutzen.",remove:"Revocar todas las passkeys|Revoke all passkeys|R\xE9voquer toutes les cl\xE9s|Revogar todas as chaves|Alle Passkeys widerrufen",warning:"\xBFRevocar todas las passkeys y cerrar todas las sesiones? Para volver necesitas tu correo.|Revoke all keys and sessions? Email will be required.|R\xE9voquer les cl\xE9s et sessions ? E-mail requis.|Revogar chaves e sess\xF5es? Exige e-mail.|Alle Passkeys und Sitzungen widerrufen? E-Mail erforderlich.",account:"Mi cuenta|My account|Mon compte|Minha conta|Mein Konto",sign:"Iniciar sesi\xF3n o crear cuenta|Sign in or create account|Connexion ou inscription|Entrar ou criar conta|Anmelden oder registrieren",email:"Correo electr\xF3nico|Email|E-mail|E-mail|E-Mail",code:"C\xF3digo de 6 d\xEDgitos|6-digit code|Code \xE0 6 chiffres|C\xF3digo de 6 d\xEDgitos|6-stelliger Code",send:"Enviar c\xF3digo|Send code|Envoyer le code|Enviar c\xF3digo|Code senden",confirm:"Verificar c\xF3digo|Verify code|V\xE9rifier le code|Verificar c\xF3digo|Code best\xE4tigen",verified:"Confirma tu correo|Check your email|V\xE9rifiez votre e-mail|Confira seu e-mail|E-Mail best\xE4tigen",info:"Recibir\xE1s un c\xF3digo de un solo uso. Si eres nuevo, se crear\xE1 tu cuenta al verificarlo.|We\u2019ll email a one-time code. New accounts are created when you verify it.|Un code \xE0 usage unique vous sera envoy\xE9. La v\xE9rification cr\xE9e votre compte si n\xE9cessaire.|Enviaremos um c\xF3digo de uso \xFAnico. A verifica\xE7\xE3o cria sua conta se necess\xE1rio.|Ein Einmalcode kommt per E-Mail. Nach Best\xE4tigung wird bei Bedarf ein Konto erstellt.",demo:"Demostraci\xF3n con datos ficticios. No se enviar\xE1n correos.|Demo with sample data. No emails will be sent.|D\xE9mo avec donn\xE9es fictives. Aucun envoi.|Demonstra\xE7\xE3o com dados fict\xEDcios. Sem envio de e-mails.|Demo mit Beispieldaten. Keine E-Mails.",start:"Probar con una cuenta de ejemplo|Try a sample account|Tester un compte fictif|Testar conta de exemplo|Demokonto testen",back:"Cambiar correo|Change email|Changer d\u2019adresse|Trocar e-mail|E-Mail \xE4ndern",name:"Nombre y apellido|Full name|Nom complet|Nome completo|Vor- und Nachname",phone:"Tel\xE9fono|Phone|T\xE9l\xE9phone|Telefone|Telefon",save:"Guardar perfil|Save profile|Enregistrer|Salvar perfil|Profil speichern",edit:"Editar perfil|Edit profile|Modifier le profil|Editar perfil|Profil bearbeiten",create:"Completa tu perfil|Complete your profile|Compl\xE9tez votre profil|Complete seu perfil|Profil vervollst\xE4ndigen",fill:"Usar mis datos para reservar|Book with my details|R\xE9server avec mes coordonn\xE9es|Reservar com meus dados|Mit meinen Daten buchen",rides:"Mis viajes|My rides|Mes trajets|Minhas viagens|Meine Fahrten",empty:"Aqu\xED ver\xE1s las reservas que hagas con esta cuenta.|Bookings made with this account will appear here.|Vos r\xE9servations avec ce compte appara\xEEtront ici.|Suas reservas com esta conta aparecer\xE3o aqui.|Buchungen mit diesem Konto erscheinen hier.",close:"Cerrar|Close|Fermer|Fechar|Schlie\xDFen",end:"Cerrar sesi\xF3n|Sign out|D\xE9connexion|Sair|Abmelden",fail:"No se pudo completar. Revisa los datos o solicita otro c\xF3digo.|Check your details or request a new code.|V\xE9rifiez vos donn\xE9es ou demandez un nouveau code.|Confira os dados ou solicite outro c\xF3digo.|Daten pr\xFCfen oder neuen Code anfordern.",wait:"Demasiados intentos. Espera unos minutos.|Too many attempts. Wait a few minutes.|Trop de tentatives. Patientez.|Muitas tentativas. Aguarde.|Zu viele Versuche. Bitte warten.",offline:"Acceso temporalmente no disponible. Puedes reservar como invitado.|Sign-in unavailable. You may book as a guest.|Connexion indisponible. R\xE9servation en invit\xE9 possible.|Acesso indispon\xEDvel. Reserve como visitante.|Anmeldung nicht verf\xFCgbar. Gastbuchung m\xF6glich.",duration:"El c\xF3digo vence en 10 minutos.|The code expires in 10 minutes.|Code valable 10 minutes.|V\xE1lido por 10 minutos.|Code 10 Minuten g\xFCltig.",pending:"Pendiente|Pending|En attente|Pendente|Ausstehend",awaiting_payment:"Por pagar|Awaiting payment|\xC0 payer|A pagar|Zahlung offen",confirmed:"Confirmado|Confirmed|Confirm\xE9|Confirmado|Best\xE4tigt",cancelled:"Cancelado|Cancelled|Annul\xE9|Cancelado|Storniert"},l=(e,r="",c="")=>{let n=document.createElement(e);return n.textContent=r,n.className=c,n};function De(e,r){let c=document.getElementById("language"),n=t=>Pe[t].split("|")[Math.max(0,["es","en","fr","pt","de"].indexOf(c.value))],g=document.getElementById("form"),v=t=>g.elements.namedItem(t),s=!e,w=[{id:"alex",name:"Alex Morgan",email:"alex@example.com",phone:"+17135550120"},{id:"ana",name:"Ana D\xEDaz",email:"ana@example.com",phone:"+17135550121"}],p=l("dialog","","sheet48");p.id="account52";let d=l("form"),h=l("p","","accountError52");h.setAttribute("role","status"),p.append(d,h),document.body.append(p);let o=null,S="",T=0,A="",D="",m=0,W,pe=document.querySelectorAll("[data-account52]"),O=globalThis.RideSuite,k=t=>t.split("|")[Math.max(0,["es","en","fr","pt","de"].indexOf(c.value))],fe=()=>k("Foto o avatar|Photo or avatar|Photo ou avatar|Foto ou avatar|Foto oder Avatar"),z=()=>o?O.face65(o.avatar||"",o.name,s?o.id:""):null;function he(){if(!o)return;let t=o;B(fe());let a=m,i=t.avatar||"",u=0,y=l("div","","preview65"),f=l("div","","grid65");d.append(y,f);let R=l("input");R.type="file",R.accept="image/jpeg,image/png,image/webp,image/heic,image/heif",R.hidden=!0,d.append(R),C(k("Subir foto|Upload photo|Choisir une photo|Enviar foto|Foto hochladen"),()=>R.click()).classList.add("upload65");let xe=l("small",k(s?"Solo en este navegador de prueba. Usa una imagen ficticia.|Local demo only. Use a sample image.|D\xE9mo locale. Image fictive uniquement.|Demonstra\xE7\xE3o local. Use uma imagem fict\xEDcia.|Lokale Demo. Nur Testbilder.":"Tu conductor podr\xE1 ver tu imagen en tus reservas y en Clientes.|Your driver can see your image in reservations and Customers.|Votre chauffeur verra votre image dans les r\xE9servations et les clients.|O motorista ver\xE1 sua imagem nas reservas e em Clientes.|Der Fahrer sieht dein Bild bei Buchungen und Kunden."));d.append(xe);let ve=l("div","","buttons65");d.append(ve);let Ie=C(k("Volver|Back|Retour|Voltar|Zur\xFCck"),V),we=C(k("Quitar|Remove|Retirer|Remover|Entfernen"),()=>Y(""));ve.append(Ie,we);let J=C(n("save"),async()=>{if(!(!o||a!==m)){d.inert=!0,J.disabled=!0;try{if(s){let E="dagmar.demo.avatar65."+t.id;i?localStorage.setItem(E,i):localStorage.removeItem(E)}else await P("avatar",{value:i});if(t!==o||a!==m)return;t.avatar=i,s&&O.updateFaces65(t.id),_(),V(),window.dispatchEvent(new Event("rider54"))}catch{a===m&&(h.textContent=n("fail"))}finally{d.inert=!1,J.disabled=!1}}},!0);function Y(E){u++,i=E,h.textContent="";let K=Number(E.slice(4));y.replaceChildren(O.face65(E,t.name),l("b",E.startsWith("art:")?O.names65[K]:t.name)),Array.from(f.children).forEach((I,L)=>I.setAttribute("aria-pressed",String(E==="art:"+L))),we.disabled=!i,J.disabled=i===(t.avatar||"")}O.names65.forEach((E,K)=>{let I=l("button");I.type="button",I.title=E,I.setAttribute("aria-label",E),I.append(O.face65("art:"+K,E)),I.onclick=()=>Y("art:"+K),f.append(I)}),R.onchange=async()=>{let E=R.files?.[0];if(R.value="",!E)return;let K=++u;J.disabled=!0;let I=URL.createObjectURL(E);try{if(!/^image\/(jpeg|png|webp|heic|heif)$/.test(E.type)||E.size>12582912)throw Error();let L=new Image;if(L.src=I,await L.decode(),K!==u||a!==m)return;let se=L.naturalWidth,ce=L.naturalHeight,q=Math.min(se,ce);if(!q||se*ce>5e7)throw Error();let le=l("canvas");le.width=le.height=96;let H=le.getContext("2d");H.fillStyle="#0a2638",H.fillRect(0,0,96,96),H.imageSmoothingQuality="high",H.drawImage(L,(se-q)/2,(ce-q)/2,q,q,0,0,96,96);let $=H.getImageData(0,0,96,96).data,Ee="";for(let G=0;G<$.length;G+=4)Ee+=String.fromCharCode($[G],$[G+1],$[G+2]);Y("rgb:"+btoa(Ee))}catch{K===u&&a===m&&(J.disabled=i===(t.avatar||""),h.textContent=k("Usa una imagen compatible de hasta 12 MB, por ejemplo JPG o PNG.|Use a supported image up to 12 MB, such as JPG or PNG.|Utilisez une image JPG ou PNG de 12 Mo maximum.|Use uma imagem JPG ou PNG de at\xE9 12 MB.|JPG oder PNG bis 12 MB verwenden."))}finally{URL.revokeObjectURL(I)}},Y(i),p.scrollTop=0}let _=()=>pe.forEach(t=>{t.textContent=o?.name?n("account")+" \xB7 "+o.name.split(" ")[0]:n("sign"),o&&t.prepend(z())}),F=()=>{if(o){for(let[t,a]of Object.entries({client:o.name,email:o.email,phone:o.phone}))v(t).value=a,v(t).dispatchEvent(new Event("input",{bubbles:!0}));v("email").readOnly=!0}},M=()=>{if(s)try{sessionStorage.removeItem("rider65")}catch{}o=null,S="",T=0,A="",D="",m++,clearTimeout(W),v("email").readOnly=!1;for(let t of["client","phone","email"])v(t).value="",v(t).setCustomValidity("");p.close(),d.replaceChildren(),_(),window.dispatchEvent(new Event("rider54"))};async function P(t,a={}){let i=await fetch(e+"/rider/"+t,{method:"POST",keepalive:t==="logout",cache:"no-store",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",headers:{"Content-Type":"application/json",...S?{Authorization:"Bearer "+S}:{}},body:JSON.stringify(a),signal:AbortSignal.timeout(13e3)});if(!i.ok)throw i.status===401&&S&&M(),Error(i.status===429?"wait":i.status>=500?"offline":"fail");return i.json()}let C=(t,a,i=!1)=>{let u=l("button",t,i?"primary":"item48");return u.type="button",u.onclick=a,d.append(u),u};function B(t){m++,d.replaceChildren(),h.textContent="",p.setAttribute("aria-label",t);let a=l("div","","head48"),i=l("button","\xD7");i.type="button",i.setAttribute("aria-label",n("close")),i.onclick=()=>p.close(),a.append(l("strong",t),i),d.append(a),s&&d.append(l("small",n("demo"),"demoNote52")),d.onsubmit=u=>u.preventDefault()}let j=(t,a,i,u="")=>{let y=l("label",n(t)),f=l("input");return f.type=a,f.name=t,f.setAttribute("autocomplete",i),f.value=u,f.required=!0,y.append(f),d.append(y),f};function te(t,a){let i=C(n(t),()=>{},!0);i.type="submit",d.onsubmit=async u=>{if(u.preventDefault(),!i.disabled){h.textContent="",i.disabled=!0;try{await a()}catch(y){h.textContent=n(y instanceof Error&&y.message==="wait"?"wait":y instanceof Error&&y.message==="fail"?"fail":"offline")}finally{i.disabled=!1}}}}function ne(t){if({user:o,token:S,expires:T}=t,A="",s){o.avatar=O.demoFace65(o.id);try{sessionStorage.setItem("rider65",JSON.stringify({id:o.id,expires:T}))}catch{}}clearTimeout(W),W=window.setTimeout(M,Math.max(1,T-Date.now())),_(),window.dispatchEvent(new Event("rider54")),o.name?(F(),V()):ie()}function ge(t){if(!s&&!N())return;let a=C((s?"Demo \xB7 ":"")+n(t?"addKey":"useKey"),async()=>{let i=m;a.disabled=!0,h.textContent="";try{if(s)if(t)h.textContent=n("simulated");else{B(n("useKey"));for(let u of w)C(u.name,()=>ne({user:u,token:"",expires:Date.now()+36e5}));C(n("back"),oe)}else if(t){let{nonce:u,options:y}=await P("register");if(i!==m)return;let f=await Ae({optionsJSON:y});if(i!==m)return;await P("enroll",{nonce:u,response:f}),i===m&&(h.textContent=n("added"))}else{let{nonce:u,options:y}=await P("challenge");if(i!==m)return;let f=await Te({optionsJSON:y});if(i!==m)return;let R=await P("authenticate",{nonce:u,response:f});i===m&&ne(R)}}catch{i===m&&(h.textContent=n("keyFail"))}finally{a.disabled=!1}});d.append(l("small",n("device"))),t&&!s&&C(n("remove"),async()=>{if(confirm(n("warning")))try{await P("remove-keys"),M()}catch{h.textContent=n("offline")}})}function oe(){if(B(n("sign")),ge(!1),s){for(let a of w)C(n("start")+" \xB7 "+a.name,()=>{D=a.email,be()});return}d.append(l("p",n("info")));let t=j("email","email","email",D);t.maxLength=150,te("send",async()=>{D=t.value.trim();let a=m,i=await P("request",{email:D});a===m&&(A=i.id,be())})}function be(){B(n("verified")),d.append(l("p",D),l("small",s?"Demo \xB7 123456":n("duration")));let t=j("code","text","one-time-code",s?"123456":"");t.pattern="[0-9]{6}",t.inputMode="numeric",t.maxLength=6,te("confirm",async()=>{let a=m;if(s&&t.value!=="123456")throw Error("fail");let i=s?{user:w.find(u=>u.email===D),token:"",expires:Date.now()+36e5}:await P("verify",{id:A,code:t.value});a===m&&ne(i)}),C(n("back"),oe)}function ie(){if(!o)return;B(n(o.name?"edit":"create")),d.append(l("p",o.email));let t=j("name","text","name",o.name),a=j("phone","tel","tel",o.phone);t.maxLength=100,a.maxLength=30,te("save",async()=>{let i=m,u=await P("save",{name:t.value,phone:a.value});i===m&&(o={...u.user,avatar:o?.avatar},F(),_(),V(),window.dispatchEvent(new Event("rider54")))}),ye()}function ye(){C(n("end"),()=>{s||P("logout").catch(()=>{}),M(),s||location.reload()})}function V(){if(!o)return;B(n("account"));let t=C(fe(),he);t.className="editFace65",t.prepend(z()),p.scrollTop=0,d.append(l("h2",o.name),l("p",o.email+" \xB7 "+o.phone)),C(n("fill"),()=>{F(),p.close(),document.querySelector('nav a[href="bookaride.html"]')?.click()},!0),s||C(n("edit"),ie),ge(!0),d.append(l("h3",n("rides")));let a=l("div","","rideList52");d.append(a);let i=m,u=y=>{if(i===m){y.length||a.append(l("small",n("empty")));for(let f of y){let R=l("article");o&&R.append(z()),R.append(l("b",JSON.parse(f.route).join(" \u2192 ")),l("small",Object.hasOwn(Pe,f.status)?n(f.status):f.status));let ae=JSON.parse(f.gps||"[]")||[];r(R,f.pickup,ae[0]||null,!1),f.back&&r(R,f.back,ae.at(-1)||null,!0),a.append(R)}}};s?u([{id:o.id,route:JSON.stringify(o.id==="alex"?["IAH","Houston"]:["Houston","Galveston"]),pickup:o.id==="alex"?"2027-01-18T09:30":"2027-01-18T21:30",status:"confirmed"}]):P("trips").then(y=>u(y.trips)).catch(()=>{i===m&&(a.textContent=n("offline"))}),ye()}function re(){o&&Date.now()>=T&&M(),o?o.name?V():ie():oe(),p.showModal()}if(p.onclose=()=>{m++,d.replaceChildren(),h.textContent=""},c.addEventListener("change",_),pe.forEach(t=>t.onclick=re),g.addEventListener("reset",()=>setTimeout(F,0)),window.addEventListener("pageshow",()=>{o&&Date.now()>=T&&M()}),s)try{let t=JSON.parse(sessionStorage.getItem("rider65")||"null"),a=w.find(i=>i.id===t?.id);a&&t.expires>Date.now()&&(o=a,o.avatar=O.demoFace65(a.id),T=t.expires,W=window.setTimeout(M,T-Date.now()),F())}catch{}return window.addEventListener("storage",t=>{s&&o&&t.key==="dagmar.demo.avatar65."+o.id&&(o.avatar=O.demoFace65(o.id),_())}),_(),{open:re,club:async t=>{if(s)return o?.id==="ana"?5:3;if(!S||!o)return null;let{balance:a}=await P("club",{code:t});return a},portrait:z,demoId:()=>s?o?.id:void 0,picture:()=>{if(!o){re();return}he(),p.showModal()},label:()=>n("account"),headers:()=>S?{Authorization:"Bearer "+S}:{}}}Object.assign(globalThis,{initRider52:De});})();

;
'use strict'
const $=(id       )=>document.getElementById(id)           , F=$('form').elements                                                                , pages=['home','ride','club','pay','contact']
const paths={
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
 ride:'M3 17h18v-6l-3-6H6l-3 6Zm0-6h18M5 17v3m14-3v3M6 14h2m8 0h2',
 club:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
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

const links50={home:'home.html',ride:'bookaride.html',club:'home.html#club',pay:'paymentmethods.html',contact:'contactus.html'}
const titles50={home:'Home',ride:'Book a Ride',club:'Dagmar Club',pay:'Payment Methods',contact:'Contact Us'}
const tr54=(s       )=>s.split('|')[Math.max(0,['es','en','fr','pt','de'].indexOf(current))]
let clubRender54=0
function mount54(){
 if(!document.createElement('dialog').showModal||$('agendaSheet54'))return
 const club=make('section',document.querySelector             ('main'));club.id='club';club.hidden=true
 const sheet=make('dialog',document.body);sheet.id='agendaSheet54';sheet.className='sheet48'
 const head=make('div',sheet);head.className='head48'
 make('strong',head).id='agendaTitle54'
 const close=make('button',head,'×',()=>sheet.close());close.id='agendaClose54'
 const bay=make('div',sheet);bay.id='bay59';bay.setAttribute('aria-hidden','true')
 bay.innerHTML=`<svg viewBox="0 0 420 122" preserveAspectRatio="xMidYMid slice">
 <defs>
 <linearGradient id="sky59" x2="0" y2="1"><stop stop-color="#101838"/><stop offset=".6" stop-color="#5d568e"/><stop offset="1" stop-color="#faa781"/></linearGradient>
 <radialGradient id="sun59"><stop stop-color="#ffd47f"/><stop offset="1" stop-color="#fb8976" stop-opacity="0"/></radialGradient>
 <linearGradient id="sea59" x2="0" y2="1"><stop stop-color="#26899c"/><stop offset="1" stop-color="#062544"/></linearGradient>
 <pattern id="windows59" patternUnits="userSpaceOnUse" width="7" height="6"><rect width="3.8" height="2.4" fill="#b6fbff"/></pattern>
 <pattern id="deck59" patternUnits="userSpaceOnUse" width="6" height="5"><rect width="4" height="3" rx=".7" fill="#0f4162"/></pattern>
 </defs>
 <rect width="420" height="122" fill="url(#sky59)"/>
 <ellipse cx="306" cy="76" rx="180" ry="87" fill="url(#sun59)"/>
 <circle cx="304" cy="63" r="25" fill="#ffe6a3"/>
 <path d="M0 89V64H23V44H40V76H65V53H89V69H120V38H136V69H151V50H164V35H175V75H208V60H222V42H237V76H252V64H270V84H420V98H0Z" fill="#302f5a"/>
 <path d="M145 89V59H166V78H180V34L196 23V79H205V48H218V86H238V68H253V89Z" fill="#102846"/>
 <path d="M181 76V36L193 28V76ZM207 52H216V81H207Z" fill="url(#windows59)" opacity=".54"/>
 <g fill="#fffadd" class="stars59"><circle cx="26" cy="22" r="1.2"/><circle cx="150" cy="17" r="1.4"/><circle cx="208" cy="14" r="1"/><circle cx="289" cy="21" r="1.4"/><circle cx="395" cy="24" r="1"/></g>
 <g class="venue59">
 <path class="beam59" d="M59 78L0 -8H45L65 78Z" fill="#87fbff" opacity=".47"/>
 <path class="beam59 second59" d="M132 76L154 -5H205L137 76Z" fill="#ffbbef" opacity=".46"/>
 <path d="M14 98L23 57Q93 7 164 57L175 98Z" fill="#0a1936"/>
 <path d="M22 58Q94 8 165 58M27 66Q93 20 160 66" fill="none" stroke="#91fbeb" stroke-width="2"/>
 <path d="M38 95V65Q95 29 151 65V95Z" fill="#293068"/>
 <g stroke-width="5" stroke-linecap="round">${Array.from({length:13},(_,i)=>'<path class="bar59" style="animation-delay:-'+((i*7)%13)/10+'s" stroke="'+(i%3?'#57ffdf':'#ffbcde')+'" d="M'+(46+i*8)+' 84v-'+(12+Math.round(14*Math.sin(i*Math.PI/12)))+'"/>').join('')}</g>
 <path d="M0 96V79L34 86L53 80L85 88L107 83L135 88L175 77L213 91V98Z" fill="#091e38"/>
 </g>
 <rect y="93" width="420" height="30" fill="url(#sea59)"/>
 <g class="ship59">
 <g stroke-width="1.5" stroke="#e0f6ff" fill="none"><path d="M278 64V39M272 46H284M334 62V50"/></g>
 <path d="M306 64L300 48H317L323 64" fill="#fb775d"/><path d="M300 48H317L319 53H302Z" fill="#0b2948"/>
 <path d="M229 83L238 72H249V63H266V55H292V61H340L345 67H359L365 74H378V86Z" fill="#eefaff"/>
 <path d="M246 72H360L367 81H241ZM255 64H339L343 70H255ZM269 57H289V61H269Z" fill="url(#deck59)"/>
 <path d="M221 81H393L370 98H237Z" fill="#08213b"/><path d="M225 85H385L381 88H228Z" fill="#43e8cf"/>
 <path d="M245 92H368" stroke="#ffe2aa" stroke-width="2" stroke-dasharray="3 5"/>
 </g>
 <g class="water59" stroke-linecap="round" fill="none"><path d="M-20 104h62m18 6h39m29-11h46m18 12h60m-34-11h59m11 6h89m18-7h42M0 118h91m66-1h33m177-2h67" stroke="#6be8e6" opacity=".65"/><path d="M269 111h40m-27 6h56m-38-16h60" stroke="#ffc58e" stroke-width="2"/></g>
 </svg>`
 const section=$('agenda')
 sheet.append(section);section.hidden=false
 const dates=make('div',sheet);dates.id='agendaQuick54'
 section.prepend(dates)
 const trigger=make('button',$('ride'),'',openAgenda54);trigger.id='events54';trigger.setAttribute('aria-haspopup','dialog')
 $('ride').insertBefore(trigger,$('form'))
 const filters=make('details',sheet);filters.className='fold45'
 make('summary',filters).id='agendaSearch54'
 const pair=section.querySelector('.pair')
 filters.append(pair,$('discover'),$('liveInfo'))
 dates.after(filters)
 section.append(...Array.from(section.querySelectorAll(':scope > details')).filter(node=>node!==filters))
 sheet.addEventListener('click',e=>{if(e.target===sheet){const b=sheet.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)sheet.close()}})
 for(const i of [F.time,F.returnAt])i.addEventListener('input',agendaLabel54)
 window.addEventListener('rider54',()=>{if(!club.hidden)void showClub54()})
}
function agendaLabel54(){
 if(typeof matchMedia!=='function'||!document.querySelector('#events54'))return
 const b=$('events54')
 b.innerHTML=icon('agenda')
 make('span',b,tr54('Eventos y cruceros|Events & cruises|Événements et croisières|Eventos e cruzeiros|Events und Kreuzfahrten'))
 make('small',b,(F.time.value.slice(0,10)||tr54('Hoy|Today|Aujourd’hui|Hoje|Heute'))+'  ›')
 $('agendaClose54').setAttribute('aria-label',tr54('Cerrar|Close|Fermer|Fechar|Schließen'))
 $('agendaSearch54').textContent=tr54('Buscar por nombre, ciudad o fecha|Search by name, city or date|Nom, ville ou date|Nome, cidade ou data|Name, Ort oder Datum')
}
function openAgenda54(){
 const sheet=$('agendaSheet54')
 if(!sheet?.showModal)return
 const today=houston(Date.now()).slice(0,10),pickup=F.time.value.slice(0,10),back=F.returnAt.value.slice(0,10)
 const quick=$('agendaQuick54');quick.replaceChildren()
 const choose=(day       )=>{
  $('eventDay').value=day;filter='all';limit=6;foundEvents=[];liveSearch++
  $('lookup').value=$('city').value=$('liveInfo').textContent=''
  agenda()
 }
 const days=[[tr54('Hoy|Today|Aujourd’hui|Hoje|Heute'),today]]
 if(pickup&&pickup!==today)days.push([tr54('Recogida|Pickup|Départ|Embarque|Abholung'),pickup])
 if(back&&back!==today&&back!==pickup)days.push([t('return'),back])
 days.push([tr54('Próximos|Upcoming|À venir|Próximos|Demnächst'),''])
 for(const [name,day] of days)make('button',quick,name,()=>choose(day)).dataset.day=day
 choose(pickup||today)
 const search=$('agendaSearch54').parentElement                      
 search.open=false
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
async function showClub54(){
 const club=$('club'),revision=++clubRender54
 if(!club?.replaceChildren||!document.querySelector('#agendaSheet54'))return
 club.replaceChildren()
 const title=make('div',club);title.className='clubHead54'
 make('h1',title,'Dagmar Club')
 const ui=globalThis.riderUI52
 make('button',title,ui?.label()||tr54('Mi cuenta|My account|Mon compte|Minha conta|Mein Konto'),()=>globalThis.riderUI52?.open())
 const card=make('div',club);card.className='pass54'
 const head=make('div',card);head.className='clubHead54'
 make('b',head,'DAGMAR   /   CLUB')
 make('small',head,config.api?'HOUSTON · TX':'DEMO')
 const photo=ui?.portrait?.()
 if(photo){
  const edit=make('button',head,'',()=>ui.picture());edit.className='clubAvatar65';edit.append(photo)
  edit.setAttribute('aria-label',tr54('Cambiar foto o avatar|Change photo or avatar|Modifier la photo|Alterar foto|Bild ändern'))
 }
 const amount=make('strong',card,'…')
 const progress=make('div',card);progress.className='progress54'
 const note=make('span',card);note.setAttribute('role','status')
 const link=make('a',club,tr54('Reservar un viaje|Book a ride|Réserver un trajet|Reservar viagem|Fahrt buchen')+'   →');link.className='primary';link.href='bookaride.html'
 const earn=make('div',club);earn.className='earn54'
 for(const [num,what] of [['+1',tr54('Por viaje completado y pagado|Per completed paid ride|Par trajet effectué et payé|Por viagem concluída e paga|Pro abgeschlossener bezahlter Fahrt')],['$5',tr54('De descuento con 5 puntos en tarifas elegibles|Off eligible fares with 5 points|De remise avec 5 points sur tarifs éligibles|De desconto com 5 pontos em tarifas elegíveis|Rabatt mit 5 Punkten auf berechtigte Fahrten')]]){
  const cell=make('div',earn);make('strong',cell,num);make('span',cell,what)
 }
 const rules=make('details',club);rules.className='fold45'
 make('summary',rules,tr54('Cómo funciona Club|How Club works|Fonctionnement du Club|Como funciona o Club|So funktioniert Club'))
 make('p',rules,t('loyal44'))
 if(config.api)make('button',rules,t('member44'),()=>{
  const code=rules.querySelector('code')
  if(code)code.remove();else make('code',rules,$('club44').value)
 })
 rules.ontoggle=()=>{if(!rules.open)rules.querySelector('code')?.remove()}
 let balance            =null
 try{
  balance=await ui?.club($('club44').value)
  if(revision!==clubRender54)return
  if(balance==null){amount.textContent='—';note.textContent=ui?.headers().Authorization?tr54('Revisa tu perfil y tu código de lealtad en la reserva.|Check your profile and rewards code in the booking form.|Vérifiez votre profil et votre code de fidélité.|Verifique seu perfil e código de fidelidade.|Profil und Treuecode prüfen.'):tr54('Entra en tu cuenta para consultar tus puntos.|Sign in to see your points.|Connectez-vous pour voir vos points.|Entre para ver seus pontos.|Anmelden, um Punkte zu sehen.');return}
  amount.textContent=balance+' '+tr54('puntos|points|points|pontos|Punkte')
  for(let i=0;i<5;i++)make('i',progress).className=i<balance?'lit54':''
  note.textContent=balance>=5?tr54('Descuento disponible en tarifas elegibles|Discount available on eligible fares|Réduction sur tarifs éligibles|Desconto em tarifas elegíveis|Rabatt auf berechtigte Fahrten'):balance+' / 5   ·   '+tr54('Próxima recompensa|Next reward|Prochaine récompense|Próxima recompensa|Nächste Prämie')+'   $5'
 }catch{amount.textContent='—';note.textContent=tr54('Saldo no disponible|Balance unavailable|Solde indisponible|Saldo indisponível|Punktestand nicht verfügbar')}
}
// Approximate road approaches based on OpenStreetMap contributors. Verify curb access on the day of travel.
const hubs61=[
 {short:'IAH',name:'George Bush Intercontinental',url:'https://www.fly2houston.com/iah/ground-transportation/pick-up-drop-off/',stops:[
  {code:'A',xy:[-95.35000,29.98735]},{code:'B',xy:[-95.34562,29.98732]},{code:'C',xy:[-95.33893,29.98743]},{code:'D',xy:[-95.33399,29.98746]},{code:'E',xy:[-95.33352,29.98601]}]},
 {short:'HOU',name:'William P. Hobby',url:'https://www.fly2houston.com/hou/ground-transportation/pick-up-drop-off/',stops:[{code:'HOU',xy:[-95.27687,29.65446]}]},
 {short:'Galveston',name:'Port of Galveston',url:'https://portofgalveston.com/cruise-parking/explore-the-port/',stops:[
  {code:'10',xy:[-94.78292,29.31492]},{code:'16',xy:[-94.78785,29.31084]},{code:'25',xy:[-94.79600,29.30796]},{code:'28',xy:[-94.79974,29.30736]}]}
]
function hubIndex61(name       ){
 if(/\bIAH\b|george bush|intercontinental/i.test(name))return 0
 if(/\bHOU\b|william p\.? hobby|hobby airport/i.test(name))return 1
 if(/port of galveston|puerto de galveston|galveston.*cruise|galveston.*terminal/i.test(name))return 2
 return -1
}
function stop61(h       ,n       ,pickup        ){
 const hub=hubs61[h],stop=hub.stops[n],code=stop.code
 const international=pickup&&code==='D'
 const title=h===1?tr54('Terminal principal|Main terminal|Terminal principal|Terminal principal|Hauptterminal'):'Terminal '+code
 const street=h===2?({10:'1402',16:'1602',25:'2502',28:'2702'}[code]+' Harborside Dr'):''
 const info=h===2?street:international?tr54('Llegadas internacionales por la E|International arrivals via E|Arrivées internationales via E|Chegadas internacionais pela E|Internationale Ankunft über E'):h===1?(pickup?tr54('Llegadas · Nivel 1|Arrivals · Level 1|Arrivées · Niveau 1|Chegadas · Nível 1|Ankunft · Ebene 1'):tr54('Salidas · Nivel 2|Departures · Level 2|Départs · Niveau 2|Partidas · Nível 2|Abflug · Ebene 2')):pickup?tr54('Llegadas|Arrivals|Arrivées|Chegadas|Ankunft'):tr54('Salidas|Departures|Départs|Partidas|Abflug')
 const value=h===2?hub.name+' · '+title+' · '+street+', Galveston, TX':h===1?'HOU · William P. Hobby · '+title+' · '+info:'IAH · '+title+(international?' → E · '+info:'')+' · Houston, TX'
 const xy=international?hub.stops[4].xy:stop.xy
 return {title,value,info,xy:[...xy],meta:{estimated:true,provider:hub.short+' · '+title,terminal61:code,hub61:h}}
}
function terminals61(h       ,index       ,fromHome=false){
 const modal=make('dialog',document.body);modal.className='sheet48 terminals61'
 modal.setAttribute('aria-label',tr54('Elegir terminal|Choose terminal|Choisir un terminal|Escolha o terminal|Terminal auswählen'))
 const header=make('div',modal);header.className='head48'
 const title=make('strong',header)
 const close=make('button',header,'×',()=>modal.close());close.setAttribute('aria-label',tr54('Cerrar|Close|Fermer|Fechar|Schließen'))
 const side=make('div',modal);side.className='side61';side.hidden=!fromHome
 const tabs=make('div',modal);tabs.className='hubs61'
 const label=make('div',modal);label.className='label61'
 const list=make('div',modal);list.className='stops61'
 const hint=make('small',modal)
 const source=make('a',modal,tr54('Información oficial|Official information|Informations officielles|Informações oficiais|Offizielle Hinweise')+' ↗')
 source.target='_blank';source.rel='noopener noreferrer'
 const map=make('a',modal,'© OpenStreetMap');map.href='https://www.openstreetmap.org/copyright';map.target='_blank';map.rel='noopener noreferrer'
 function apply(n       ){
  if(step===2&&$('reserve').disabled)return
  const [a,b,x,y]=presets[h]
  const stop=n<0?{value:a+' · '+b,xy:[x,y],meta:{estimated:true,provider:a}}:stop61(h,n,index===0)
  const p=points[index]
  if(!p)return
  if(fromHome&&p.value&&p.value!==stop.value&&!confirm(tr54('¿Reemplazar la dirección anterior?|Replace the previous address?|Remplacer l’adresse ?|Substituir o endereço?|Bisherige Adresse ersetzen?')))return
  modal.close()
  p.value=stop.value;p.xy=stop.xy;p.meta=stop.meta;chosen=index;focused=p
  addresses();changed()
  if(fromHome){showStep(0);location.hash='ride'}
  requestAnimationFrame(()=>{p.field?.scrollIntoView?.({block:'center',behavior:'instant'})})
 }
 function draw61(){
  const pickup=index===0,hub=hubs61[h]
  title.textContent=pickup?t(8):index===points.length-1?t(9):t('stop')+' '+index
  for(const b of Array.from(side.children))b.setAttribute('aria-pressed',String((b               ).dataset.point===String(index)))
  for(const [i,b] of Array.from(tabs.children).entries())b.setAttribute('aria-pressed',String(h===i))
  label.textContent=hub.name
  list.replaceChildren()
  hub.stops.forEach(({code},n)=>{
   const stop=stop61(h,n,pickup)
   const btn=make('button',list,'',()=>apply(n));btn.dataset.code=code
   btn.setAttribute('aria-pressed',String(points[index].value===stop.value))
   make('b',btn,stop.title);make('small',btn,stop.info)
   make('span',btn,'›').setAttribute('aria-hidden','true')
  })
  if(h!==1)make('button',list,tr54('Aún no sé la terminal|Terminal not known yet|Terminal encore inconnu|Ainda não sei o terminal|Terminal noch unbekannt'),()=>apply(-1)).className='unknown61'
  hint.textContent=tr54('Punto aproximado. Confirma la terminal y el acceso con tu conductor antes del viaje.|Approximate location. Confirm the terminal and access with your driver before travel.|Point approximatif. Confirmez le terminal et l’accès avec votre chauffeur.|Ponto aproximado. Confirme o terminal e o acesso com o motorista.|Ungefährer Ort. Terminal und Zufahrt vorab mit dem Fahrer klären.')
  source.href=hub.url
 }
 if(fromHome)for(const i of [0,points.length-1])make('button',side,i===0?t(8):t(9),()=>{index=i;draw61()}).dataset.point=String(i)
 hubs61.forEach((hub,i)=>make('button',tabs,hub.short,()=>{h=i;draw61()}).dataset.hub=String(i))
 modal.onclose=()=>modal.remove()
 draw61();modal.showModal()
}

function planner55(){
 const home=$('home')
 home.querySelector('.card.driver')?.remove()
 const saved=home.querySelectorAll                                    ('#plan55 input,#plan55 select')
 const values=Array.from(saved,x=>x.value)
 home.querySelector('#plan55')?.remove()
 const card=make('section',home);card.id='plan55'
 const title=make('h2',card,tr54('¿A qué hora salgo?|When should I leave?|Quand partir ?|A que horas sair?|Wann sollte ich losfahren?'))
 title.id='planTitle55';card.setAttribute('aria-labelledby',title.id)
 const fields=make('div',card);fields.className='fields55'
 function field(name       ,tag       ){
  const label=make('label',fields,tr54(name))
  return make(tag,label)
 }
 const to=field('Destino|Destination|Destination|Destino|Ziel','select')
 to.id='to55'
 for(const [i,[short,name]] of presets.entries())to.add(new Option(i===2?name:short+' · '+name,String(i)))
 for(const [h,hub] of hubs61.entries()){
  const group=document.createElement('optgroup');group.label=hub.short+' · '+hub.name
  hub.stops.forEach((stop,n)=>group.append(new Option(hub.short+' · '+stop61(h,n,false).title,'hub-'+h+'-'+n)))
  to.append(group)
 }
 to.add(new Option(tr54('Otro destino|Other destination|Autre destination|Outro destino|Anderes Ziel'),'other'))
 to.value=values[0]??'0'
 const arrival=field('Llegada deseada · Houston|Arrival · Houston|Arrivée · Houston|Chegada · Houston|Ankunft · Houston','input')
 arrival.id='arrival55';arrival.type='datetime-local'
 arrival.value=values[1]??houston((Math.ceil(Date.now()/1800000)+6)*1800000)
 function minutes55(name       ,id       ,value       ,min       ,max       ){
  const input=field(name,'input')
  input.type='number';input.id=id;input.min=String(min);input.max=String(max);input.value=value;input.required=true
  return input
 }
 const duration=minutes55('Trayecto (min)|Drive (min)|Trajet (min)|Trajeto (min)|Fahrzeit (Min.)','duration55',values[2]??'45',1,720)
 const buffer=minutes55('Margen (min)|Buffer (min)|Marge (min)|Folga (min)|Puffer (Min.)','buffer55',values[3]??'15',0,360)
 const panel=make('div',card);panel.className='result55'
 const result=make('div',panel);result.setAttribute('aria-live','polite')
 make('small',result,tr54('Recogida sugerida|Suggested pickup|Départ conseillé|Embarque sugerido|Empfohlene Abholung'))
 const time=make('strong',result)
 const use=make('button',panel,tr54('Usar en mi viaje|Use for my ride|Utiliser ce départ|Usar na viagem|Übernehmen')+' →',apply)
 use.id='use55'
 make('small',card,tr54('Ajusta los minutos según tu ruta. El cálculo no incluye tráfico en vivo.|Adjust the minutes for your route. Live traffic is not included.|Ajustez les minutes selon le trajet. Trafic en direct non inclus.|Ajuste os minutos à sua rota. Não inclui trânsito ao vivo.|Minuten anpassen. Live-Verkehr ist nicht berücksichtigt.'))
 function update(){
  const ms=instant(arrival.value)-(Number(duration.value)+Number(buffer.value))*60000
  const valid=Number.isFinite(ms)&&duration.checkValidity()&&buffer.checkValidity()
  use.disabled=!valid||ms<=Date.now()||instant(houston(ms))!==ms
  time.textContent=!valid?tr54('Revisa los datos|Check inputs|Vérifiez les données|Revise os dados|Eingaben prüfen'):use.disabled?tr54('Elige otra hora|Choose another time|Choisissez une autre heure|Escolha outro horário|Andere Zeit wählen'):new Intl.DateTimeFormat(current,{timeZone:'America/Chicago',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(ms)+' CT'
  return ms
 }
 function apply(){
  const ms=update()
  if(use.disabled)return
  const dest=presets[Number(to.value)]
  const prev=points.at(-1)
  if(to.value.startsWith('hub-')){
   const [,h,n]=to.value.split('-')
   const stop=stop61(Number(h),Number(n),false)
   if(prev.value&&prev.value!==stop.value&&!confirm(tr54('¿Reemplazar el destino?|Replace destination?|Remplacer la destination ?|Substituir o destino?|Ziel ersetzen?')))return
   destination(stop.value,stop.xy,houston(ms),stop.meta);return
  }
  if(!dest){
   if(step===2&&$('reserve').disabled)return
   F.time.value=houston(ms);changed();showStep(0);location.hash='ride';return
  }
  const [short,name,x,y]=dest
  if(prev.value&&prev.value!==short+' · '+name&&!confirm(tr54('¿Reemplazar el destino de tu viaje?|Replace the current destination?|Remplacer la destination ?|Substituir o destino?|Ziel ersetzen?')))return
  destination(short+' · '+name,[x,y],houston(ms))
 }
 fields.oninput=update;fields.onchange=update;update()
}
function apple56(page            ){
 const phone=document.querySelector                   ('#contact a[href^="tel:"]')
 if(!phone)return
 const number=phone.getAttribute('href').slice(4)
 if(!/^\+1\d{10}$/.test(number))return
 let tile=page.querySelector                   ('#apple56')
 if(!tile){
  tile=document.createElement('button')
  tile.type='button';tile.id='apple56';tile.className='payment apple56'
  tile.innerHTML='<span class="payicon" aria-hidden="true"></span><span><span class="payname">Apple Cash</span><span class="payhint"></span></span>'
  tile.setAttribute('aria-haspopup','dialog')
  page.querySelector('.payments').append(tile)
 }
 tile.querySelector('.payhint').textContent=tr54('Información · Mensajes|Info · Messages|Infos · Messages|Informações · Mensagens|Infos · Nachrichten')
 tile.onclick=()=>{
  const dialog=make('dialog',document.body);dialog.className='sheet48 appleSheet56'
  dialog.setAttribute('aria-label','Apple Cash')
  const header=make('div',dialog);header.className='head48'
  make('strong',header,'Apple Cash')
  make('button',header,'×',()=>dialog.close()).setAttribute('aria-label',tr54('Cerrar|Close|Fermer|Fechar|Schließen'))
  make('p',dialog,tr54('Apple Cash es para uso personal. Para dar propina por un viaje, abre tu reserva y elige Apple Pay si está disponible.|Apple Cash is for personal use. To tip for a ride, open your reservation and choose Apple Pay if available.|Apple Cash est réservé à un usage personnel. Pour un pourboire, choisissez Apple Pay dans votre réservation si disponible.|Apple Cash é para uso pessoal. Para dar gorjeta, escolha Apple Pay na reserva se disponível.|Apple Cash ist für private Zwecke. Trinkgeld über Apple Pay in der Buchung geben, sofern verfügbar.'))
  const rides=make('a',dialog,$('my50').textContent+' →');rides.href=$('my50').href;rides.className='primary'
  const contact=make('a',dialog,tr54('Mensajes|Messages|Messages|Mensagens|Nachrichten')+' · '+phone.textContent);contact.href='sms:'+number;contact.className='item48'
  dialog.onclose=()=>dialog.remove()
  dialog.showModal()
 }
}
function gratitude55(){
 const page=$('pay'),previous=page.querySelector             ('#thanks55')
 const amount=previous?.dataset.amount||''
 const custom=previous?.querySelector                  ('#custom56')?.value||''
 const oldFare=previous?.querySelector                  ('#fare56')?.value||''
 const oldPercent=previous?.dataset.mode==='percent'
 previous?.remove()
 for(const arrow of page.querySelectorAll             ('.payment .arrow')){
  arrow.setAttribute('aria-hidden','true')
  const d=arrow.closest('a')?'M6 18 18 6M7 6h11v11':'M9 5l7 7-7 7'
  arrow.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
 }
 const card=make('section',page);card.id='thanks55'
 page.querySelector('.top45').before(card)
 const art=make('div',card);art.className='tipArt55';art.setAttribute('aria-hidden','true')
 art.innerHTML='<svg viewBox="0 0 112 112" fill="none"><circle cx="56" cy="56" r="49" stroke="#70e3d5" stroke-opacity=".3" stroke-dasharray="3 6"/><circle cx="56" cy="56" r="38" fill="#85fcec" fill-opacity=".12" stroke="#9bf7ec" stroke-opacity=".4"/><path fill="#7cf2d7" d="M56 79C52 75 30 60 30 46C30 32 48 27 56 40C64 27 82 32 82 46C82 60 60 75 56 79Z"/><path stroke="#fff" stroke-width="3" stroke-linecap="round" d="M37 47Q37 41 43 40"/><path fill="#ffdf94" d="M88 9l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM23 75l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/></svg>'
 make('small',card,tr54('Propina opcional · USD|Optional tip · USD|Pourboire facultatif · USD|Gorjeta opcional · USD|Freiwilliges Trinkgeld · USD'))
 make('h1',card,tr54('Gracias por viajar conmigo|Thanks for riding with me|Merci pour ce trajet|Obrigado por viajar comigo|Danke für die Fahrt'))
 const paypalMe='https://www.paypal.me/dagmar8812'
 const modes=make('div',card);modes.className='modes56'
 const usdMode=make('button',modes,tr54('Monto · $|Amount · $|Montant · $|Valor · $|Betrag · $'),()=>mode(false))
 const pctMode=make('button',modes,tr54('Porcentaje · %|Percentage · %|Pourcentage · %|Porcentagem · %|Prozent · %'),()=>mode(true))
 const baseLabel=make('label',card,tr54('Tarifa del viaje|Ride fare|Prix du trajet|Tarifa da viagem|Fahrpreis')+' · USD')
 const base=make('input',baseLabel);base.id='fare56';base.type='text';base.inputMode='decimal';base.maxLength=9;base.placeholder='80.00';base.value=oldFare
 const options=make('div',card);options.className='options55'
 const other=tr54('Otro|Other|Autre|Outro|Andere')
 const field=make('label',card)
 const label=make('span',field)
 const input=make('input',field);input.id='custom56';input.type='text';input.inputMode='decimal';input.maxLength=6;input.value=custom
 const bar=make('div',card);bar.className='amount55'
 const total=make('strong',bar);total.setAttribute('aria-live','polite')
 const copyText=tr54('Copiar monto|Copy amount|Copier le montant|Copiar valor|Betrag kopieren')
 async function copyValue(b            ,n       ){
  try{
   await navigator.clipboard.writeText((n/100).toFixed(2))
   if(n===cents())b.textContent=tr54('Copiado ✓|Copied ✓|Copié ✓|Copiado ✓|Kopiert ✓')
  }catch{b.textContent=tr54('Copia manualmente|Copy manually|Copier manuellement|Copie manualmente|Manuell kopieren')}
 }
 const copy=make('button',bar,copyText,()=>{if(cents())void copyValue(copy,cents())})
 const note=make('p',card)
 apple56(page)
 const buttons=Array.from(page.querySelectorAll             ('.payment:not(.apple56)'))
 for(const b of buttons){
  const badge=b.querySelector('.payicon')
  badge.textContent='';badge.setAttribute('aria-hidden','true')
 }
 const pay=page.querySelector                   ('.payment.cash')
 const venmo=page.querySelector                   ('.payment.venmo')
 for(const a of [pay,venmo])a.dataset.profile??=a.href
 const cashBase=new URL(pay.dataset.profile),venmoBase=new URL(venmo.dataset.profile)
 const user=venmoBase.pathname.split('/').pop()
 function units(raw       ){
  const s=raw.trim().replace(',','.')
  if(!/^\d{1,6}(\.\d{1,2})?$/.test(s))return 0
  const [whole,frac='']=s.split('.')
  return Number(whole)*100+Number(frac.padEnd(2,'0'))
 }
 let percent=false
 function cents(){
  const value=units(card.dataset.amount==='other'?input.value:card.dataset.amount||'')
  if(percent&&value>10000)return 0
  const n=percent?Math.round(units(base.value)*value/10000):value
  return n>0&&n<=50000?n:0
 }
 function update(){
  const n=cents(),value=(n/100).toFixed(2),pending=!!card.dataset.amount||percent
  bar.hidden=!pending;copy.hidden=!n;copy.textContent=copyText
  total.textContent=n?'$'+value+' USD':percent&&!units(base.value)?tr54('Escribe la tarifa|Enter fare|Indiquez le prix|Informe a tarifa|Fahrpreis eingeben'):!card.dataset.amount?tr54('Elige un porcentaje|Choose a percentage|Choisissez un pourcentage|Escolha uma porcentagem|Prozentsatz wählen'):percent&&card.dataset.amount==='other'&&(!units(input.value)||units(input.value)>10000)?'0.01% – 100%':'$0.01 – $500'
  note.textContent=tr54('Solo propina. Si tu app no muestra el monto, cópialo aquí. Verifica el destinatario y confirma en la app.|Tip only. If the amount is missing, copy it here. Check the recipient and confirm in the app.|Pourboire seul. Si le montant manque, copiez-le ici. Vérifiez le destinataire avant de confirmer.|Só a gorjeta. Se o valor não aparecer, copie aqui. Confira o destinatário e confirme no app.|Nur Trinkgeld. Fehlenden Betrag hier kopieren. Empfänger prüfen und in der App bestätigen.')
  const cash=new URL(cashBase.href),v=new URL(venmoBase.href)
  if(n){
   cash.pathname=cash.pathname.replace(/\/$/,'')+'/'+value
   v.pathname='/'+user
   v.search=new URLSearchParams({txn:'pay',amount:value,note:'Dagmar Rides'}).toString()
  }
  for(const [a,url] of [[pay,cash],[venmo,v]]         ){
   if(!n&&pending)a.removeAttribute('href')
   else a.href=url.href
  }
  for(const b of buttons){
   const disabled=pending&&!n
   b.setAttribute('aria-disabled',String(disabled))
   if(b instanceof HTMLButtonElement)b.disabled=disabled
   const hint=b.querySelector             ('.payhint')
   hint.dataset.normal=translations[current][Number(hint.dataset.i)]
   hint.textContent=n?(b instanceof HTMLAnchorElement||b.classList.contains('paypal')?tr54('Abrir con|Open with|Ouvrir avec|Abrir com|Öffnen mit'):tr54('Copiar monto|Copy amount|Copier le montant|Copiar valor|Betrag kopieren'))+' $'+value:hint.dataset.normal
  }
 }
 function pick(v       ,animate=false){
  card.dataset.amount=v
  for(const b of options.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.val===v))
  field.hidden=v!=='other'
  if(animate&&v==='other')input.focus()
  if(animate&&v&&!matchMedia('(prefers-reduced-motion: reduce)').matches)art.animate?.([{transform:'scale(1)'},{transform:'scale(1.16) rotate(7deg)'},{transform:'scale(1)'}],{duration:440})
  update()
 }
 function mode(p        ,restore=false){
  if(!restore&&percent===p)return
  percent=p;card.dataset.mode=p?'percent':'usd'
  usdMode.setAttribute('aria-pressed',String(!p));pctMode.setAttribute('aria-pressed',String(p))
  baseLabel.hidden=!p
  if(!restore)input.value=''
  label.textContent=p?other+' · %':other+' · USD'
  input.placeholder=p?'18':'0.00'
  options.replaceChildren()
  for(const v of p?['10','15','20','other']:['3','5','10','15','20','other']){
   make('button',options,v==='other'?other:p?v+'%':'$'+v,()=>pick(card.dataset.amount===v?'':v,true)).dataset.val=v
  }
  pick(restore?amount:'')
 }
 for(const kind of ['zelle','paypal']){
  page.querySelector                   ('.payment.'+kind).onclick=()=>{
   const n=cents()
   if(n&&kind==='paypal'){
    window.open(paypalMe+'/'+(n/100).toFixed(2),'_blank','noopener,noreferrer')
    return
   }
   document.getElementById('handoff56')?.remove()
   showPayment(kind)
   const info=make('section',$('dialog'));info.id='handoff56'
   $('dialogtitle').after(info)
   if(n){
    make('strong',info,'$'+(n/100).toFixed(2)+' USD')
    make('button',info,copyText,()=>void copyValue(info.querySelector('button'),n))
    make('small',info,tr54('En tu app bancaria, elige Zelle, verifica el destinatario e introduce este monto.|In your bank app, choose Zelle, check the recipient and enter this amount.|Dans votre banque, choisissez Zelle, vérifiez le destinataire et saisissez ce montant.|No banco, escolha Zelle, confira o destinatário e insira o valor.|Zelle in der Bank-App wählen, Empfänger prüfen und Betrag eingeben.'))
   }
   if(kind==='paypal'){
    const link=make('a',info,tr54('Abrir PayPal|Open PayPal|Ouvrir PayPal|Abrir PayPal|PayPal öffnen')+' ↗')
    link.href=paypalMe;link.target='_blank';link.rel='noopener noreferrer'
   }
   $('dialog').scrollTop=0
  }
 }
 input.oninput=base.oninput=update;mode(oldPercent,true)

}
function atmosphere57(){
 const hero=document.querySelector             ('#home .hero')
 const canvas=document.createElement('canvas')
 canvas.setAttribute('aria-hidden','true');canvas.id='sky57';hero.prepend(canvas)
 const ctx=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
 let photoH=0,photoW=0,photoTop=0
 let w=0,h=0,last=0,frame=0,visible=false,mode='',day=false,clock=0
 const seeds=Array.from({length:165},()=>[Math.random(),Math.random(),Math.random(),Math.random()])
 const unit=(v       )=>v-Math.floor(v)
 function paint(ms       ){
  frame=0
  if(!visible||document.hidden||!ctx)return
  if(!motion.matches&&mode&&mode!=='unknown')frame=requestAnimationFrame(paint)
  if(ms&&ms-last<(mode==='clear'?90:40))return
  clock+=motion.matches?0:Math.max(0,Math.min(120,ms-last))/1000;last=ms
  const t=clock
  ctx.clearRect(0,0,w,h)
  const narrow=innerWidth<=800
  const y=Math.max(h*.085,photoTop+photoH*.13)
  const px=(u       )=>w-(1-u)*photoW
  const py=(v       )=>photoTop+v*photoH
  function glow(x,y,r,color){
   const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent')
   ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
  }
  function mist(x,y,r,ratio,c){
   ctx.save();ctx.translate(x,y);ctx.scale(1,ratio);glow(0,0,r,c);ctx.restore()
  }
  // Anchor the light and cloud deck to the actual cover crop and skyline.
  const wet=mode==='rain'||mode==='storm'||mode==='hail',snow=mode==='snow',wind=mode==='wind',fog=mode==='fog'
  const falling=wet||snow
  const sky=mode==='clear'||wind
  if(!sky&&!falling&&mode!=='cloud'&&!fog)return
  if(sky){
   const x=px(.912),r=Math.min(8,Math.max(4.2,photoH*.016))*(day?1:.8)
   ctx.save();ctx.globalCompositeOperation='screen'
   glow(x,y,r*(day?11:6),day?'#ffd49859':'#b2ccff39')
   glow(x,y,r*2.5,day?'#ffe6a781':'#d4e2ff3a')
   const disk=ctx.createRadialGradient(x-r*.24,y-r*.25,0,x,y,r*1.13)
   disk.addColorStop(0,day?'#fff9e5dc':'#e0eaffab')
   disk.addColorStop(.78,day?'#ffefc7b8':'#d9e7ff86');disk.addColorStop(1,'transparent')
   ctx.fillStyle=disk;ctx.fillRect(x-r*1.2,y-r*1.2,r*2.4,r*2.4)
   if(!day)for(const [u,b,z] of seeds.slice(0,26)){
    const sx=px(.48+.5*u),sy=py(.055+b*.105)
    ctx.fillStyle='rgba(227,240,255,'+(.21+.065*Math.sin(t*.48+z*18))+')'
    ctx.beginPath();ctx.arc(sx,sy,.36+z*.42,0,Math.PI*2);ctx.fill()
   }
   ctx.restore()
  }
  const breeze=wind?1:.27
  if(!sky||wind||day){
   if(!sky){
    const tint=ctx.createLinearGradient(0,py(.04),0,py(.92))
    tint.addColorStop(0,mode==='storm'?'#14294161':day?'#40577533':'#26395230')
    tint.addColorStop(.62,wet?'#18324c22':'#97aab415');tint.addColorStop(1,'transparent')
    ctx.fillStyle=tint;ctx.fillRect(0,0,w,h)
   }
   // Broad, staggered veils of vapour. The vehicle stays in the foreground.
   ctx.save()
   ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(w,0)
   for(const [u,v] of [[1,.41],[.97,.41],[.94,.33],[.73,.32],[.66,.39],[.61,.49],[.51,.54],[.48,.72],[0,.72]])ctx.lineTo(px(u),py(v))
   ctx.closePath();ctx.clip()
   for(const [a,b,z,k] of seeds.slice(0,sky?8:19)){
    const x=unit(a+t*breeze*(.009+.017*z))*(w+photoH)-photoH*.5
    const alt=fog?.28+b*.31:.07+b*(sky?.12:.23)
    const radius=photoH*(.3+z*.39)
    const opacity=sky?(wind?.115:.055):fog?.32:.16
    mist(x,py(alt)+Math.sin(k*18+t*.12)*2,radius,.07+k*(fog?.25:.135),day?'rgba(252,254,255,'+opacity+')':'rgba(151,185,212,'+opacity*.62+')')
   }
   ctx.restore()
   if(fog)mist(w*.59,py(.56),w*.8,.31,day?'#eff8ff45':'#8ca4b338')
  }
  if(mode==='storm'&&!motion.matches){
   const cycle=(t+6)%17
   if(cycle<.55){
    ctx.save();ctx.globalAlpha=.42*Math.exp(-cycle*6)+.19*Math.exp(-Math.abs(cycle-.24)*52)
    glow(px(.93),py(.08),photoH*.44,'#e3efff')
    mist(px(.92),py(.94),photoH*.16,.09,'#dbecff93')
    ctx.restore()
   }
  }
  if(falling||wind){
   const floor=Math.min(h,py(.985))
   const slope=wind?.28:.11+.034*Math.sin(t*.8)
   for(const [a,b,z,k] of seeds){
    if(k>(narrow?.51:.78))continue
    const depth=.35+.65*z
    if(wind){
     if(k>.12)continue
     const x=unit(a+t*(.11+.085*z))*(w+40)-20
     const ay=py(.76+.19*b)+Math.sin(t*2+a*60)*4
     ctx.fillStyle=day?'#c8935266':'#eebe7957'
     ctx.beginPath();ctx.ellipse(x,ay,1.5*depth,.6*depth,Math.sin(t*5+k*32),0,Math.PI*2);ctx.fill()
     continue
    }
    const ice=mode==='hail'
    const speed=snow?.073:ice?.93:1.1
    const u=unit(b+t*speed*depth),fall=photoH*(u-.02)
    const x=unit(a-t*(snow?.016:.036)*depth)*w+(snow?Math.sin(t*.88+a*30)*8:0)
    const ground=floor-(1-z)*photoH*.089
    const yy=ground-photoH+fall
    if(snow||ice){
     const dy=ice&&u>.9?ground-photoH*.035*Math.sin((u-.9)*31.42):ice?ground-(.9-u)*photoH:yy
     ctx.fillStyle='rgba(239,249,255,'+(.22+.46*z)+')'
     ctx.beginPath();ctx.arc(x,dy,.45+1.22*depth,0,Math.PI*2);ctx.fill()
    }else{
     const len=(6+11*z)*Math.min(1.2,photoH/340)
     ctx.strokeStyle='rgba(209,233,250,'+(.13+.25*z)+')';ctx.lineWidth=.42+.52*z
     ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x-len*slope,yy+len);ctx.stroke()
     if(u>.91&&ground>py(.91)){
      const age=(u-.91)/.09
      ctx.strokeStyle='rgba(204,237,255,'+(.27*(1-age))+')'
      ctx.beginPath();ctx.ellipse(x,ground,1+age*5,.3+age*1.1,0,0,Math.PI*2);ctx.stroke()
     }
    }
   }
  }
  // Fade the weather before it reaches the copy or the photographic edge.
  const fade=narrow?ctx.createLinearGradient(0,photoTop,0,py(.28)):ctx.createLinearGradient(0,0,w*.57,0)
  fade.addColorStop(0,'transparent');fade.addColorStop(1,'#fff')
  ctx.globalCompositeOperation='destination-in';ctx.fillStyle=fade;ctx.fillRect(0,0,w,h)
  ctx.globalCompositeOperation='source-over'

 }
 function refresh(){cancelAnimationFrame(frame);paint(0)}
 function resize(){
  if(!ctx)return
  w=hero.clientWidth;h=hero.clientHeight
  const bg=getComputedStyle(hero).backgroundSize.split(',').at(-1).trim()
  photoH=bg==='cover'?Math.max(h,w/2.5):bg.endsWith('auto')||!bg.includes(' ')?w*parseFloat(bg)/250:h*parseFloat(bg.split(' ').at(-1))/100
  if(!Number.isFinite(photoH))photoH=Math.max(h,w/2.5)
  photoW=photoH*2.5;photoTop=(h-photoH)*(innerWidth<=800?1:.5)
  const d=Math.min(2,devicePixelRatio||1)
  canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);refresh()
 }
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(hero);else globalThis.addEventListener('resize',resize)
 if('IntersectionObserver'in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;resize()}).observe(hero)
 else{visible=true;resize()}
 document.addEventListener('visibilitychange',refresh);motion.addEventListener?.('change',refresh)
 return (p,now=Date.now())=>{
  const s=p?.shortForecast||'',wind=Math.max(0,...(String(p?.windSpeed||'').match(/\d+/g)||[]).map(Number))
  day=daylight53(now);hero.dataset.light=day?'day':'night'
  mode=/hail|ice pellets/i.test(s)?'hail':/thunder|lightning/i.test(s)?'storm':/snow|flurr/i.test(s)?'snow':/rain|shower|drizzle/i.test(s)?'rain':/wind|breez/i.test(s)||wind>=18?'wind':/fog|mist/i.test(s)?'fog':/cloud|overcast|partly/i.test(s)?'cloud':/clear|sun/i.test(s)?'clear':'unknown'
  hero.dataset.sky=mode;resize()
 }
}
let paintWeather57
function decorate57(){
 const home=$('home')
 if(!home||!document.querySelector('#agendaSheet54'))return
 if(!paintWeather57)paintWeather57=atmosphere57()
 if(!$('promo57')){
  const promo=make('details',home);promo.id='promo57'
  const summary=make('summary',promo);summary.innerHTML='<span aria-hidden="true">▶</span><b></b><small>0:18</small>'
  const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='none';video.poster='ride.webp'
  video.setAttribute('aria-label','Dagmar Rides · Houston, IAH, Hobby y Galveston')
  promo.append(video)
  const direct=make('a',promo,'Dagmar Rides · MP4 ↗');direct.target='_blank';direct.rel='noopener'
  promo.ontoggle=()=>{if(!promo.open)video.pause();else{if(video.src!==direct.href)video.src=direct.href;video.play().catch(()=>{})}}
  $('ride').querySelector('.top45').insertAdjacentHTML('beforebegin',`<div id="banner57"><span>HOUSTON &nbsp; / &nbsp; GALVESTON</span><strong></strong>
  <svg viewBox="0 0 350 172" aria-hidden="true" preserveAspectRatio="xMaxYMid slice">
   <defs><pattern id="tiles58" width="66" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><rect width="66" height="56" fill="#234657"/><path fill="#102e40" d="M2 2h37v20H2zM43 2h21v20H43zM2 26h25v28H2zM31 26h33v28H31z"/></pattern><linearGradient id="fade58"><stop stop-color="#071a2b"/><stop offset="1" stop-color="#071a2b" stop-opacity="0"/></linearGradient></defs>
   <rect width="350" height="172" fill="url(#tiles58)"/>
   <path d="M350 72Q302 92 307 147L273 172H350" fill="#166282"/><path d="M80 174L170 111L139 51L245 -5M177 175L325 98L266 -14" stroke="#416779" stroke-width="5" fill="none"/>
   <path id="route58" d="M45 156L145 103Q153 99 160 108L177 135Q182 142 190 138L262 100Q270 96 265 88L252 65Q248 59 257 54L304 29" fill="none" stroke="#052238" stroke-width="12"/>

   <path d="M45 156L145 103Q153 99 160 108L177 135Q182 142 190 138L262 100Q270 96 265 88L252 65Q248 59 257 54L304 29" fill="none" stroke="#54f3cc" stroke-width="5" stroke-linejoin="round"/>
   <circle class="wave58" cx="304" cy="29" r="14" fill="none" stroke="#64ffdb" stroke-width="2"/><circle cx="304" cy="29" r="8" fill="#06233c" stroke="#fff" stroke-width="4"/>
   <g class="car58"><animateMotion dur="8s" repeatCount="indefinite" rotate="auto" keyPoints="0.24;1;1" keyTimes="0;0.88;1" calcMode="linear"><mpath href="#route58"/></animateMotion>
   <rect x="-16" y="-9" width="32" height="18" rx="6" fill="#f4ffff" stroke="#073040" stroke-width="2"/><path d="M-11-6h5v12h-5zM5-7l5 2v10L5 7z" fill="#0c334c"/><path d="M-4-7h7M-4 7h7" stroke="#36657d" stroke-width="2"/></g>
   <rect width="180" height="172" fill="url(#fade58)"/>
  </svg></div>`)

 }
 const movie=$('promo57').querySelector('video'),download=$('promo57').querySelector('a')
 const language=['es','en','fr','pt','de'].includes(current)?current:'es'
 download.href=language==='es'?'film57.mp4':'film58-'+language+'.mp4'
 download.hreflang=movie.lang=language
 download.textContent='Dagmar Rides · '+language.toUpperCase()+' · MP4 ↗'
 movie.setAttribute('aria-label',tr54('Descubre Dagmar Rides|Discover Dagmar Rides|Découvrir Dagmar Rides|Conheça Dagmar Rides|Dagmar Rides entdecken'))
 if(movie.src&&movie.src!==download.href){
  const playing=!movie.paused&&$('promo57').open
  movie.pause()
  if($('promo57').open)movie.src=download.href
  else movie.removeAttribute('src')
  movie.load()
  if(playing)movie.play().catch(()=>{})
 }
 $('promo57').querySelector('b').textContent=tr54('Descubre Dagmar Rides|Discover Dagmar Rides|Découvrir Dagmar Rides|Conheça Dagmar Rides|Dagmar Rides entdecken')
 document.getElementById('banner57').querySelector('strong').textContent=tr54('Planifica tu viaje|Plan your ride|Préparez votre trajet|Planeje sua viagem|Fahrt planen')
 for(const [i,l] of ['es','en','fr','pt','de'].entries())translations[l][1]=['Conductor profesional','Professional driver','Chauffeur professionnel','Motorista profissional','Professioneller Fahrer'][i]+' · Dagmar Rides'
 $('contact').querySelector('[data-i="1"]').textContent=translations[current][1]
}
function translate(){
 if(typeof matchMedia==='function'){mount54();agendaLabel54();planner55();decorate57()}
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
 document.querySelector('nav').innerHTML=pages.map(k=>'<a href="'+links50[k]+'">'+icon(k)+(k==='club'?'Club':t(k))+'</a>').join('')
 $('shortcuts').replaceChildren()
 presets.forEach(([a,b,x,y],i)=>{make('button',$('shortcuts'),null,()=>terminals61(i,points.length-1,true)).innerHTML=icon(i===2?'ship':'plane')+'<span>'+a+'<small>'+b+'</small></span>'+icon('chev')})
 $('factors').replaceChildren()
 for(const [name,key,values,keys] of [['period',35,['auto','dawn','day','afternoon','night'],[36,37,38,39,40]],['traffic',41,['auto','normal','medium','heavy'],['auto',42,43,44]],['weather',45,['auto','clear','rain','severe'],['auto',47,48,49]],['event',52,['none','sport','music','other'],[53,54,55,56]]]                                                ){
 const s=make('select',make('label',$('factors'),t(key)));s.name=name;values.forEach((v,i)=>s.add(new Option(t(keys[i]),v)))}
 if(typeof matchMedia==='function')gratitude55()
 addresses();agenda();simulateCancel();showStep(step);page();weather();
}
function page(){
 const file=location.pathname?.split('/').pop(),legacy=pages.find(x=>location.hash==='#'+x)
 const wasAgenda=file==='events.html'||location.hash==='#agenda'
 const key=wasAgenda?'ride':legacy||pages.find(k=>links50[k]===file||links50[k]===file+'.html')||'home'
 document.title=titles50[key]+' · Dagmar Rides | Houston & Galveston'
 if((wasAgenda||legacy&&legacy!=='club')&&globalThis.history?.replaceState&&location.protocol!=='file:')history.replaceState(null,'',links50[key]+location.search)
 const canonical=document.querySelector                 ('link[rel=canonical]')
 if(canonical&&location.protocol==='https:')canonical.href=new URL(links50[key],location.href).href
 document.querySelector             ('nav').style.setProperty('--tab',String(pages.indexOf(key)))
 pages.forEach(id=>{$(id).hidden=id!==key;const a=document.querySelector('nav a[href="'+links50[id]+'"]');a.classList.toggle('on',key===id);if(key===id)a.setAttribute('aria-current','page');else a.removeAttribute?.('aria-current')})
 if(key==='ride'){initMap();setTimeout(draw,150);agendaLabel54();if(wasAgenda)openAgenda54()}
 if(key==='club')void showClub54()
 else if(typeof matchMedia==='function'){clubRender54++;$('club').replaceChildren()}
 if(key!=='ride'&&$('agendaSheet54')?.open)$('agendaSheet54').close()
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
 if(typeof matchMedia==='function'&&$('agendaTitle54')){
  $('bay59').dataset.mode=filter
  $('agendaTitle54').textContent=day?new Date(day+'T12:00:00Z').toLocaleDateString(current,{timeZone:'America/Chicago',weekday:'long',month:'long',day:'numeric',year:'numeric'}):t('agenda')
  for(const b of $('agendaQuick54').children)b.setAttribute('aria-pressed',String((b               ).dataset.day===day))
 }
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
 if(typeof matchMedia==='function'){el.dataset.kind=ship?'ship':'show';el.style.setProperty('--entry59',Math.min(5,$('dates').children.length-1)*48+'ms')}
 make('time',el,a.fecha+' '+(a.hora_inicio||'—'));const info=make('div',el)
 make('b',info,a.nombre||a.buques.join(' · '));const url=ship?calendar.cruceros.fuente:a.fuente
 const link=make(url?'a':'span',make('small',info),(a.recinto||calendar.cruceros.puerto)+(url?' ↗':''))
 if(url){link.href=url;link.target='_blank';link.rel='noopener'}
 make('small',info,[a.ciudad||'Galveston',a.origen||t('local'),a.categoria].filter(Boolean).join(' · '))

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
 const terminal=typeof matchMedia==='function'&&document.createElement('dialog').showModal?make('button',$('addresses'),'',()=>terminals61(Math.max(0,hubIndex61(p.value)),i)):null
 const mark61=()=>{
  if(!terminal)return
  terminal.className='choose61';terminal.setAttribute('aria-haspopup','dialog')
  const h=hubIndex61(p.value)
  terminal.textContent=(h<0?tr54('Aeropuerto o puerto|Airport or port|Aéroport ou port|Aeroporto ou porto|Flughafen oder Hafen'):hubs61[h].short)+' · '+tr54('Elegir terminal|Select terminal|Choisir le terminal|Escolher terminal|Terminal wählen')+' ›'
 }
 mark61()
 field.onfocus=()=>chosen=$('target').selectedIndex=i
 field.oninput=()=>{p.xy=null;p.meta=null;p.value=field.value;mark61();changed()}
 DagmarPlaces.attach({field,list,current:i,labels:t,source:config.search,backend:config.places,events:()=>RideAgenda.rows(calendar.eventos,houston(Date.now()).slice(0,10)),select:(name,xy,meta)=>{
 p.value=field.value=name;p.xy=xy;p.meta=meta;chosen=$('target').selectedIndex=i;mark61();changed()
 const h=hubIndex61(p.value)
 if(terminal&&h>=0&&/^(IAH · George Bush|HOU · William|Port of Galveston · Cruise terminals)/i.test(p.value))terminals61(h,i)
 else reveal(p)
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
 if(typeof matchMedia==='function')RideSuite.layers65($('map'),tr54)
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
 routes.forEach((r,i)=>{if(i!==selected)L.geoJSON(r.geometry,{style:{color:'#849eb9',weight:4,opacity:.9}}).addTo(layer)})
 if(routes[selected])for(const [color,weight] of [['#072337',9],['#44e4c4',5]]         )L.geoJSON(routes[selected].geometry,{style:{color,weight,lineCap:'round',lineJoin:'round'},interactive:false}).addTo(layer)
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
// Approximate solar elevation at the actual instant, including solar refraction at the horizon.
function daylight53(ms       ,xy          ){
 const [lon,lat]=xy||[-95.3698,29.7604]
 const rad=Math.PI/180,d=ms/86400000-10957.5
 const g=(357.529+0.98560028*d)*rad,L=280.459+0.98564736*d
 const lambda=(L+1.915*Math.sin(g)+0.020*Math.sin(2*g))*rad
 const tilt=(23.439-0.00000036*d)*rad
 const ra=Math.atan2(Math.cos(tilt)*Math.sin(lambda),Math.cos(lambda))
 const dec=Math.asin(Math.sin(tilt)*Math.sin(lambda))
 const h=(280.46061837+360.98564736629*d+lon)*rad-ra
 return Math.sin(lat*rad)*Math.sin(dec)+Math.cos(lat*rad)*Math.cos(dec)*Math.cos(h)>Math.sin(-0.833*rad)
}
const phase53=(day        )=>(day?'Día|Day|Jour|Dia|Tag':'Noche|Night|Nuit|Noite|Nacht').split('|')[['es','en','fr','pt','de'].indexOf(current)]
function tripSky53(item            ,time       ,xy              ,back        ){
 const ms=instant(time)
 if(!Number.isFinite(ms))return
 const row=make('div',item);row.className='tripSky53'
 const label=back?t('return'):t(68)
 const sky=make('div',row);sky.className='sky sun '+(daylight53(ms,xy)?'day53':'night53')
 make('i',sky);make('b',sky)
 const text=make('div',row)
 make('small',text,label+' · '+phase53(daylight53(ms,xy)))
 make('small',text,time.replace('T',' ')+' CT')
 if(xy&&ms>Date.now()&&ms-Date.now()<8*86400000){
  const b=make('button',text,'NOAA / NWS ↗',async()=>{
   b.disabled=true
   try{
    const p=periodAt(await nws([xy[0],xy[1]]),ms)
    if(row.isConnected)renderSky(row,label+' · '+time.slice(0,10),p,ms,xy)
   }catch{b.disabled=false;b.textContent=t(71)}
  })
 }
}
function renderSky(el            ,place       ,p                   ,ms       ,xy          ){
 el.replaceChildren();const desc=p?.shortForecast||''
 const day=daylight53(ms,xy)
 const label=phase53(day)
 const sky=make('div',el)
 sky.className='sky '+(day?'day53 ':'night53 ')+(!p?'sun':/rain|storm|shower|snow|drizzle/i.test(desc)?'rain':/cloud|fog|overcast|mist|partly/i.test(desc)?'cloud':'sun')
 make('i',sky);make('b',sky)
 const data=make('div',el)
 make('b',data,place+(p?' · '+p.temperature+'°'+p.temperatureUnit:''))
 make('small',data,label+' · '+houston(ms).slice(11,16)+' CT')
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
let observed57,checked57=0
async function currentHouston57(){
 if(Date.now()-checked57<600000)return
 checked57=Date.now()
 try{
  const {properties:p}=await fetchJSON('https://api.weather.gov/stations/KHOU/observations/latest')
  const age=Date.now()-Date.parse(p.timestamp)
  if(!(age>=0&&age<=5400000)||!p.textDescription||!Number.isFinite(p.temperature?.value))return
  const ws=p.windSpeed
  const mph=ws?.unitCode==='wmoUnit:km_h-1'?.621371:ws?.unitCode==='wmoUnit:m_s-1'?2.23694:0
  observed57={temperature:Math.round(p.temperature.value*1.8+32),temperatureUnit:'F',updated:p.timestamp,shortForecast:p.textDescription,windSpeed:mph&&Number.isFinite(ws.value)?Math.round(ws.value*mph)+' mph':''}
 }catch{}
}
let homeSky47,homeVersion47=0,tripSkyKey47=''
async function weather(){
 const v=++homeVersion47
 const show=()=>{
  const local=observed57&&Date.now()-Date.parse(observed57.updated)<=5400000?observed57:null
  renderSky($('weather'),local?'Houston · HOU':'Houston, TX',local||homeSky47,Date.now());paintWeather57?.(local||homeSky47)
 }
 void currentHouston57().then(()=>{if(v===homeVersion47&&observed57)show()})
 if(homeSky47&&Date.parse(homeSky47.endTime)<=Date.now())homeSky47=null
 show()
 try{
 const data=await nws([-95.3698,29.7604])
 if(v===homeVersion47){homeSky47=periodAt(data,Date.now());show()}
 }catch{}
}
function showForecast53(){
 const box=$('forecast')
 box.replaceChildren()
 for(const [i,value] of [F.time.value,F.returnAt.value].entries()){
  const ms=instant(value)
  if(!value||!Number.isFinite(ms))continue
  const leg=make('div',box);leg.className='leg53'
  renderSky(leg,i?t('return'):t(68),periods[i],ms,(i?points.at(-1):points[0])?.xy)
 }
}
async function forecast(force=false){
 const key=JSON.stringify([points[0].xy,F.time.value,points.at(-1).xy,F.returnAt.value])
 if(tripSkyKey47!==key)periods=[]
 tripSkyKey47=key
 const v=++weatherVersion;showForecast53();requestEstimate()
 const fetchLeg=async(p,s)=>{if(!p?.xy)return null;try{return periodAt(await nws(p.xy,force),instant(s))}catch{return null}}
 const results=await Promise.all([fetchLeg(points[0],F.time.value),F.returnAt.value?fetchLeg(points.at(-1),F.returnAt.value):null])
 if(v!==weatherVersion||step!==1)return
 periods=results;showForecast53();if(verifiedPrice||!config.api||!window.turnstile)price()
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
 const id=RidePreview.create({...booking,demoRider65:globalThis.riderUI52?.demoId?.()})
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
for(const note of document.querySelectorAll('#contact small'))if(note.textContent.startsWith('Dagmar Rides 5.1'))note.textContent=note.textContent.replace('5.1','5.4')
globalThis.riderUI52=globalThis.initRider52?.(config.api,tripSky53)
 if(location.hash==='#club')void showClub54()
 RideSuite.init($('language'),'ride',config.api)
 RidePrivate.init()
 }
 const reload47=()=>{if(!document.hidden)RideAgenda.load(false,agenda).catch(()=>{})}
 reload47()
 if(typeof setInterval==='function')setInterval(reload47,1800000)
 document.addEventListener('visibilitychange',reload47)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)weather()})
 if(typeof setInterval==='function')setInterval(()=>{if(!document.hidden)weather()},60000)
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
 if(!(location.pathname+location.hash).endsWith('/'+links50[k]))history.pushState(null,'',links50[k])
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
 document.querySelector             ('[data-action48="2"]').onclick=()=>{selectPaypal('email')}
 document.querySelector             ('[data-action48="3"]').onclick=()=>{selectPaypal('qr')}
 document.querySelector             ('[data-action48="4"]').onclick=()=>{selectZelle('phone')}
 document.querySelector             ('[data-action48="5"]').onclick=()=>{selectZelle('email')}
 document.querySelector             ('[data-action48="6"]').onclick=()=>{selectZelle('qr')}
 document.querySelector             ('[data-action48="7"]').onclick=()=>{copyPhone()}
 document.querySelector             ('[data-action48="8"]').onclick=()=>{copyPayment()}
 document.querySelector             ('[data-action48="9"]').onclick=()=>{$('dialog').close()}
}
