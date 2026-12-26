/* Fixed access points are approximate. Named venues in the event feed supplement the local list. */
globalThis.DagmarPlaces=(()=>{
 const popular:[string,string,number,number,string?][]=[
 ['IAH · George Bush Intercontinental Airport','Houston, TX',-95.3414,29.987,'aeropuerto iah bush international vuelos intercontinental airport'],
 ['HOU · William P. Hobby Airport','Houston, TX',-95.2789,29.654,'aeropuerto hobby vuelos aeropuerto hou'],
 ['Port of Galveston · Cruise terminals','Galveston, TX',-94.7963,29.3073,'puerto cruceros port terminal embarque ships'],
 ['Downtown Houston · Main Street Square','Houston, TX',-95.36525,29.75659,'centro downtown centro de houston'],
 ['The Galleria','Houston, TX',-95.461,29.7405,'mall galeria shopping centro comercial'],
 ['Toyota Center','Houston, TX',-95.3621,29.7508,'rockets basketball concierto'],
 ['NRG Stadium','Houston, TX',-95.4107,29.6847,'estadio nfl texans rodeo'],
 ['George R. Brown Convention Center','Houston, TX',-95.3573,29.752,'grb convenciones convencion'],
 ['Space Center Houston','Houston, TX',-95.098,29.5519,'nasa espacio museo'],
 ['Discovery Green','Houston, TX',-95.3595,29.753,'parque park'],
 ['Texas Medical Center','Houston, TX',-95.397,29.707,'hospital centro medico'],
 ['Houston Zoo','Houston, TX',-95.39,29.714,'zoologico hermann park'],
 ['The Strand','Galveston, TX',-94.795,29.307,'historico centro'],
 ['Moody Gardens','Galveston, TX',-94.8531,29.274,'jardines hotel'],
 ['Galveston Island Historic Pleasure Pier','Galveston, TX',-94.7899,29.287,'playa muelle mar']
 ]
 const simplify=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
 const tidy=x=>typeof x==='string'?x.trim().replace(/\s+/g,' '):''
 const join=(...x)=>[...new Set(x.map(tidy).filter(Boolean))].join(', ')
 const valid=p=>RideModel.point(p)&&Math.abs(p[1])<85
 const provider='Photon · © OpenStreetMap'
 function photonRows(payload,q){
 if(!Array.isArray(payload?.features))throw Error('invalid response')
 return payload.features.flatMap(f=>{
 const a=f?.properties||{},xy=f?.geometry?.coordinates
 if(String(a.countrycode).toUpperCase()!=='US'||!valid(xy)||f.geometry.type&&f.geometry.type!=='Point')return []
 const number=tidy(String(a.housenumber||'')),street=[number,tidy(a.street)].filter(Boolean).join(' ')
 const city=tidy(a.city)||tidy(a.locality)||tidy(a.district)||tidy(a.county)
 const state=[tidy(a.state),tidy(a.postcode)].filter(Boolean).join(' ')
 const venue=tidy(a.name),full=!!(number&&a.street)
 const place=full&&/^\d/.test(q)?street:venue||street||city||state
 const area=join(place!==venue?venue:'',place!==street?street:'',place!==city?city:'',place!==state?state:'')
 if(!place)return []
 return [{name:place,area,xy,city,state:tidy(a.state),zip:tidy(a.postcode),remote:true,provider,number,street,full,wide:['city','county','state','district','postcode','locality'].includes(a.type),road:a.type==='street'}]
 })
 }
 // A coordinate is a candidate, never proof of postal delivery. Keep unit numbers off lookup requests.
 const cleanQuery=s=>tidy(s).replace(/(?:,?\s+(?:apartment|apt\.?|suite|ste\.?|unit|apto\.?|apartamento|piso|floor|fl\.)\s*#?\s*[\w-]+|\s+#\s*[\w-]+)/ig,'').replace(/,?\s+(?:USA|United States|Estados Unidos)$/i,'').trim().slice(0,150)
 const canonical=s=>simplify(s).replace(/\b(street|road|avenue|drive|lane|boulevard|highway|parkway|freeway|court|place|square|circle|terrace|northwest|northeast|southwest|southeast|north|east|south|west|texas)\b/g,w=>({street:'st',road:'rd',avenue:'ave',drive:'dr',lane:'ln',boulevard:'blvd',highway:'hwy',parkway:'pkwy',freeway:'fwy',court:'ct',place:'pl',square:'sq',circle:'cir',terrace:'ter',northwest:'nw',northeast:'ne',southwest:'sw',southeast:'se',north:'n',east:'e',south:'s',west:'w',texas:'tx'}[w]))
 const stateNames='alabama alaska arizona arkansas california colorado connecticut delaware district_of_columbia florida georgia hawaii idaho illinois indiana iowa kansas kentucky louisiana maine maryland massachusetts michigan minnesota mississippi missouri montana nebraska nevada new_hampshire new_jersey new_mexico new_york north_carolina north_dakota ohio oklahoma oregon pennsylvania rhode_island south_carolina south_dakota tennessee texas utah vermont virginia washington west_virginia wisconsin wyoming'.split(' ')
 const states='al ak az ar ca co ct de dc fl ga hi id il in ia ks ky la me md ma mi mn ms mo mt ne nv nh nj nm ny nc nd oh ok or pa ri sc sd tn tx ut vt va wa wv wi wy'.split(' ')
 const cities={'the woodlands':[30.17,-95.46],'sugar land':[29.62,-95.63],'league city':[29.51,-95.09],'missouri city':[29.62,-95.54],'texas city':[29.38,-94.91],pasadena:[29.69,-95.21],pearland:[29.56,-95.29],richmond:[29.58,-95.76],cypress:[29.97,-95.7],humble:[29.999,-95.26],spring:[30.08,-95.42],tomball:[30.1,-95.62],conroe:[30.31,-95.46],baytown:[29.74,-94.98],rosenberg:[29.56,-95.81],friendswood:[29.53,-95.2],stafford:[29.62,-95.56],houston:[29.76,-95.37],galveston:[29.3,-94.79],katy:[29.79,-95.82],dallas:[32.78,-96.8],austin:[30.27,-97.74],'san antonio':[29.42,-98.49],'fort worth':[32.75,-97.33],'el paso':[31.76,-106.49],'corpus christi':[27.8,-97.4],lubbock:[33.58,-101.86]}
 function analyze(raw){
 const q=canonical(cleanQuery(raw)),words=q.split(' '),numeric=/^\d+[a-z]? /.test(q)
 const number=numeric?words[0]:'',zip=q.match(/(?:^| )(\d{5})(?: \d{4})?$/)?.[1]
 const end=zip?q.slice(0,q.lastIndexOf(zip)).trim().split(' ').pop():words.at(-1)
 const state=states.includes(end)&&(!['ct','la','in','or','de','mt'].includes(end)||!!zip||/,[ ]*[A-Za-z]{2}$/.test(raw))?end:''
 const core=q.replace(/(?:^| )\d{5}(?: \d{4})?$/,'').replace(/(?:^| )tx$/,'')
 const city=(!state||state==='tx')&&Object.keys(cities).find(k=>core===canonical(k)||core.endsWith(' '+canonical(k)))||undefined
 const national=Boolean((state&&state!=='tx')||(zip&&!/^(7[5-9]|885|733)/.test(zip))||!city&&!state&&/\b(california|florida|new york|nevada|illinois|washington dc|boston|miami|los angeles|chicago|atlanta|denver|seattle|oregon|arizona|louisiana|oklahoma)$/.test(q)&&(!numeric||q.split(' ').length>2))
 return {q,words,number,zip,state,city,national,bias:national?null:cities[city]||cities.houston}
 }
 const houston='https://services.arcgis.com/NummVBqZSIJKUeVR/ArcGIS/rest/services/COH_SiteAddresses/FeatureServer/0/query'
 function cityRequest(raw){
 const {q,number,zip,national,city}=analyze(raw)
 if(national||!number||number.length>7||zip&&!/^77/.test(zip)||city&&!['houston','katy'].includes(city))return
 // Only an alphanumeric house number and a short street prefix are sent to the city.
 const parts=q.split(' ').slice(1)
 if(/^[nsew]{1,2}$/.test(parts[0])&&parts.length>1)parts.shift()
 const prefix=parts[0]
 if(!/^[a-z0-9]{2,30}$/.test(prefix)||!/^\d+[a-z]?$/.test(number))return
 return houston+'?'+new URLSearchParams({where:"addrnum='"+number.toUpperCase()+"' AND roadname LIKE '"+prefix.toUpperCase()+"%'",outFields:'fulladdr,addrnum,roadname,municipality,zipcode,state,status',outSR:'4326',resultRecordCount:'20',f:'json'})
 }
 function cityRows(json){
 if(!Array.isArray(json?.features))throw Error('Houston address service')
 return json.features.flatMap(f=>{
 const a=f.attributes||{},xy=[f.geometry?.x,f.geometry?.y],name=tidy(a.fulladdr),number=tidy(String(a.addrnum||''))
 if(!valid(xy)||xy[0]<-96.3||xy[0]>-94.4||xy[1]<29||xy[1]>31||!name||!number||a.state!=='TX'||!['COH','CNTY','CP','OOR'].includes(a.status))return []
 const area=join(a.municipality,'TX '+(a.zipcode||''))
 return [{name,area,street:name,number,xy,remote:true,country:'US',city:tidy(a.municipality),state:'TX',zip:String(a.zipcode||''),provider:'City of Houston · COHGIS',full:true,municipal:true}]
 })
 }
 // Read the municipality, never the street or business name, for geographic sorting.
 function region(a){
 const parts=String(a.area||'').split(',').map(canonical)
 const state=canonical(a.state||parts.at(-1)).replace(/\b\d{5}.*$/,'').trim()
 const city=canonical(a.city||parts.at(-2)||'').replace(/ tx$/,'')
 const zip=String(a.zip||String(a.area||'').match(/\b\d{5}\b/)?.[0]||'')
 const texas=state==='tx'||!state&&/^(7[5-9]|885|733)/.test(zip)
 const houston=texas&&(city==='houston'||!city&&/^770/.test(zip))
 return {town:city,tx:texas,zone:houston?0:texas?1:2,postcode:zip}
 }
 function rank(query,events=[],extra=[]){
 const {q,words,number,city,state,zip,national,bias}=analyze(query)
 const list:{name:string,area:string,xy:number[],tags:string,event?:string}[]=popular.map(([name,area,x,y,tags])=>({name,area,xy:[x,y],tags}))
 for(const a of events){
 if(a.oculto||!a.recinto||!valid(a.gps))continue
 list.push({name:a.recinto,area:a.ciudad+', TX',xy:a.gps,tags:a.nombre,event:a.nombre})
 }
 const ranked=[]
 for(const [i,a] of [...extra,...list].entries()){
 const name=canonical(a.name),data=canonical([a.name,a.street,a.area,a.tags].join(' ')),street=canonical(a.street)
 if(!name||!valid(a.xy)||a.country&&a.country!=='US'||!a.remote&&!words.every(w=>data.includes(w)))continue
 const tokens=data.split(' '),{town,tx:isTX,zone,postcode}=region(a)
 if(zip&&postcode&&postcode.slice(0,5)!==zip)continue
 if(city&&town&&town!==canonical(city)&&!a.wide)continue
 if(state&&state!=='tx'&&a.remote&&!tokens.includes(state)&&!(' '+data+' ').includes(' '+canonical(stateNames[states.indexOf(state)].replaceAll('_',' '))+' '))continue
 if(number&&a.number&&simplify(a.number)!==number)continue
 if(number&&!a.full&&!a.road&&!a.wide)continue
 if(number&&a.full&&street&&!street.split(' ').some(w=>w.startsWith(words[1]))&&!/^([nsew]{1,2}|[0-9]+)$/.test(words[1]))continue
 if(city&&number&&!data.includes(canonical(city)))continue
 if(number&&zip&&a.full&&/\b\d{5}\b/.test(canonical(a.area))&&!tokens.includes(zip))continue
 if(number&&a.full&&street&&/^[nsew]{1,2}$/.test(words[1])&&words[2]?.length>=2&&!street.split(' ').some(t=>t.startsWith(words[2])))continue
 if(number&&a.road&&words[1].length>=3&&!data.split(' ').some(t=>t.startsWith(words[1])))continue
 if(a.municipal&&(national||!words.every(w=>tokens.some(t=>t.startsWith(w)))))continue
 if((state&&state!=='tx'||national)&&isTX&&!city)continue
 if(state==='tx'&&a.remote&&!isTX)continue
 const match=words.filter(w=>tokens.some(t=>t.startsWith(w))).length
 const near=bias?Math.hypot((a.xy[0]-bias[1])*96,(a.xy[1]-bias[0])*111):Infinity
 const exact=!!number&&a.full&&simplify(a.number)===number
 const score=(a.remote?55:45)+(name===q?48:name.startsWith(q)?21:name.includes(q)?13:0)
   +match/words.length*35+(a.full?9:0)+(exact?52:0)+(a.wide||a.road?-28:0)+(isTX&&!national?13:0)
   +(a.provider==='TomTom'?10:0)+(a.municipal?3:0)+(near<55?23-near*.22:near<180?6:0)+(city&&data.includes(canonical(city))?26:0)
   +(zip?(tokens.includes(zip)?55:-20):0)+(state&&tokens.includes(state)?27:0)-i*.45
 const inTown=town&&(q===town||q.endsWith(' '+town)||q.endsWith(' '+town+' '+state))
 const priority=zip&&postcode===zip?-3:city&&canonical(city)===town?-2:inTown?-1:national?2:zone
 ranked.push({...a,score,priority,zone})
 }
 const results=[]
 for(const a of ranked.sort((a,b)=>a.priority-b.priority||b.score-a.score)){
 if(results.some(b=>{
 const d=Math.hypot(b.xy[0]-a.xy[0],b.xy[1]-a.xy[1])
 const same=canonical(a.name)===canonical(b.name)
 return !!number&&a.full&&b.full&&d<.005&&canonical(a.street)===canonical(b.street)||same&&(canonical(a.area)===canonical(b.area)||d<.002)||d<.0012&&a.full&&b.full&&canonical(a.street)===canonical(b.street)||d<.00012&&(!a.full||!b.full)
 }))continue
 results.push(a)
 if(results.length===24)break
 }
 return results
 }
 const searches=new Map()
 async function lookup(raw,source,backend,signal,progress){
 if(globalThis.RideMaps?.external(raw)||globalThis.RideMaps?.point(raw))return []
 const q=cleanQuery(raw),a=analyze(q)
 if(q.length<3)return []
 const key=[q.toLowerCase(),source,backend].join('|'),cached=searches.get(key)
 if(cached&&Date.now()-cached.time<60000)return cached.rows
 const options:RequestInit={referrerPolicy:'no-referrer',cache:'no-store',credentials:'omit'}
 const each=async(url,parse,post,ms)=>{
 const ctl=new AbortController(),stop=()=>ctl.abort()
 if(signal.aborted)throw Error('cancelled')
 signal.addEventListener('abort',stop,{once:true})
 const timer=setTimeout(stop,ms)
 try{
 const r=await fetch(url,{...options,signal:ctl.signal,...(post?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q,...(a.city?{city:a.city}:{}),national:a.national})}:{})})
 if(!r.ok)throw Error('provider')
 return parse(await r.json())
 }finally{clearTimeout(timer);signal.removeEventListener('abort',stop)}
 }
 let rows=[],success=false
 const add=data=>{success=true;rows=rows.concat(data);if(!signal.aborted&&data.length)progress?.(rows)}
 if(backend)try{
 const items=await each(backend,d=>d.items.filter(x=>valid(x.xy)&&x.country==='US'&&tidy(x.name)).map(x=>({...x,remote:true,provider:x.source==='Census'?'U.S. Census Bureau':'TomTom'})),true,5500)
 add(items)
 }catch{}
 if(!signal.aborted&&(!rows.length||a.number&&!rank(q,[],rows).some(r=>r.full&&!r.estimated)||!rank(q,[],rows).length)){
 const params=new URLSearchParams({q,countrycode:'US',limit:'16',...(a.bias?{lat:a.bias[0],lon:a.bias[1]}:{})})
 const tasks=[]
 if(source)tasks.push(each(source.replace(/\/+$/,'')+'/api/?'+params,d=>photonRows(d,q),false,6250).then(add))
 const url=cityRequest(q)
 if(url)tasks.push(each(url,cityRows,false,5750).then(add))
 await Promise.allSettled(tasks)
 }
 if(!success||signal.aborted)throw Error('unavailable')
 if(rows.length){
 for(const [k,v] of searches)if(Date.now()-v.time>60000)searches.delete(k)
 if(searches.size>=12)searches.delete(searches.keys().next().value)
 searches.set(key,{time:Date.now(),rows})
 }
 return rows
 }
 function attach({field,list,current,events,select,source,labels,backend}){
 field.stopSearch?.()
 let timer,rev=0,menu=[],focus=-1,controller,blurTimer,busy=false,enter=false
 const more=document.createElement('div')
 more.className='findMaps47'
 list.after?.(more)
 function alternate(q,explain=false){
 more.replaceChildren()
 if(!q||!globalThis.RideMaps||RideMaps.external(q)||RideMaps.point(q))return
 const url=RideMaps.query(cleanQuery(q))
 const a=RideMaps.anchor(more,labels('googleSearch47'),url,'outside47')
 if(a){a.title=labels('googlePrivate47');a.onmousedown=e=>e.preventDefault()}
 if(explain)tag('small',more,labels('googleHelp47'))
 }
 const id='places-'+current
 list.id=id;list.setAttribute('role','listbox')
 field.setAttribute('role','combobox');field.setAttribute('aria-controls',id);field.setAttribute('aria-autocomplete','list');field.setAttribute('aria-expanded','false')
 field.setAttribute('enterkeyhint','search');field.setAttribute('spellcheck','false')
 field.setAttribute('autocorrect','off');field.placeholder=labels('placeHint')
 const tag=(type:string,parent:HTMLElement,content?:string,cls?:string)=>{const n=document.createElement(type) as Control;if(content)n.textContent=content;n.className=cls||'';parent.append(n);return n}
 const close=()=>{rev++;clearTimeout(timer);clearTimeout(blurTimer);controller?.abort();list.replaceChildren();focus=-1;menu=[];busy=false;enter=false;field.setAttribute('aria-expanded','false');field.removeAttribute('aria-activedescendant')}
 field.stopSearch=()=>{close();more.remove()}
 field.onpaste=e=>{
 const raw=e.clipboardData?.getData('text/plain')?.trim()
 if(!raw||!globalThis.RideMaps||!RideMaps.external(raw))return
 e.preventDefault()
 const xy=RideMaps.point(raw)
 if(xy){field.value=RideMaps.coord(xy);field.oninput({inputType:'insertFromPaste'})}
 else {field.setCustomValidity(labels('googleError47'));field.reportValidity();field.setCustomValidity('')}
 }
 const choose=a=>{if(!a)return;close();more.replaceChildren();field.dataset.chosen='1';field.blur?.();select(join(a.name,a.area).slice(0,250),a.xy,a)}
 function show(rows,loading=false,failed=false){
 list.replaceChildren();focus=-1;menu=rows;busy=loading
 field.removeAttribute('aria-activedescendant')
 field.setAttribute('aria-expanded','true')
 for(const [i,item] of rows.entries()){
 const b=tag('button',list,null,'placeItem')
 b.type='button';b.id=id+'-'+i;b.tabIndex=-1;b.setAttribute('role','option');b.setAttribute('aria-selected','false')
 tag('span',b,item.event?'◇':item.remote?'⌖':'↗','placeGlyph')
 const content=tag('div',b)
 if(item.zone!=null&&i>0&&item.zone!==rows[i-1].zone&&rows[i-1].zone<item.zone){
 const head=tag('small',content,labels(['hou47','tx47','usa47'][item.zone]),'scope47')
 head.setAttribute('aria-hidden','true')
 }
 tag('b',content,item.name)
 tag('small',content,[item.area,item.event].filter(Boolean).join(' · '))
 if(item.road||item.wide||item.municipal||item.estimated)tag('small',content,labels('approx431'),'precision')
 b.onmousedown=e=>e.preventDefault()
 b.onclick=()=>choose(item)
 }
 if(loading||failed||!rows.length){
 const note=tag('small',list,labels(loading?'looking43':failed?'local43':'noPlaces43'),'placeMsg')
 note.setAttribute('role','status')
 }else{
 const src=[...new Set(rows.map(a=>a.provider).filter(Boolean))].join(' · ')
 if(src)tag('small',list,src,'serviceCredit')
 }
 }
 function search(pasted=false){
 close()
 const raw=field.value.trim()
 const xy=globalThis.RideMaps?.point(raw)
 more.replaceChildren()
 if(xy){
 const name=RideMaps.coord(xy)
 const candidate={name,xy,provider:labels('googlePin47'),full:true}
 if(pasted||RideMaps.external(raw))choose(candidate)
 else show([candidate])
 return
 }
 if(/^[-+]?\d{1,2}\.\d+\s*,\s*[-+]?\d*\.?\d*$/.test(raw)||globalThis.RideMaps?.external(raw)){
 field.setCustomValidity?.(labels('googleError47'))
 tag('small',list,labels('googleError47'),'placeMsg');return
 }
 const q=raw.replace(/\s+/g,' ').slice(0,200),local=rank(q,events())
 if(q.length>=3)alternate(q)
 show(q?local:local.slice(0,4),q.length>=3)
 if(q.length<3)return
 const version=rev
 timer=setTimeout(async()=>{
 const ctl=controller=new AbortController()
 const timeout=setTimeout(()=>ctl.abort(),12500)
 try{
 const rows=await lookup(q,source,backend,ctl.signal,partial=>{
 if(version===rev&&field.isConnected&&focus<0&&!enter)show(rank(q,events(),partial),true)
 })
 if(version!==rev||!field.isConnected||focus>=0)return
 show(rank(q,events(),rows))
 if(!menu.length)alternate(q,true)
 if(enter&&menu.length&&(!analyze(q).number||menu[0].full&&!menu[0].estimated&&menu.filter(r=>r.full).length===1))choose(menu[0])
 }catch{if(rev===version&&focus<0){show(local,false,true);if(!local.length)alternate(q,true)}}
 finally{clearTimeout(timeout)}
 },320)
 }
 const ontype=field.oninput,activate=field.onfocus
 field.oninput=e=>{field.dataset.chosen='';ontype();more.replaceChildren();field.setCustomValidity?.('');if(!e?.isComposing)search(e?.inputType==='insertFromPaste');else close()}
 field.onfocus=()=>{clearTimeout(blurTimer);activate();if(!field.value||!field.dataset?.chosen)search()}
 field.onclick=()=>{if(!menu.length&&!busy&&!field.dataset.chosen)search()}
 field.onblur=()=>{blurTimer=setTimeout(()=>{if(document.activeElement!==field&&!list.contains(document.activeElement))close()},220)}
 const accept=()=>{
 if(busy&&focus<0&&analyze(field.value).number){enter=true;return true}
 if(menu.length){
 if(focus<0&&analyze(field.value).number&&(!menu[0].full||menu[0].estimated||menu.filter(r=>r.full).length>1)){field.focus?.();return true}
 choose(menu[Math.max(0,focus)]);return true
 }
 if(busy){enter=true;return true}
 return false
 }
 field.onkeydown=e=>{
 if(e.isComposing)return
 if(e.key==='Escape'){e.preventDefault();close();more.replaceChildren();return}
 if(e.key==='Enter'){if(accept()||field.getAttribute?.('aria-expanded')==='true')e.preventDefault();return}
 if(!['ArrowUp','ArrowDown'].includes(e.key))return
 e.preventDefault();if(!menu.length&&!busy)search()
 if(!menu.length)return
 if(busy){rev++;controller?.abort();clearTimeout(timer);show(menu)}
 focus=focus===-1?(e.key==='ArrowDown'?0:menu.length-1):(focus+(e.key==='ArrowDown'?1:-1)+menu.length)%menu.length
 for(let i=0;i<menu.length;i++)list.children[i].setAttribute('aria-selected',String(i===focus))
 const b=list.children[focus];field.setAttribute('aria-activedescendant',b.id);b.scrollIntoView({block:'nearest'})
 }
 return accept
 }
 return {attach,rank,simplify,photonRows,lookup,cityRows,cityRequest,analyze,cleanQuery}
})()
