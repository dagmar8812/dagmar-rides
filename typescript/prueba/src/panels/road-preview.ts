// Public demo only. No account keys, rider contact data or location pins.
const demoRoads=(()=>{
 let script
 async function lookup(points,traffic,depart,host){
  if(!points.every(RideMaps.valid)||points.length<2)throw Error()
  let data
  if(traffic){
   if(points.length!==2||!previewMapConfig.traffic)throw Error()
   if(!window.turnstile){
    script||=new Promise((resolve,reject)=>{
     const tag=document.createElement('script')
     tag.onload=resolve;tag.onerror=reject;tag.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
     document.head.append(tag)
    })
    await Promise.race([script,new Promise((_,fail)=>setTimeout(fail,12000))])
   }
   let widget
   const turnstileToken=await new Promise((resolve,reject)=>{
    const timeout=setTimeout(reject,90000)
    widget=turnstile.render(host,{sitekey:previewMapConfig.siteKey,size:'compact',callback:t=>{clearTimeout(timeout);resolve(t)},'error-callback':()=>{clearTimeout(timeout);reject()}})
   }).finally(()=>{if(widget!=null)turnstile.remove(widget)})
   if(!host.isConnected)throw Error()
   const res=await fetch(previewMapConfig.traffic,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({origin:points[0],destination:points.at(-1),turnstileToken,departAt:depart?new Date(depart).toISOString():null}),signal:AbortSignal.timeout(12000)})
   if(!res.ok)throw Error()
   const j=await res.json()
   data=[{geometry:j.geometry,distance:j.distanceMeters,duration:j.durationSeconds,trafficDelaySeconds:j.trafficDelaySeconds}]
  }else{
   const u=previewMapConfig.routing+points.map(p=>p.join(',')).join(';')+'?alternatives=true&geometries=geojson&overview=simplified'
   const res=await fetch(u,{signal:AbortSignal.timeout(8500),referrerPolicy:'origin'})
   if(!res.ok)throw Error()
   data=(await res.json()).routes
  }
  const choices=data.filter(x=>x.duration>0&&x.distance>0&&x.geometry?.coordinates?.length>1&&x.geometry.coordinates.every(RideMaps.valid)).slice(0,3).map(x=>({
   source:traffic?'TomTom':'OSRM',points,path:x.geometry.coordinates.filter((_,i,a)=>i%Math.ceil(a.length/1800)===0||i===a.length-1),
   minutes:Math.ceil(x.duration/60),miles:x.distance/1609.344,trafficDelaySeconds:x.trafficDelaySeconds,planned:!!depart,departure:depart||Date.now(),checked:Date.now()
  })).sort((a,b)=>a.minutes-b.minutes)
  if(!choices.length)throw Error()
  return choices
 }
 // The public example synchronizes only computed road lines. Never GPS.
 const preview='rides.tour.houston.v1'
 const sample=id=>id==='DR-00003'
 let channel
 function start(){
  if(!channel&&typeof BroadcastChannel==='function'&&location.protocol!=='file:')channel=new BroadcastChannel(preview)
 }
 function share(r,leg,choice,index){
  if(!r.demo&&!sample(r.id))return
  const map={...r.shared,[leg]:{...choice,index,revision:crypto.randomUUID()}}
  r.shared=map
  if(r.demo){RidePreview.patch(r.id,{shared:map});return}
  start()
  try{sessionStorage.setItem(preview,JSON.stringify(map))}catch{}
  channel?.postMessage(map)
  if(channel)channel.onmessage=e=>{if(e.data==='read')channel.postMessage(map)}
 }
 function listen(apply){
  start()
  const valid=x=>x&&typeof x==='object'&&Object.values<{checked:number,path:unknown[],points:unknown[]}>(x).every(c=>c?.checked>Date.now()-3600000&&Array.isArray(c.path)&&c.path.length<=2000&&c.path.every(RideMaps.valid)&&c.points?.length===2&&c.points.every(RideMaps.valid))
  if(channel){
   channel.onmessage=e=>{if(valid(e.data)){try{sessionStorage.setItem(preview,JSON.stringify(e.data))}catch{}apply(e.data)}}
   channel.postMessage('read')
  }
  try{const x=JSON.parse(sessionStorage.getItem(preview));if(valid(x))apply(x)}catch{}
 }
 return {lookup,share,listen}
})()
