const demo=true
document.title='Dagmar Driver · Demo'

let exampleProfile=RideModel.config()
function examplePlan(r,overrides=[]){
 const d=JSON.parse(r.body)
 const models=[d.pickup,d.back].filter(Boolean).map((s,i)=>{
 const morning=Number(s.slice(11,13))<exampleProfile.change
 const a=overrides[i]||{}
 return {origin:a.manual?'manual':morning?'morning':'downtown',
 approach:{source:a.manual?'manual':'model',miles:a.manual?a.miles:morning?17.6:4.1,minutes:a.manual?a.minutes:morning?36:12},
 fees:{tolls:a.tolls||0,parking:a.parking||0,access:a.access||0},weather:'clear'}
 })
 return RideModel.fare({...d,market:overrides[0]?.market||{}},models,exampleProfile)
}
const sample=(n,name,route,day,time,status,cents,payment,stage='waiting',end=''):Record<string,any>&DriverWait=>{
 const date=central(Date.now()+day*86400000).slice(0,10)
 const d={preferences:{air:'cold',music:'low',chat:'quiet',size:'L',guest:n===2?{name:'Adriana León',phone:'713 555 0181',senior:true}:undefined},name,phone:'+1 713 555 01'+(10+n),email:'pasajero'+n+'@example.com',route,miles:[23,47,19,31,54,26][n],minutes:[38,65,30,55,69,42][n],pickup:date+'T'+time,back:end?date+'T'+end:'',estimate:['$63 – $74','$129 – $151','$55 – $64','$82 – $96','$145 – $171','$74 – $88'][n],details:'Estimación de ejemplo · USD. Verifica tráfico y paradas.'}
 return {id:'DR-000'+(n+1),access:'demo',created:Date.now()-n*400000,updated:Date.now()-n*400000,status,stage,payment,cents,body:JSON.stringify(d),push:'Demo',sync:'Demo'}
}
const samples=[
 sample(0,'Lucía Torres',['Houston Heights','IAH · Terminal C'],0,'16:30','pending',null,'none'),
 sample(1,'James Taylor',['Hobby Airport','Port of Galveston'],1,'10:15','pending',null,'none'),
 sample(2,'Ana Ruiz',['The Galleria','Toyota Center'],0,'19:00','confirmed',6200,'paid','waiting','23:00'),
 sample(3,'Evan Parker',['IAH · Terminal E','Downtown Houston','Sugar Land'],1,'14:10','awaiting_payment',9200,'due'),
 sample(4,'Camila Ríos',['Port of Galveston','Hobby Airport'],-1,'09:45','confirmed',15500,'paid','done'),
 sample(5,'Noah Vega',['Downtown','IAH'],-2,'11:00','confirmed',8000,'paid','done')
]
const demoPoints=[
 [[-95.398,29.798],[-95.34,29.986]],
 [[-95.278,29.654],[-94.796,29.307]],
 [[-95.461,29.741],[-95.362,29.751]],
 [[-95.34,29.985],[-95.362,29.751],[-95.631,29.597]],
 [[-94.80,29.307],[-95.279,29.654]],
 [[-95.365,29.757],[-95.34,29.986]]
]
const highway=[[-95.272,29.642],[-95.215,29.599],[-95.125,29.503],[-95.061,29.431],[-94.969,29.379],[-94.855,29.283],[-94.819,29.30]]
const north=[[-95.367,29.797],[-95.352,29.834],[-95.351,29.906],[-95.322,29.939],[-95.323,29.984]]
const samplePaths=[north,highway,[[-95.456,29.74],[-95.452,29.73],[-95.407,29.73],[-95.389,29.742],[-95.372,29.742],[-95.366,29.749]],[...north.slice().reverse(),[-95.362,29.751],[-95.391,29.742],[-95.453,29.73],[-95.511,29.695],[-95.584,29.635]],highway.slice().reverse(),north]
samples.push(sample(0,'Pablo Suárez',['Houston Heights','IAH · Terminal A'],0,'08:20','confirmed',7400,'paid','done'),sample(5,'Charlotte Gray',['Downtown','IAH'],0,'10:45','cancelled',6500,'partial'),sample(2,'Matilde Díaz',['The Galleria','Toyota Center'],-1,'13:00','confirmed',5900,'paid','done'))
const tips=[0,1000,800,0,2000,0,1200,0,500]
samples.forEach((r,i)=>{
 const d=JSON.parse(r.body),j=[0,1,2,3,4,5,0,5,2][i]
 r.id='DR-'+String(i+1).padStart(5,'0')
 d.gps=demoPoints[j];d.passengers=1+i%4;d.bags=i%4;d.flight=['UA 123','Crucero de ejemplo','','AA 432','WN 310','UA 980'][j]
 d.notes=i===0?'Puerta principal. Llevo dos maletas.':''
 if(!i)d.bags=2
 r.body=JSON.stringify(d)
 r.created=RideModel.instant(d.pickup)-86400000
 if(['paid','partial'].includes(r.payment))r.paid=r.created+300000
 r.pricing=examplePlan(r)
 if(tips[i])Object.assign(r,{tipKind:i===4||i===6?'after':'booking',tipCents:tips[i],tipPayment:r.payment==='paid'?'paid':'due',tipCreated:r.created})
 if(i===7)Object.assign(r,{who:'passenger',refund:3250,returned:3250,refundState:'succeeded',fee:3250})
})
function sampleMap(r,back){
 const points=JSON.parse(r.body).gps
 const index=[0,1,2,3,4,5,0,5,2,2][Number(r.id.slice(3))-1]
 const path=[points[0],...samplePaths[index],points.at(-1)]
 if(back){points.reverse();path.reverse()}
 return {points,path,source:'Demo'}
}

