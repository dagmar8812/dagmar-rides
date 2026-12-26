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
