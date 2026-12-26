// Shared 4.2 estimator. Currency inputs are USD. Monetary results use cents.
globalThis.RideModel=(()=>{
const defaults={
 mode:'itemized',perMile:.76,gas:2.91,mpg:22,maintenance:.0929,tires:.025,depreciation:.3173,
 insurance:152.75,fixed:69.58,monthlyMiles:3000,hourly:30,minimumHourly:25,startup:1.5,prep:7,boarding:3,
 stop:3,airport:7,port:8,fallbackMiles:5,fallbackMins:12,standby:45,
 minimum:14,base:4.5,mileRate:1.30,minuteRate:.35,cardPct:2.9,cardFixed:.30,discount:8,
 emptyAfter:0,baseGPS:null,dayGPS:null,change:10,useGPS:false
}
const bounds={change:[0,24],perMile:[.05,10],gas:[.1,25],mpg:[1,150],maintenance:[0,5],tires:[0,5],depreciation:[0,10],insurance:[0,30000],fixed:[0,30000],monthlyMiles:[1,50000],minimumHourly:[25,300],hourly:[25,300],startup:[0,150],prep:[0,120],boarding:[0,120],stop:[0,120],airport:[0,120],port:[0,120],fallbackMiles:[0,500],fallbackMins:[0,720],standby:[0,360],minimum:[1,500],base:[0,200],mileRate:[0,20],minuteRate:[0,10],cardPct:[0,15],cardFixed:[0,5],discount:[0,25],emptyAfter:[0,100]}
const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=180&&Math.abs(p[1])<=90
function config(v                         ={}){
 const p={...defaults}
 for(const [k,[min,max]] of Object.entries(bounds)){
 const n=v[k]??p[k]
 if(!Number.isFinite(n)||n<min||n>max)throw Error(k)
 p[k]=n
 }
 if(p.hourly<p.minimumHourly)throw Error('hourly')
 p.mode=v.mode==='flat'?'flat':'itemized'
 if(v.baseGPS!=null&&!point(v.baseGPS))throw Error('baseGPS')
 if(v.dayGPS!=null&&!point(v.dayGPS))throw Error('dayGPS')
 p.dayGPS=v.dayGPS||null;p.baseGPS=v.baseGPS||null;p.useGPS=v.useGPS===true
 return p
}
function costs(p){
 const fuel=p.gas/p.mpg,fixed=(p.insurance+p.fixed)/p.monthlyMiles
 const unit=p.mode==='flat'?p.perMile:fuel+fixed+p.maintenance+p.tires+p.depreciation
 return {unit,fuel,fixed}
}
const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago',dateStyle:'short',timeStyle:'short',hourCycle:'h23'})
const ct=ms=>fmt.format(ms).replace(' ','T')
function instant(s       )                 {
 if(!s)return
 return [5,6].map(h=>Date.parse(s+'Z')+h*3600000).find(ms=>Number.isFinite(ms)&&ct(ms)===s)
}
function traffic(time,manual){
 if(manual==='normal')return 0
 if(manual==='heavy')return .25
 if(manual==='medium')return .12
 const m=+time.slice(11,13)*60+Number(time.slice(14,16)),day=new Date(time.slice(0,10)+'T12:00Z').getUTCDay()
 if(day===0||day===6)return m>=660&&m<1140?.08:0
 return m>=420&&m<540||m>=960&&m<1140?.23:m>=360&&m<600||m>=900&&m<1200?.1:0
}
function fallback(mi,minutes,time,manual,source='model'){
 const pct=traffic(time,manual)
 return {miles:mi,minutes:Math.ceil(minutes*(1+pct)),free:minutes,source,delay:Math.ceil(minutes*pct)}
}
function weather(period){
 if(!period)return 'unknown'
 const sky=(period.shortForecast||'').toLowerCase()
 const mph=Math.max(0,...(String(period.windSpeed||'').match(/\d+/g)||[]).map(Number))
 return /thunder|tornado|hail|freezing|sleet|hurricane|blizzard|flood|snow/.test(sky)||mph>=45?'severe':/rain|shower|drizzle/.test(sky)||period.probabilityOfPrecipitation?.value>=55?'rain':'clear'
}
function zones(text){
 return {airport:/\b(iah|hou|airport|aeropuerto|intercontinental|george bush)\b/i.test(text),
 port:/cruise|crucero|port of galveston|puerto de galveston|terminal (10|16|25|28)/i.test(text)}
}
function fare(d            ,models                     =[],settings                         ={},now=Date.now()){
 const p=config(settings),{unit}=costs(p),hr=p.hourly/60
 const legs=[]
 for(const [i,time] of [d.pickup,d.back].filter(Boolean).entries()){
 const when=instant(time),a=d.inputs?.[i]||{},m=models[i]||{}
 const route=i?d.route.slice().reverse():d.route
 const travel=m.travel||(!i&&a.live?{miles:d.miles,minutes:d.minutes,source:'proxy'}:fallback(d.miles,d.minutes,time,a.traffic))
 const zonesHere=zones(route.join(' ')),pick=zones(route[0])
 const gap=i?Math.round((when-legs[0].end)/60000):null
 const stay=!!i&&gap>=0&&gap<=p.standby
 let approach=stay?{miles:0,minutes:0,source:'standby'}:m.approach||fallback(p.fallbackMiles,p.fallbackMins,time,'auto','allowance')
 const wait=stay?gap:0,prep=stay?0:p.prep
 const stopMinutes=Math.max(0,route.length-2)*p.stop
 const load=stay?0:p.boarding+Math.max(pick.airport?p.airport:0,pick.port?p.port:0)
 const returnEmpty=!!d.back&&!i?0:p.emptyAfter/100
 const reposition=m.reposition||{miles:travel.miles*returnEmpty,minutes:Math.round(travel.minutes*returnEmpty)}
 const miles=travel.miles+approach.miles+reposition.miles
 const drive=travel.minutes+stopMinutes
 const totalMins=prep+load+approach.minutes+drive+wait+reposition.minutes
 const depart=when-(prep+load+approach.minutes)*60000
 const end=when+(drive+reposition.minutes)*60000
 const tight=i&&gap>=0&&!stay&&depart<legs[0].end
 const hour=+time.slice(11,13),day=new Date(time.slice(0,10)+'T12:00Z').getUTCDay()
 const late=!a.period||a.period==='auto'?hour<6||hour>=22:['night','dawn'].includes(a.period)
 const weather=m.weather||a.weather||'unknown'
 const event=m.event??a.event
 const short=(when-now)/60000
 const factors={night:late?4:0,weekend:(day===5&&hour>=19||day===6&&hour>=17||day===0&&hour<3)?3:0,
 urgent:short>=0&&short<90?3:0,holiday:m.holiday||a.holiday?4:0,
 event:event?6:0,weather:weather==='severe'?6:weather==='rain'?3:0}
 const percent=Math.min(15,Object.values(factors).reduce((a,b)=>a+b,0))
 const fees=m.fees||{tolls:0,parking:0,access:0}
 const extras=fees.tolls+fees.parking+fees.access
 const vehicle=unit*miles,labor=totalMins*hr,start=stay?0:p.startup
 const feeFixed=i?0:p.cardFixed
 // Hourly protection is based on the whole job, including unpaid time.
 const vehicleCents=Math.round(vehicle*100),startupCents=Math.round(start*100),extraCents=Math.round(extras*100)
 const operating=vehicleCents+startupCents+extraCents
 const gross=(outlay,minutes,rate)=>Math.max(Math.ceil(p.minimum*100),Math.ceil((outlay+Math.ceil(minutes*rate*100/60)+Math.round(feeFixed*100))/(1-p.cardPct/100)))
 const floor=gross(operating,totalMins,p.minimumHourly)
 const aim=gross(operating,totalMins,p.hourly)
 const moving=travel.miles*p.mileRate+drive*p.minuteRate
 const base=Math.round(100*((stay?0:p.base)+moving+extras))
 // A long approach is a dispatch problem, not an unrestricted customer supplement.
 const standardMi=Math.min(approach.miles,3),standardMin=Math.min(approach.minutes,8)
 const normal=gross(Math.round(unit*(travel.miles+standardMi)*100)+startupCents+extraCents,prep+load+standardMin+drive+wait,p.hourly)
 const add=Math.max(0,Math.round(moving*percent))
 const fair=Math.max(normal,Math.min(base,normal+200))+Math.min(400,Math.ceil(Math.max(0,aim-normal)*.20))+add
 const ref=DR.reference(route,travel.miles)
 const baseOffer=Math.min(aim+add,fair)
 const cents=Math.max(floor,baseOffer)
 const processing=Math.round(cents*p.cardPct/100+100*feeFixed)
 const net=cents-processing-operating
 const flags=[]
 if((gap!==null&&gap<0)||tight)flags.push('overlap')
 if(!stay&&depart<now)flags.push('short')
 if(m.previousEnd&&depart<m.previousEnd&&!stay)flags.push('previous')
 if(weather==='severe')flags.push('severe')
 if(!m.weather||weather==='unknown')flags.push('forecast')
 if(approach.source==='allowance')flags.push('base')
 
 if(m.conflict)flags.push('overlap')
 if(m.tollRoad&&!fees.tolls)flags.push('toll')
 const centsOf=x=>Math.round(x*100)
 legs.push({cents,floor,base,ref,fair,baseOffer,aim,operating,when,depart:stay?legs[0].end:depart,end,travel,approach,reposition,origin:stay?'standby':m.origin||'allowance',
 miles,totalMins,drive,prep,wait,load,stopMinutes,percent,factors,weather,event:m.eventName||a.eventName||'',
 components:p.mode==='itemized'?{fuel:centsOf(miles*p.gas/p.mpg),maintenance:centsOf(miles*p.maintenance),tires:centsOf(miles*p.tires),depreciation:centsOf(miles*p.depreciation),insurance:centsOf(miles*p.insurance/p.monthlyMiles),fixed:centsOf(miles*p.fixed/p.monthlyMiles)}:null,
 vehicle:centsOf(vehicle),labor:centsOf(labor),startup:centsOf(start),processing,fees,extras:centsOf(extras),net,margin:net-centsOf(labor),
 flags:[...new Set(flags)],unit,airport:zonesHere.airport,port:zonesHere.port})
 }
 const sum=k=>legs.reduce((s,l)=>s+l[k],0)
 const floor=sum('floor'),minutes=sum('totalMins'),aim=sum('aim')
 const provided=['uber','lyft'].map(k=>d.market?.[k]).filter(n=>Number.isSafeInteger(n)&&n>=100&&n<=9999999)
 const historical=legs.every(l=>l.ref)?legs.reduce((s,l)=>s+l.ref[3],0):null
 const benchmark=provided.length?Math.min(...provided):historical
 const marketCap=benchmark?Math.floor(benchmark*(1-p.discount/100)):null
 const softCap=Math.min(sum('fair'),marketCap??Infinity)
 // A supplied equivalent XL quote can support a smaller discount, never a loss.
 const ceiling=provided.length&&floor>softCap&&floor<=Math.floor(benchmark*.99)?floor:softCap
 const viable=ceiling>=floor
 const cents=viable?Math.max(floor,Math.min(sum('baseOffer'),ceiling)):floor
 const common=cents-floor
 const weights=legs.map(l=>Math.max(0,l.cents-l.floor))
 const delta=weights.reduce((a,b)=>a+b,0)
 // One checkout covers both legs. Split the rounded percentage, never the fixed cost.
 const processing=fee({pct:p.cardPct,fixed:p.cardFixed},cents)
 let unassigned=processing
 let left=common
 legs.forEach((l,i)=>{
 const plus=i===legs.length-1?left:Math.min(left,Math.round(common*weights[i]/(delta||1)))
 l.cents=l.floor+plus;left-=plus
 l.processing=i===legs.length-1?unassigned:Math.round(l.cents*p.cardPct/100)+Math.round(p.cardFixed*100)
 unassigned-=l.processing
 l.costWithStripe=l.operating+l.processing
 l.net=l.cents-l.processing-l.operating;l.margin=l.net-l.labor
 })
 const net=sum('net'),netHour=net*60/Math.max(1,minutes)
 const suggestedHour=Math.round(netHour)/100
 const thresholdHour=hourAt({minutes,operating:sum('operating'),pct:p.cardPct,fixed:p.cardFixed},ceiling)
 const gap=Math.max(0,floor-ceiling)
 const perMinute=(p.minimumHourly/60+unit*25/60)*100
 const trim=Math.ceil(gap*(1-p.cardPct/100)/perMinute)
 return {v:42,at:now,processing,costWithStripe:sum("operating")+processing,legs,cents,floor,aim,viable,ceiling,benchmark,historical:!provided.length&&!!historical,market:d.market||{},discount:p.discount,trim,gap,thresholdHour,suggestedHour,minimumHourly:p.minimumHourly,hourly:p.hourly,operating:sum('operating'),pct:p.cardPct,fixed:p.cardFixed,net,margin:sum('margin'),miles:sum('miles'),minutes}
}
function fee(q                            ,cents       ){
 if(!cents)return 0
 return Math.round(cents*(q.pct??2.9)/100+1e-8)+Math.round(100*(q.fixed??.30))
}
function hourAt(q                                                          ,cents       ){
 const net=cents-fee(q,cents)-q.operating
 return Math.round(net*60/Math.max(1,q.minutes))/100
}
return {config,defaults,bounds,costs,point,ct,instant,traffic,fallback,weather,zones,fare,hourAt,fee}
})()