const timerExample=sample(2,'Sofía León',['The Galleria','Toyota Center'],0,'13:30','confirmed',5800,'paid','arrived')
timerExample.id='DR-00010';timerExample.arrival0=Date.now()-12*60000-18000
let demoD=JSON.parse(timerExample.body);demoD.pickup=central(timerExample.arrival0);demoD.gps=demoPoints[2];demoD.passengers=2;demoD.bags=1
timerExample.body=JSON.stringify(demoD);timerExample.paid=timerExample.arrival0-900000
samples.unshift(timerExample)
for(const item of samples){
 const d=JSON.parse(item.body)
 d.schedule=[d.pickup,d.back].filter(Boolean).map(RideModel.instant);d.grace=d.schedule.map((_,i)=>{const z=RideModel.zones(i?d.route.at(-1):d.route[0]);return z.airport||z.port?15:5});d.waitPolicy='W43';item.body=JSON.stringify(d)
}
function demoCancellation47(r){
 const d=JSON.parse(r.body)
 if(!RideWait.current({...r,d})||r.status!=='confirmed'||!['arrived','return_arrived'].includes(r.stage))return {}
 const q=r.pricing||examplePlan(r),idx=returning(r)?1:0
 const opts={total:r.cents,returnCents:d.back?Math.round(r.cents*q.legs[1].cents/q.cents):0,first:d.schedule[0],second:d.schedule[1],paidAt:r.paid,stage:r.stage,arrivedAt:r['arrival'+idx],now:Date.now()}
 const cancellation=DR.cancel({...opts,driver:true})
 if(cancellation&&r.tipKind==='booking')cancellation.refund+=r.tipCents||0
 return {cancellation,absence:RideWait.canCancel({...r,d})?DR.noShow(opts):null}
}
function simulate(action,d){
 if(typeof globalThis.matchMedia==='function'&&action==='list'){
 for(let i=samples.length-1;i>=0;i--)if(samples[i].demo)samples.splice(i,1)
 for(const r of RidePreview.list().reverse()){
 const b=JSON.parse(r.body)
 b.schedule=[b.pickup,b.back].filter(Boolean).map(RideModel.instant)
 b.grace=b.schedule.map((_,i)=>{const z=RideModel.zones(i?b.route.at(-1):b.route[0]);return z.airport||z.port?15:5})
 r.body=JSON.stringify(b)
 if(b.tip){r.tipCents=b.tip;r.tipKind='booking'}
 samples.unshift(r)
 }
 }
 if(action==='list')return samples.map(x=>({...x,...demoCancellation47(x),pricing:x.pricing||examplePlan(x)}))
 if(action==='profile')return {profile:exampleProfile}
 if(action==='saveProfile'){exampleProfile=d.profile;return {}}
 if(action==='gps')return {}
 if(action==='settings')return {}
 const r=samples.find(x=>x.id===d.id)
 if(action==='interrupt'){Object.assign(r,{status:'cancelled',payment:d.refund<r.cents?'partial':'refunded',who:'driver',fee:0,refund:d.refund,refundState:'succeeded'});return {}}
 if(action==='redirect'){
 const o=JSON.parse(r.body),i=+(r.stage==='return_riding'),j=i?0:o.route.length-1
 o.route[j]=d.address;o.gps[j]=d.xy;o.miles=d.miles;o.minutes=d.minutes;r.body=JSON.stringify(o);r['newDestination'+i]=d.address;r['changedMinutes'+i]=d.minutes;r.routeCredit=(r.routeCredit||0)+500;return {}
 }
 if(action==='map'&&r.demo){const b=JSON.parse(r.body);return {points:d.back?[...b.gps].reverse():b.gps,path:d.back?b.routePath?.slice().reverse():b.routePath,miles:b.miles,minutes:b.minutes}}
 if(action==='map')return sampleMap(r,d.back)
 if(action==='reprice')r.pricing=examplePlan(r,d.overrides)
 if(action==='simulatePaid'){r.status='confirmed';r.payment='paid';r.paid=Date.now()}
 if(action==='approve'){r.approvedAt=Date.now();r.pricing=r.pricing||examplePlan(r);r.status='awaiting_payment';r.cents=d.cents;r.payment='due'}
 if(action==='advance'){
 const i=r.stage.startsWith('return_')?1:0
 if(r.stage.endsWith('enroute'))r['arrival'+i]=Date.now()
 if(r.stage.endsWith('arrived')){
 const w=RideWait.current({...r,d:JSON.parse(r.body)})
 r['board'+i]=Date.now();r['amount'+i]=w?.cents||0;r.waitCents=(r.amount0||0)+(r.amount1||0);r.waitPayment='due'
 }
 }
 if(action==='advance')r.stage=({waiting:'enroute',enroute:'arrived',arrived:'riding',riding:JSON.parse(r.body).back?'return_wait':'done',return_wait:'return_enroute',return_enroute:'return_arrived',return_arrived:'return_riding',return_riding:'done'})[r.stage]
 if(action==='cancelWait'||action==='absence'){
 const absence=action==='absence',proposal=demoCancellation47(r)[absence?'absence':'cancellation']
 if(!proposal||proposal.refund!==d.refund||proposal.fee!==d.fee||!RideWait.canCancel({...r,d:JSON.parse(r.body)})||(absence?!d.attested:!d.confirmed||d.stage!==r.stage))throw Error('Actualiza la reserva.')
 Object.assign(r,{status:'cancelled',payment:!d.refund?'paid':d.refund<r.cents?'partial':'refunded',who:absence?'absence':'driver',fee:d.fee,refund:d.refund,refundState:d.refund?'succeeded':'none'})
 }
 if(action==='cancelled'){r.status='cancelled';if(r.payment==='paid')Object.assign(r,{payment:'refunded',who:'driver',fee:0,refund:r.cents+(r.tipCents||0),refundState:'succeeded'})}
 if(r.demo){
 if(action==='delete')RidePreview.forget(r.id)
 else if(['approve','advance','cancelled','simulatePaid'].includes(action))RidePreview.patch(r.id,r)
 }
 if(action==='delete')samples.splice(samples.indexOf(r),1)
 return {}
}
