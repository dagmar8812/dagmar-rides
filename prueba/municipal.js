// Agenda de acceso público. Las URL de salida y las coordenadas no proceden del texto iCalendar.
globalThis.RideAgenda=(()=>{
 const pages={Houston:'https://www.houstontx.gov/events',Galveston:'https://www.galvestontx.gov/calendar.aspx?CID=26'}
 // Puntos de referencia de COH SiteAddresses, municipio Houston, TX 77002.
 const sites={
 'Wortham Center, 501 Texas Avenue':[-95.365680,29.763563],
 'Hobby Center, 800 Bagby Street':[-95.369399,29.761674],
 'Jones Hall, 615 Louisiana':[-95.365080,29.760942]
 }
 const url='https://raw.githubusercontent.com/dagmar8812/dagmar-rides/main/prueba/agenda-tx.json'
 const data={}
 function merge(json){
 for(const [ciudad,fuente] of Object.entries(pages)){
 const item=json?.[ciudad],checked=item?.checked
 if(!Number.isSafeInteger(checked)||checked<1||checked>Date.now()+86400000||checked<=(data[ciudad]?.checked||0)||!Array.isArray(item.events))continue
 const events=item.events.slice(0,700).filter(e=>e&&/^tx-[a-f0-9]{20}$/.test(e.id)&&/^\d{4}-\d{2}-\d{2}$/.test(e.fecha)&&/^(?:\d{2}:\d{2})?$/.test(e.hora_inicio)&&[e.nombre,e.recinto].every(v=>typeof v==='string'&&v.length>0&&v.length<=160)).map(({id,nombre,recinto,fecha,hora_inicio})=>({
 id,nombre,recinto,fecha,hora_inicio,ciudad,fuente,origen:'City of '+ciudad,gps:ciudad==='Houston'&&Object.hasOwn(sites,recinto)?sites[recinto]:null
 }))
 if(item.events.length===events.length)data[ciudad]={checked,events}
 }
 }
 merge(globalThis.txSchedule)
 function rows(base,today){
 const all=[...base],normalize=s=>s.toLowerCase().split(',')[0].replace(/[^a-z0-9]/g,'')
 for(const feed of Object.values                               (data))for(const a of feed.events){
 if(a.fecha<today||all.some(b=>b.fecha===a.fecha&&b.hora_inicio===a.hora_inicio&&normalize(b.nombre||'')===normalize(a.nombre)&&normalize(b.recinto||'')===normalize(a.recinto)))continue
 all.push(a)
 }
 return all
 }
 function stamp(ct,stale){
 return Object.keys(pages).map(k=>{
 const at=data[k]?.checked
 return [k,at?ct(at).replace('T',' ')+' CT':'',!at||Date.now()-at>36*36e5?stale:''].filter(Boolean).join(' · ')
 }).join(' / ')
 }
 let last=0
 async function load(refresh,notify,privatePanel=false){
 if(!refresh&&last&&Date.now()-last<1800000)return
 last=Date.now()
 const get=async path=>{
 try{
 const res=await fetch(path,{referrerPolicy:'no-referrer',credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(5800)})
 if(!res.ok)return
 merge(await res.json())
 }catch{return}
 notify?.()
 }
 if(location.protocol==='file:')return
 if(privatePanel)return get('/agenda-tx.json')
 await Promise.all([get('./agenda-tx.json'),...(location.hostname==='dagmar8812.github.io'?[get(url)]:[])])
 }
 function links(el){
 el.replaceChildren()
 for(const [name,url] of Object.entries({...pages,Ticketmaster:'https://www.ticketmaster.com/discover/houston'}))RideMaps.anchor(el,name,url)
 }
 return {load,rows,stamp,links}
})()
