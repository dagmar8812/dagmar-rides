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
