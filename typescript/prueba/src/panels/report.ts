/* Amounts are in USD cents. Attribute each leg to the scheduled date in Houston. */
globalThis.Ledger=(()=>{
 const captured=x=>['paid','partial','refunded'].includes(x)
 function legs(r){
 const d=r.d,q=r.pricing||{},cancelled=r.status==='cancelled',paid=captured(r.payment)
 const fare=r.cents||0,tip=r.tipCents||0,extra=r.tipKind==='after'
 const bookedTip=extra?0:tip,tipPaid=extra&&captured(r.tipPayment)
 const original=paid?fare+bookedTip:0
 const completedCredit=r.stage==='done'&&r.creditState==='succeeded'?r.routeCredit||0:0
 const returned=Math.min(original,Math.max(r.refundState==='succeeded'?r.refund||0:0,completedCredit,r.payment==='refunded'?original:r.returned||0))
 const tipRefund=extra&&tipPaid?Math.min(tip,r.tipPayment==='refunded'?tip:r.tipReturned||0):0
 const firstDone=r.stage==='done'||r.stage?.startsWith('return_')
 const back=d.back?Math.round(fare*(q.legs?.[1]?.cents??1)/(q.cents||2)):0
 const dates=[d.pickup,d.back].filter(Boolean),pct=q.pct??2.9,fixed=q.fixed??.3
 const commission=n=>n>0?Math.round(n*pct/100+1e-8)+Math.round(fixed*100):0
 const fees=commission(r.holdMax?(paid?r.holdTarget:0):original),backFees=paid&&d.back?Math.min(fees,Math.round(back*pct/100)):0
 const tipBack=cancelled&&!(d.tipPolicy==='T44'&&r.who!=='driver')?Math.min(bookedTip,returned):Math.min(bookedTip,Math.max(0,returned-fare))
 const fareRefund=returned-tipBack
 const toBack=Math.min(back,Math.max(0,fareRefund-(r.credit0||0)))
 const waitPaid=captured(r.waitPayment),waitTotal=r.waitCents||0
 const waitReturned=waitPaid?Math.min(waitTotal,r.waitPayment==='refunded'?waitTotal:r.waitReturned||0):0
 const review=!!r.creditState&&r.creditState!=='succeeded'||r.waitPayment==='disputed'||['review','disputed'].includes(r.payment)||r.tipPayment==='disputed'||!!r.refund&&r.refundState!=='succeeded'||r.payment==='partial'&&r.returned==null&&r.refundState!=='succeeded'||r.tipPayment==='partial'&&r.tipReturned==null
 return dates.map((date,i)=>{
 const l=q.legs?.[i],ended=i?r.stage==='done':!!firstDone
 const price=i?back:fare-back,refunded=i?toBack:fareRefund-toBack
 const onTip=extra?i===dates.length-1:!i
 const bonus=(i?0:r.additional||0)+ (onTip?(extra?tipPaid?tip-tipRefund:0:paid?bookedTip-tipBack:0):0)
 const wait=r['amount'+i]||0
 const waitRefund=i?Math.min(waitReturned,wait):Math.max(0,waitReturned-(r.amount1||0))
 const waitCollected=waitPaid?wait-waitRefund:0
 const waitDue=!r.holdMax&&['due','open','creating'].includes(r.waitPayment)?wait:0
 const waitFee=waitPaid&&!r.holdMax?(i?Math.round((r.amount1||0)*pct/100)+(r.amount0?0:Math.round(100*fixed)):commission(waitTotal)-(r.amount1?Math.round(r.amount1*pct/100)+(r.amount0?0:Math.round(100*fixed)):0)):0
 const waitInfo=RideWait.current(r,Date.now(),i)
 const extraMins=waitInfo?.stopped?Math.floor(Math.max(0,r['board'+i]-waitInfo.base)/60000):0
 const released=r.holdMax&&r.holdTarget!=null&&onTip&&['released','paid'].includes(r.payment)?r.holdMax-r.holdTarget:0
 const refund=(i?0:r.giftRefund||0)+waitRefund+(r.holdMax?0:refunded)+(onTip?(extra?tipRefund:r.holdMax?0:tipBack):0)
 const collected=waitCollected+(paid?price-refunded:0)+bonus
 const fee=(i?0:Math.round((r.giftGross||0)*pct/100+(r.giftCount||0)*100*fixed))+waitFee+(i?backFees:fees-backFees)+(onTip&&tipPaid?commission(tip):0)
 const estimate=Number.isFinite(l?.operating),closed=ended||cancelled
 const interrupted=cancelled&&r.stage===(i?'return_riding':'riding')
 const applicable=(ended||interrupted)&&estimate
 const miles=r['changedMiles'+i]||l?.travel?.miles||0
 const duration=r['changedMinutes'+i]||l?.drive||d.minutes
 const expense=applicable?Math.max(0,l.operating+Math.round((miles-(l?.travel?.miles||0))*(l.unit||0)*100)):0
 const missing=interrupted||ended&&!estimate||cancelled&&!ended&&['enroute','arrived','return_enroute','return_arrived'].includes(r.stage)||review
 const net=closed?collected-fee-expense:0
 const empty=applicable?l.approach.miles+l.reposition.miles:0
 const trip=ended||interrupted?miles||d.miles:0
 const minutes=ended||interrupted?extraMins+(l?.totalMins??d.minutes)+duration-(l?.drive||d.minutes):0
 const due=waitDue+(!cancelled&&r.status==='awaiting_payment'&&['due','creating','open'].includes(r.payment)?price+(onTip?bookedTip:0):0)
 return {r,i,released,wait,waitCollected,waitDue,extraMins,awaiting:+(r.status==='awaiting_payment'),date:date.slice(0,10),time:date.slice(11),ended:+ended,active:+(!closed&&r.status==='confirmed'),pending:+(r.status==='pending'),cancelled:+(cancelled&&!ended),fare:price,paidFare:paid?price-refunded:0,tip:bonus,collected,refund,fee:closed?fee:0,expense,net,minutes,empty,trip,due,missing:+missing,
 pendingTip:onTip&&!cancelled&&(extra?!tipPaid:!paid)&&!review?tip:0,closed,route:i?d.route.slice().reverse():d.route}
 })
 }
 function totals(items){
 const s:Record<string,number>={count:items.length,bookings:new Set(items.map(x=>x.r.id)).size}
 for(const k of ['ended','active','awaiting','released','wait','waitCollected','waitDue','extraMins','pending','cancelled','fare','paidFare','tip','collected','refund','fee','expense','net','minutes','empty','trip','due','missing','pendingTip'])s[k]=items.reduce((n,x)=>n+x[k],0)
 s.hour=s.minutes?Math.round(60*s.net/s.minutes):null
 return s
 }
 const daily=(items):Array<{date:string}&Record<string,any>>=>[...new Set<string>(items.map(x=>x.date))].sort().reverse().map(date=>({date,...totals(items.filter(x=>x.date===date))}))
 function csv(matrix){
 const cell=v=>{
 if(typeof v==='number'&&Number.isFinite(v))return String(v)
 let text=String(v??'').replace(/[\x00-\x1f\x7f]+/g,' ')
 if(/^\s*[=+@\-＝＋＠－]/u.test(text))text="'"+text
 return '"'+text.replaceAll('"','""')+'"'
 }
 return '\ufeff'+matrix.map(row=>row.map(cell).join(',')).join('\r\n')+'\r\n'
 }
 const usd=x=>Number((x/100).toFixed(2))
 function exportData(items,detail=false,personal=false){
 const columns=['Fecha Houston','Espera min','Espera cobrada USD','Espera pendiente USD','Tarifa cobrada USD','Propina cobrada USD','Cobrado tras devoluciones USD','Devoluciones USD','Liberado de retención USD','Por cobrar USD','Propina pendiente USD','Gastos de operación est. USD','Stripe est. USD','Neto cerrado est. USD','Minutos est.','Millas con pasajero est.','Millas sin pasajero est.','Revisar','Costo total con Stripe est. USD']
 const values=x=>[x.date,x.extraMins,...[x.waitCollected,x.waitDue,x.paidFare,x.tip,x.collected,x.refund,x.released,x.due,x.pendingTip,x.expense,x.fee,x.net].map(usd),x.minutes,+x.trip.toFixed(2),+x.empty.toFixed(2),x.missing,usd(x.expense+x.fee)]
 if(!detail)return csv([[...columns,'Reservas del día','Tramos','Terminados','En agenda','Esperando pago','Solicitudes','Cancelados','Neto por hora est. USD'],...daily(items).map(x=>[...values(x),x.bookings,x.count,x.ended,x.active,x.awaiting,x.pending,x.cancelled,x.hour==null?'':usd(x.hour)])])
 const contacts=['Nombre','Teléfono','Correo','Itinerario','Vuelo o crucero','Notas']
 return csv([[...columns,'Referencia','Hora CT','Tramo','Estado','Pago','Pasajeros','Maletas','Paradas','Tarifa acordada USD','Propina','Fecha de pago CT',...(personal?contacts:[])],
 ...items.map(x=>{
 const r=x.r,d=r.d
 return [...values(x),r.id.slice(0,8),x.time,x.i?'Regreso':'Ida',x.ended?'Terminado':x.cancelled?'Cancelado':x.pending?'Solicitud':x.awaiting?'Pendiente de pago':'En agenda',r.payment,d.passengers,d.bags,d.route.length-2,usd(x.fare),r.tipCents?(r.tipKind==='after'?'Al terminar':'Reserva'):'',r.paid?RideModel.ct(r.paid):'',...(personal?[d.name,d.phone,d.email,x.route.join(' → '),d.flight,d.notes]:[])]
 })])
 }
 return {legs,totals,daily,exportData}
})()
