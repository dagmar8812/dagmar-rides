// Labels and keys stay in this dialog. Only a selected address enters the ride editor.
globalThis.RidePrivate=(()=>{
 const storage='dagmar.places.v1'
 const bytes=(n:number)=>crypto.getRandomValues(new Uint8Array(n))
 async function derive(pass,salt){
 const m=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 }
 const tr=s=>s.split('|')[RideSuite.langs.indexOf(current)]||s.split('|')[0]
 function init(){
 const el=RideSuite.el,modal=el(document.body,'dialog','',null,'sheet48')
 modal.id='places48'
 let epoch=0,timer
 const lock=()=>{epoch++;clearTimeout(timer);modal.replaceChildren();if(modal.open)modal.close()}
 modal.oncancel=lock
 const reset=()=>{clearTimeout(timer);timer=setTimeout(lock,120000)}
 modal.oninput=modal.onclick=reset
 document.addEventListener('visibilitychange',()=>{if(document.hidden)lock()})
 addEventListener('pagehide',lock);addEventListener('hashchange',lock)
 $('vault48').onclick=()=>{
 lock();reset();const id=epoch
 modal.showModal()
 const bar=el(modal,'div','',null,'head48')
 el(bar,'strong',t('private48'));el(bar,'button','×',lock).ariaLabel=tr('Cerrar|Close|Fermer|Fechar|Schließen')
 const body=el(modal,'div'),msg=el(modal,'p');msg.setAttribute('role','status')
 const err=()=>msg.textContent=tr('Revisa tu clave y el almacenamiento del navegador.|Check your passphrase and browser storage.|Vérifiez la clé et le stockage.|Confira a senha e o armazenamento.|Passwort und Speicher prüfen.')
 let raw
 try{raw=localStorage.getItem(storage);if(!crypto.subtle)throw Error()}catch{return err()}
 el(body,'small',tr('Solo en este dispositivo. Clave de 10 caracteres o más, sin recuperación. Al usar un lugar se comparte la dirección, nunca la etiqueta.|This device only. Use 10+ characters. No recovery. Only the address is shared when used.|Sur cet appareil. 10 caractères minimum, clé non récupérable. Seule l’adresse utilisée est partagée.|Neste aparelho. Mínimo de 10 caracteres, sem recuperação. Só o endereço usado é enviado.|Nur dieses Gerät. Ab 10 Zeichen, keine Wiederherstellung. Nur die verwendete Adresse wird geteilt.'))
 function pwd(label){const p=el(body,'input');p.type='password';p.autocomplete='off';p.placeholder=label;p.maxLength=180;p.setAttribute('aria-label',label);return p}
 const pass=pwd(tr('Clave privada|Passphrase|Clé privée|Senha|Passwort'))
 const confirm=raw?null:pwd(tr('Repetir clave|Repeat passphrase|Répéter|Repetir|Wiederholen'))
 const b=el(body,'button',raw?tr('Abrir|Open|Ouvrir|Abrir|Öffnen'):tr('Crear|Create|Créer|Criar|Anlegen'),async()=>{
 if(pass.value.length<10||confirm&&pass.value!==confirm.value)return err()
 b.disabled=true
 try{
 const box=raw&&JSON.parse(raw),salt=raw?Uint8Array.from(box.salt):bytes(16)
 const key=await derive(pass.value,salt)
 pass.value='';if(confirm)confirm.value=''
 let places=raw?JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:Uint8Array.from(box.iv)},key,Uint8Array.from(box.data)))):[]
 if(epoch!==id)return
 let saving=false
 async function save(next){
 if(saving)return
 saving=true
 try{
 const iv=bytes(12),sealed=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(next)))
 if(epoch!==id)return
 if(localStorage.getItem(storage)!==raw)throw Error()
 const json=JSON.stringify({salt:[...salt],iv:[...iv],data:[...new Uint8Array(sealed)]})
 localStorage.setItem(storage,json);raw=json;places=next;paint()
 }catch{err()}finally{saving=false}
 }
 function paint(){
 body.replaceChildren();msg.textContent=''
 const target=el(body,'select');target.setAttribute('aria-label',t('private48'))
 points.forEach((p,i)=>target.add(new Option((!i?t(8):i===points.length-1?t(9):t('stop'))+(p.value?' · '+p.value:''),String(i))))
 target.selectedIndex=chosen
 const label=el(body,'input');label.placeholder=tr('Casa, trabajo…|Home, work…|Domicile, travail…|Casa, trabalho…|Zuhause, Arbeit…');label.maxLength=35;label.autocomplete='off'
 el(body,'button',tr('Guardar punto seleccionado|Save selected place|Enregistrer le lieu|Salvar local|Ort speichern'),()=>{
 const p=points[target.selectedIndex],name=label.value.trim()
 if(!name||!p?.xy||!p.value.trim()||places.length>=60){msg.textContent=tr('Elige un punto en el mapa y escribe una etiqueta. Máximo 60.|Select a map point and add a label. Up to 60.|Choisissez un point et un nom. Maximum 60.|Escolha um ponto e um nome. Máximo 60.|Punkt und Namen wählen. Maximal 60.');return}
 save([...places,{name,value:p.value,xy:p.xy}])
 },'action48')
 places.forEach((v,i)=>{
 const row=el(body,'div','',null,'pair48')
 el(row,'button',v.name+' · '+v.value,()=>{
 chosen=target.selectedIndex;points[chosen].field?.stopSearch?.();points[chosen]={value:v.value,xy:v.xy.slice()};lock();addresses();changed();reveal(points[chosen])
 },'item48')
 el(row,'button','−',()=>save(places.filter((_,j)=>i!==j)),'item48').ariaLabel=tr('Eliminar|Delete|Supprimer|Excluir|Entfernen')+' '+v.name
 })
 }
 if(raw)paint();else await save([])
 }catch{err();b.disabled=false}
 },'action48')
 if(raw)el(body,'button',tr('Borrar todos|Delete all|Tout effacer|Apagar tudo|Alle löschen'),()=>{if(window.confirm(tr('¿Eliminar todos los lugares cifrados?|Erase encrypted places?|Effacer les lieux ?|Apagar locais?|Alle Orte löschen?'))){localStorage.removeItem(storage);lock()}},'item48')
 pass.focus()
 }
 const contact=$('contactFile48')
 if(contact&&!contact.href.startsWith('data:')){
 fetch(contact.href,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error();return r.text()}).then(text=>{
 if(!text.startsWith('BEGIN:VCARD')||!text.includes('PHOTO;'))return
 const photo=text.replace(/\r?\n[ \t]/g,'').match(/PHOTO;[^:]+:([^\r\n]+)/)?.[1]
 if(!photo)return
 const clean=text.replace(/^ORG:[^\r\n]*/m,'ORG:Dagmar Rides').replace(/^TITLE:[^\r\n]*/m,'TITLE:Conductor profesional').replace(/\r?\n[ \t]/g,'').replace(/PHOTO;[^\r\n]+/,'PHOTO;TYPE=JPEG;ENCODING=b:'+photo).trim().split(/\r?\n/).map(l=>l.match(/.{1,72}/gu)?.join('\r\n ')||'').join('\r\n')+'\r\n'
 const file=new File([clean],'Dagmar.vcf',{type:'text/vcard'})
 contact.href=URL.createObjectURL(file)
 if(!/iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent))contact.download=file.name
 else if(navigator.canShare?.({files:[file]}))contact.onclick=async e=>{e.preventDefault();try{await navigator.share({files:[file],title:'Dagmar Rides'})}catch(e){if(e.name!=='AbortError')location.href=contact.href}}
 }).catch(()=>{})
 }
 }
 return {init}
})()
