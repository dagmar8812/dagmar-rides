
const $=(id:string)=>document.getElementById(id) as Control
/*TIPS*/
/*FLOW*/
const demoTrip=false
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
async function sendExtra(open?:{id:string,cents:number}){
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
function receipt59(d,due:boolean){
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
  $('tipPick').querySelectorAll<HTMLButtonElement>('.tipGroup button').forEach((b,i)=>{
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
 const r=await fetch(after?'/tip':cancel?'/cancel':pay?'/checkout':'/track',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({access,recheck,includeTrip:true,knownRoutes:Object.fromEntries(Object.entries<{revision:number}>(data?.shared||{}).map(([i,r])=>[i,r.revision])),...(pay||after?{cents:data.cents,total:data.cents+tip,hold,holdAccepted:!!hold,policy:data.policy,tip,tipConfirmed:tip>0}:{}),...(cancel?{email:$('email').value,fee:data.cancellation.fee,refund:data.cancellation.refund}:{})}),signal:AbortSignal.timeout(16000)})
 if(r.status===404&&!pay&&!after&&!cancel){flow50.remember(null);location.replace('pending.html');return}
 if(!r.ok)throw Error()
 const j=await r.json()
 $('error').textContent=''
 if(cancel){$('email').value='';$('cancelPanel').hidden=true;setTimeout(()=>action(false,true),60);return}
 if(pay||after){if(new URL(j.url).origin!=='https://checkout.stripe.com')throw Error()
 try{sessionStorage.setItem('lang',$('lang').value)}catch{}
 location.assign(j.url);return}
 for(const [i,r] of Object.entries<{same?:boolean,revision:number}>(j.shared||{}))if(r.same&&r.revision===data?.shared?.[i]?.revision)j.shared[i]=data.shared[i]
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
