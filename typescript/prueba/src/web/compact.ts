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
 const t=(key:string,l?:string)=>choose(words[key],l)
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
 document.querySelectorAll?.<HTMLElement>('[data-c45]').forEach(n=>n.textContent=t(n.dataset.c45,l))
 document.querySelectorAll?.<HTMLElement>('button[data-help]').forEach(b=>{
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
 for(let p=(e.target as Element).parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')(p as HTMLDetailsElement).open=true
 },true)
 document.addEventListener?.('scroll',()=>{if(active)position()},true)
 globalThis.addEventListener?.('resize',()=>{if(active)position()})
 globalThis.addEventListener?.('hashchange',close)
 return {t,refresh,help,fold,close}
})()
