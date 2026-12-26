/* Shared passenger/driver pricing, version 4.1. Prices in integer US cents. */
globalThis.DR=(()=>{
const policy='DR-2026-12-v2'
const schedule=[[60,0],[30,35],[15,50],[-Infinity,75]]
const refs                                =[
 ['IAH → Houston',21,30,7900],['HOU → Houston',17,29,5800],
 ['HOU → Galveston',42,52,10700],['Houston → Galveston',54,64,18000]
]
function reference(route         ,miles       ){
 if(route.length!==2)return null
 const [a,b]=route.map(x=>x.toLowerCase()),airport=/\biah\b|bush intercontinental/.test(a)?1:/\bhou\b|hobby airport/.test(a)?2:0
 if(/\b(iah|hou)\b|airport|intercontinental/.test(b))return null
 const index=/galveston/.test(b)?(airport===2?2:!airport&&/houston/.test(a)?3:-1):/houston/.test(b)?airport-1:-1
 const ref=refs[index]
 return ref&&Math.abs(miles/ref[1]-1)<=.15?ref:null
}
function leg({time,miles,minutes,route,traffic,weather,holiday,event,live,period}                                                                                                                                                      ){
 const h=Number(time.slice(11,13)),wd=new Date(time.slice(0,10)+'T12:00Z').getUTCDay()%6!==0
 const rush=wd&&((h>=7&&h<9)||(h>=16&&h<19))
 const night=!period||period==='auto'?h<6||h>=22:period==='dawn'||period==='night'
 const tr=live?0:traffic==='heavy'?7:traffic==='medium'?3:traffic==='normal'?0:rush?7:wd&&(h===6||h===9||h===15||h===19)?3:0
 const wx=weather==='severe'?6:weather==='rain'?3:0
 const factors=[night?4:0,tr,wx,event?6:0,holiday?4:0]
 const percent=Math.min(15,factors.reduce((a,b)=>a+b,0))
 const duration=minutes+Math.max(0,route.length-2)*3
 const floor=Math.max(1400,Math.ceil((76*miles*1.2+40*(duration+10)+30)/.971))
 const base=Math.round((450+130*miles+35*duration)*(100+percent)/100)
 const ref=reference(route,miles)
 const target=ref?Math.floor(.9*ref[3]):Infinity
 return {floor,base,ref,percent,factors,cents:Math.max(floor,Math.min(base,target))}
}
function quote(d            ){
 const legs=[d.pickup,d.back].filter(Boolean).map((time,i)=>{
 const a=d.inputs?.[i]||{}
 return leg({time,miles:d.miles,minutes:d.minutes,route:i?d.route.slice().reverse():d.route,traffic:a.traffic,weather:a.weather,period:a.period,live:!i&&a.live===true,event:a.event===true,holiday:a.holiday===true})
 })
 return {legs,cents:legs.reduce((s,a)=>s+a.cents,0),floor:legs.reduce((s,a)=>s+a.floor,0)}
}
function cancel({total,returnCents=0,first,second,paidAt,stage,arrivedAt,driver,now}            ){
 const back=stage.startsWith('return_')
 if(['riding','return_riding','done'].includes(stage))return null
 const time=back?second:first
 const minutes=(time-now)/60000
 const basis=back?returnCents:total-returnCents
 const late=now>time+600000&&(!arrivedAt||arrivedAt>time+600000)
 const free=driver||!paidAt||now-paidAt<300000||late
 const [,rate]=free?schedule[0]:schedule.find(([lower])=>minutes>=lower)
 const fee=Math.round(basis*rate/100)
 return {rate,basis,fee,refund:paidAt?(back?returnCents:total)-fee:0,late,back}
}
function noShow(opts            ){
 const p=cancel(opts)
 if(!p||p.late||!opts.paidAt||!opts.arrivedAt||!['arrived','return_arrived'].includes(opts.stage)||opts.now-opts.paidAt<300000)return null
 const t=p.back?opts.second:opts.first
 if(opts.now<Math.max(opts.arrivedAt,t)+600000)return null
 return {...p,rate:100,fee:p.basis,refund:p.refund+p.fee-p.basis}
}
return {policy,schedule,refs,reference,leg,quote,cancel,noShow}
})()
