// The preview stores only the route and simulated status in this tab. No contact data or payment credentials.
globalThis.RidePreview=(()=>{
 const key='rides.preview.requests.v1'
 let channel
 const list=()=>{try{return JSON.parse(sessionStorage.getItem(key)||'[]').filter(x=>Date.now()-x.created<86400000)}catch{return []}}
 const get=id=>list().find(r=>r.id===id)
 const watch=new Set<(row:Record<string,unknown>)=>void>()
 function write(r,broadcast=true){
  const all=list().filter(x=>x.id!==r.id)
  if(!r.deleted)all.unshift(r)
  sessionStorage.setItem(key,JSON.stringify(all.slice(0,15)))
  if(broadcast)channel?.postMessage(r)
  else for(const f of watch)f(r)
 }
 if(typeof globalThis.matchMedia==='function'&&typeof BroadcastChannel==='function'&&location.protocol!=='file:'&&(typeof config==='undefined'||!config.api)){
  channel=new BroadcastChannel('rides.demo.changes.v1')
  channel.onmessage=e=>{if(e.data?.id&&e.data.demo===true)write(e.data,false)}
 }
 const patch=(id,changes)=>{const r=get(id);if(r)write({...r,...changes,updated:Date.now()})}
 function create(d){
  const {route,routePath,gps,pickup,back,passengers,bags,miles,minutes,inputs,estimate,tip,comm,language,preferences}=d
  const id=crypto.randomUUID(),created=Date.now()
  const demoRider65=['alex','ana'].includes(d.demoRider65)?d.demoRider65:undefined
  const body=JSON.stringify({demoRider65,route,routePath,gps,pickup,back,passengers,bags,miles,minutes,inputs,estimate,tip,comm,language,preferences:{...preferences,guest:undefined},name:demoRider65==='ana'?'Ana Díaz · Demo':'Alex Morgan · Demo',email:demoRider65==='ana'?'ana@example.com':'alex@example.com',phone:demoRider65==='ana'?'+17135550121':'+17135550120',tipPolicy:'T44',waitPolicy:'W43'})
  write({demo:true,id,created,updated:created,status:'pending',stage:'waiting',payment:'none',body,access:'demo',push:'Demo',sync:'Demo'})
  return id
 }
 return {get,list,watch,create,patch,forget:id=>patch(id,{deleted:true}),path:r=>({pending:'pending',awaiting_payment:'payment',confirmed:'myreservations'}[r.status]||'myreservations')+'.html?request='+encodeURIComponent(r.id)}
})()
