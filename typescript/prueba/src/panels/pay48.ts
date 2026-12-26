const lx48=s=>s.split('|')[langs.indexOf($('lang').value)]||s.split('|')[0]
const events48=new Set()
let demoChannel48
async function signal48(kind:string,extra:Record<string,unknown>={}){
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
