const demoTrip=true
function demoStart(done=false){
 if(typeof globalThis.matchMedia==='function'&&params.has('request')){
 const id=params.get('request')
 const apply=r=>{
  if(!r||r.deleted){location.replace('pending.html');return}
  const b=JSON.parse(r.body)
  data={...b,...r,reference:r.id.slice(0,8),gifts:r.gifts||[],club:{member:'demo0044',balance:3},enabled:true,holdAllowance:0,tip:r.tipCents||b.tip||0,tipKind:b.tip?'booking':null,tipPayment:r.payment,proposed:r.changeRequest}
  data.schedule=[b.pickup,b.back].filter(Boolean).map(RideModel.instant)
  data.grace=[b.route[0],b.route.at(-1)].map(a=>RideModel.zones(a).airport||RideModel.zones(a).port?15:5)
  if(!data.cents&&data.status==='pending')data.cents=0
  render()
 }
 RidePreview.watch.add(r=>{if(r.id===id)apply(r)})
 $('refresh').onclick=()=>apply(RidePreview.get(id))
 picker.show(0,'reset');apply(RidePreview.get(id));return
 }
 $('demoBar').hidden=false
 $('restart').onclick=()=>demoStart(false)
 $('finish').onclick=()=>demoStart(true)
 $('termsOK').checked=false;$('holdChoice').checked=false
 $('refresh').onclick=()=>render()
 const paired=typeof params!=='undefined'&&params.get('preview')==='4'
 const ctNow=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago',dateStyle:'short',timeStyle:'short',hourCycle:'h23'})
 const date=ctNow.format(Date.now()+86400000).slice(0,10)
 const at=paired?[5,6].map(h=>Date.parse(date+'T14:10Z')+h*3600000).find(t=>ctNow.format(t).endsWith('14:10')):Date.now()-12*60000
 const time=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago',dateStyle:'short',timeStyle:'short'}).format(new Date(at))
 data={tipPolicy:'T44',gifts:[],club:{member:'demo0044',balance:done?4:3},reference:'TEST0044',status:done?'confirmed':'awaiting_payment',grace:[5],schedule:[at],holdAllowance:done?0:1500,enabled:true,pickup:time.replace(' ','T'),back:'',stage:done?'done':'waiting',cents:4048,tip:0,payment:done?'paid':'due'}
 if(params.get('preview')==='3'){
  const gps=[[-95.461,29.741],[-95.362,29.751]],today=ctNow.format(Date.now()).slice(0,10)
  Object.assign(data,{reference:'DR-00003',route:['The Galleria','Toyota Center'],gps,miles:9,minutes:21,status:'confirmed',stage:'waiting',cents:6200,payment:'paid',back:today+'T23:00',pickup:today+'T19:00',grace:[5,5]})
  data.schedule=[data.pickup,data.back].map(RideModel.instant)
  $('demoBar').hidden=true
  demoRoads.listen(shared=>{data.shared=shared;render()})
  picker.show(0,'reset');render();return
 }
 if(paired){data.cents=9200;data.reference='DR-00004'}
 data.outlook=RideOutlook.make({...data,route:['Houston','IAH'],minutes:36},[{travel:{minutes:36,delay:8,source:'historical',checked:Date.now()}}],[],[])
 $('error').textContent='';$('runDemo').hidden=true
 picker.show(0,'reset')
 render()
}
function demoAction(pay:boolean,cancel:boolean,after:boolean,tip:number){
 if(pay||after){
 const held=pay?holdValue():0
 data.tip=tip;data.tipKind=tip?after?'after':'booking':null
 data.payment=data.tipPayment=held?'held':'paid'
 if(pay){data.holdMax=held;signal48(held?'held':'paid')}
 data.holdAllowance=0;data.status='confirmed';data.stage=after?'done':'waiting'
 $('termsOK').checked=false
 if(pay){
 if(params.get('request')){
 data.stage='waiting';RidePreview.patch(params.get('request'),{status:data.status,payment:data.payment,paid:Date.now(),stage:data.stage,tipCents:tip,tipKind:data.tipKind})
 render();scrollTo(0,0);return
 }
 const next=$('runDemo');next.hidden=false;next.textContent='Simular llegada y 12 minutos de espera'
 next.onclick=()=>{
 if(data.stage==='waiting'){
 data.stage='arrived';data.arrival0=Date.now()-12*60000;data.schedule=[data.arrival0]
 next.textContent='Simular embarque y fin del viaje';render();return
 }
 data.board0=Date.now()
 const amount=RideWait.current(data,data.board0-1)?.mins||0
 data.amount0=data.waitCents=amount*50
 data.stage='done';data.payment=data.tipPayment='paid'
 data.waitPayment=held?'paid':'due'
 if(held)data.holdTarget=data.cents+data.tip+data.waitCents
 next.hidden=true;render()
 }
 }
 }
 $('error').textContent=''
 render()
}
