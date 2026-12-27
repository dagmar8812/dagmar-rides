// Map tiles receive only their map square and the site origin. No external scripts.
const routeCache=new Map()
function rideMap(parent,r,chooseTrip){
 const tr=s=>r.passenger?lx48(s):driverLabel50(s)
 const box=el(parent,'section',null,'mapWrap')
 const line=el(box,'div',null,'bar')
 el(line,'b',tr('Mapa del trayecto|Route map|Carte du trajet|Mapa do trajeto|Fahrtroute'))
 const choices=el(line,'div',null,'flex')
 const stage=el(box,'div',null,'rideMap')
 stage.tabIndex=0;stage.setAttribute('role','region');stage.setAttribute('aria-label',tr('Ruta de tu reserva. Mueve con las flechas y usa más o menos para ampliar.|Route map. Use arrows and + or −.|Carte. Flèches et + ou −.|Mapa. Setas e + ou −.|Karte. Pfeile und + oder −.'))
 const tiles=el(stage,'div',null,'mapTiles'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 stage.append(svg)
 const locator=el(stage,'span',null,'location64')
 locator.hidden=true
 if(typeof matchMedia==='function')RideSuite.layers65(stage,tr)
 const controls=el(stage,'div',null,'mapTools')
 const credit=el(stage,'a','© OpenStreetMap','mapCredit')
 credit.href='https://www.openstreetmap.org/copyright';credit.target='_blank';credit.rel='noopener noreferrer'
 const foot=el(box,'small'),legend=el(box,'small',null,'green')
 const roadBar=el(box,'div',null,'roadBar'),notice=el(box,'small',null,'roadNotice'),proof=el(box,'div')
 box.insertBefore?.(roadBar,foot)
 notice.setAttribute('role','status')
 const driver=!r.passenger,active=(r.status||r.d.status)==='confirmed'&&r.stage!=='done'
 let list=[],picked=0,revision,markers=[],retryAt=0,loading=false
 const buttons=[],paths=[tr('Ida|Outbound|Aller|Ida|Hinfahrt'),tr('Regreso|Return|Retour|Volta|Rückfahrt')]
 let animate=true,sequence=0,geo,back=r.displayBack??!!returning(r),z=10,cx=.5,cy=.5,dirty=false,tileError=false
 const merc=([x,y])=>[(x+180)/360,(1-Math.asinh(Math.tan(y*Math.PI/180))/Math.PI)/2]
 const scale=()=>256*2**z
 const size=()=>[stage.clientWidth||390,stage.clientHeight||285]
 function fit(){
 if(!geo)return
 const shape=[...geo.points.filter(Boolean),...(geo.path||[]),...list.flatMap(x=>x.path||[]),...markers.map(p=>[p.x,p.y])].map(merc)
 if(!shape.length)shape.push(merc([-95.36,29.76]))
 const [w,h]=size()
 const x=shape.map(p=>p[0]),y=shape.map(p=>p[1])
 cx=(Math.max(...x)+Math.min(...x))/2;cy=(Math.max(...y)+Math.min(...y))/2
 const ratio=Math.min(Math.max(90,w-136)/(Math.max(...x)-Math.min(...x)||.0001),Math.max(72,h-130)/(Math.max(...y)-Math.min(...y)||.0001))
 z=Math.min(16,Math.max(1,Math.floor(Math.log2(ratio/256))))
 cx+=20/scale()
 dirty=false;paint()
 }
 function draw(tag:string,attrs:Record<string,unknown>,text?:string|number){
 const n=document.createElementNS('http://www.w3.org/2000/svg',tag)
 for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v))
 if(text!=null)n.textContent=String(text)
 svg.append(n)
 }
 function paint(){
 if(!geo)return
 const [w,h]=size(),s=scale(),left=cx*s-w/2,top=cy*s-h/2
 const px=point=>{const [x,y]=merc(point);return [x*s-left,y*s-top]}
 const line=path=>path.map(p=>px(p).join(',')).join(' ')
 const have=new Map(([...tiles.children] as Control[]).map(img=>[img.dataset.key,img]))
 if(stage.clientWidth&&location.protocol!=='file:')for(let i=Math.floor(left/256);i<=(left+w)/256;i++)for(let j=Math.floor(top/256);j<=(top+h)/256;j++){
 if(i<0||j<0||i>=2**z||j>=2**z)continue
 const key=z+'/'+i+'/'+j
 let img=have.get(key)
 if(!img){
 img=el(tiles,'img');img.alt='';img.dataset.key=key;img.draggable=false;img.referrerPolicy='origin'
 img.onerror=()=>{img.hidden=true;if(!tileError&&img.isConnected){tileError=true;notice.textContent=tr('Fondo de calles no disponible.| · Street map unavailable.| · Fond de carte indisponible.| · Mapa indisponível.| · Karte nicht verfügbar.')}}
 img.src='https://tile.openstreetmap.org/'+key+'.png'
 }
 img.style.left=(i*256-left)+'px';img.style.top=(j*256-top)+'px';have.delete(key)
 }
 have.forEach(img=>img.remove())
 svg.setAttribute('viewBox','0 0 '+w+' '+h)
 svg.replaceChildren()
 if(demo&&location.protocol==='file:'){
 // Schematic regional overlay for the offline demonstration.
 const roads=[[[-95.69,29.78],[-95.46,29.78],[-95.36,29.77],[-95.12,29.78]], [[-95.53,29.52],[-95.39,29.72],[-95.36,29.76],[-95.33,29.94],[-95.28,30.1]],[[-95.39,30.1],[-95.39,29.85],[-95.36,29.76],[-95.26,29.65],[-95.12,29.51],[-94.95,29.39],[-94.84,29.29]],[[-95.63,29.59],[-95.49,29.72],[-95.36,29.76],[-95.28,29.85]]]
 for(const path of roads)draw('polyline',{points:line(path),fill:'none',stroke:'#315066','stroke-width':3})
 for(const [name,x,y] of [['HOUSTON',-95.37,29.745],['IAH',-95.35,29.97],['HOBBY',-95.28,29.62],['GALVESTON',-94.82,29.26],['GOLFO',-94.87,29.13],['SUGAR LAND',-95.63,29.55]]){const [a,b]=px([x,y]);draw('text',{x:a,y:b,'font-size':10,fill:'#8ba8b8','text-anchor':'middle','letter-spacing':'1'},name)}
 }
 for(const option of list)if(option!==geo&&option.path)draw('polyline',{points:line(option.path),fill:'none',stroke:'var(--alt64,#92abc6)','stroke-opacity':.92,'stroke-width':4,'stroke-linejoin':'round'})
 if(geo.path||geo.points.every(Boolean)){
 const points=line(geo.path||geo.points)
 for(const [stroke,width] of [['#072337',9],[geo.path?'#44e4c4':'#ffc76f',5]])draw('polyline',{...(geo.path&&animate?{'data-route':'',pathLength:1}:{}),points,stroke,'stroke-width':width,'stroke-linejoin':'round','stroke-linecap':'round','stroke-dasharray':geo.path?animate?'1':'none':'7 7',fill:'none'})
 }
 animate=false
 const pins=[]
 geo.points.forEach((point,i)=>{
 if(!point)return
 let [x,y]=px(point)
 const marker=i===0?'A':i===geo.points.length-1?'B':String(i)
 const shift=pins.filter(p=>Math.hypot(p[0]-x,p[1]-y)<28).length
 pins.push([x,y]);if(shift){draw('line',{x1:x,y1:y,x2:x+27*shift,y2:y-14,stroke:'white'});x+=27*shift;y-=14}
 draw('circle',{cx:x,cy:y,r:16,fill:'#072337',class:'stop64'})
 draw('circle',{cx:x,cy:y,r:13,fill:i===0?'#56e7cb':i===geo.points.length-1?'#ffcc78':'#f4f9ff',stroke:'#ffffff','stroke-width':1.3})
 draw('text',{x,y:y+4,fill:'#0a1b2a','font-weight':800,'font-size':12,'text-anchor':'middle'},marker)
 })
 locator.hidden=!markers.length
 if(markers.length)locator.textContent=demo?tr('GPS local|Local GPS|GPS local|GPS local|Lokales GPS'):tr('GPS reciente|Recent GPS|GPS récent|GPS recente|Aktuelles GPS')
 for(const p of markers){
  const [x,y]=px([p.x,p.y]),isCar=p.side==='driver',color=isCar?'#4df1cc':'#ffcc78'
  if(x<0||y<0||x>w||y>h)continue
  const name=tr(isCar?'Conductor|Driver|Chauffeur|Motorista|Fahrer':'Pasajero|Rider|Passager|Passageiro|Fahrgast')
  const width=Math.max(93,name.length*7+36)
  const dx=Math.max(width/2+6,Math.min(w-width/2-54,x))
  const offset=isCar?(y<57?40:-40):(y>h-55?-40:40)
  const dy=Math.max(16,Math.min(h-16,y+offset))
  draw('circle',{cx:x,cy:y,r:19,fill:color,opacity:.27,class:'halo64'})
  draw('line',{x1:x,y1:y,x2:dx,y2:dy,stroke:'#072337','stroke-width':4})
  draw('line',{x1:x,y1:y,x2:dx,y2:dy,stroke:color,'stroke-width':2})
  draw('circle',{cx:x,cy:y,r:7,fill:color,stroke:'#072337','stroke-width':3})
  draw('rect',{x:dx-width/2,y:dy-14,width,height:28,rx:14,fill:'#071e32',stroke:color,'stroke-width':1.5,class:'tag64'})
  draw('path',{d:isCar?'M2 14V9L5 3H15L18 9V14H2ZM2 9H18M5 12H6M14 12H15M4 14V16M16 14V16':'M6 6a4 4 0 1 0 8 0a4 4 0 1 0-8 0M3 17a7 6 0 0 1 14 0Z',transform:'translate('+(dx-width/2+8)+' '+(dy-9)+')',stroke:color,fill:'none','stroke-width':1.7,'stroke-linejoin':'round','stroke-linecap':'round'})
  draw('text',{x:dx+11,y:dy+4,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'#f5ffff'},name)
 }
 }
 box.rideId=r.id;box.rideStage=r.stage
 box.drawPins=rows=>{
  const first=!markers.length||markers.length!==rows.length
  markers=rows
  if(!geo)return
  const outside=markers.some(p=>{const [x,y]=merc([p.x,p.y]),[w,h]=size();return Math.abs(x-cx)*scale()>w/2-28||Math.abs(y-cy)*scale()>h/2-40})
  if(!dirty&&(first||outside))fit();else paint()
 }
 for(const root of document.querySelectorAll?.('.room44')||[])if(root.ridePins?.id===r.id)markers=root.ridePins.rows
 function zoom(delta){z=Math.min(18,Math.max(1,z+delta));dirty=true;paint()}
 for(const [title,glyph,fn] of [[tr('Ampliar|Zoom in|Agrandir|Ampliar|Vergrößern'),'+',()=>zoom(1)],[tr('Reducir|Zoom out|Réduire|Reduzir|Verkleinern'),'−',()=>zoom(-1)],[tr('Ajustar ruta|Fit route|Cadrer|Ajustar|Anpassen'),'◎',fit]]){
 const b=btn(controls,glyph,fn);b.setAttribute('aria-label',title);b.title=title
 }
 let pan
 stage.onpointerdown=e=>{if(!geo||(e.target as Element).closest('button,a'))return;stage.setPointerCapture(e.pointerId);pan=[e.clientX,e.clientY,cx,cy]}
 stage.onpointermove=e=>{if(!pan)return;dirty=true;cx=pan[2]-(e.clientX-pan[0])/scale();cy=pan[3]-(e.clientY-pan[1])/scale();paint()}
 stage.onlostpointercapture=stage.onpointercancel=stage.onpointerup=()=>pan=null
 stage.onkeydown=e=>{
 if(!geo||e.target!==stage)return
 if(['+','-','='].includes(e.key))zoom(e.key==='-'?-1:1)
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault();dirty=true
 cx+=(Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'))*40/scale()
 cy+=(Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp'))*40/scale();paint()
 }
 const clock=t=>new Date(t).toLocaleTimeString('en-GB',{timeZone:'America/Chicago',hour:'2-digit',minute:'2-digit'})
 const routeLabel=tr('Ruta|Route|Trajet|Rota|Route')
 const refresh=tr('Actualizar ruta|Refresh route|Actualiser le trajet|Atualizar rota|Route aktualisieren')
 const failure=tr('Sin actualización. Revisa la conexión y vuelve a intentarlo.|No update. Check your connection and retry.|Mise à jour indisponible. Vérifiez la connexion.|Sem atualização. Verifique a conexão.|Keine Aktualisierung. Verbindung prüfen.')
 const stale=tr('Sin actualizar|Out of date|Non actualisé|Desatualizada|Veraltet')
 const noTraffic=tr('Sin tráfico en vivo|No live traffic|Sans trafic en direct|Sem trânsito ao vivo|Ohne Live-Verkehr')
 const live=tr('Tráfico actual|Live traffic|Trafic actuel|Trânsito atual|Live-Verkehr')
 const planned=tr('Tráfico previsto|Traffic forecast|Trafic prévu|Trânsito previsto|Verkehrsprognose')
 const canRoute=active&&driver
 const cacheKey=()=>JSON.stringify([id,back,r.d.gps,r.d.route,r.d.pickup,r.d.back])
 const id=r.id,custom=!!(demo&&r.demo)
 function summary(x){
  if(x.previous||x.checked&&Date.now()-x.checked>300000)return stale
  if(x.source!=='TomTom')return noTraffic
  return (x.planned?planned:live)+(Number.isFinite(x.trafficDelaySeconds)?' +'+Math.ceil(Math.max(0,x.trafficDelaySeconds)/60)+' min':'')
 }
 function show(result,share=false){
  list=result.choices;picked=result.index;revision=result.revision;geo=list[picked]
  const names=back?[...r.d.route].reverse():r.d.route
  legend.textContent='A · '+names[0]+'   →   B · '+names.at(-1)
  stage.hidden=!geo.points.some(Boolean)
  credit.hidden=location.protocol==='file:'
  roadBar.replaceChildren()
  if(geo.checked){
   const items=driver?list:[geo]
   for(const [i,x] of items.entries()){
    if(!x.path)continue
    const chosen=x===geo,n=r.passenger?(x.index??0):i
    const title=(chosen?'✓ ':'')+routeLabel+' '+(n+1)
    const card=canRoute&&list.length>1?btn(roadBar,'',()=>select(i),'roadCard'):el(roadBar,'div',null,'roadCard')
    card.classList.toggle('current',chosen)
    if(card.tagName==='BUTTON'){
     card.setAttribute('aria-pressed',String(chosen))
     card.disabled=chosen||!!x.previous
    }
    el(card,'span',title)
    el(card,'b',x.minutes+' min')
    el(card,'span',Number(x.miles).toFixed(1)+' mi')
    const delay=summary(x)
    if(items.length>1&&x.source==='TomTom')el(card,'small',delay)
   }
  }
  let text
  if(!geo.points.every(Boolean))text=tr('Faltan coordenadas. Verifica las direcciones.|Missing coordinates. Check addresses.|Coordonnées manquantes. Vérifiez les adresses.|Faltam coordenadas. Verifique os endereços.|Koordinaten fehlen. Adressen prüfen.')
  else if(!geo.path)text=tr('Línea directa · Ruta vial no disponible|Straight line · Road route unavailable|Ligne directe · Itinéraire indisponible|Linha direta · Rota indisponível|Luftlinie · Keine Straßenroute')
  else if(!geo.checked)text=tr('Trazado aproximado|Approximate route|Trajet indicatif|Trajeto aproximado|Ungefähre Route')+' · '+noTraffic
  else{
   const eta=geo.departure+geo.minutes*60000
   const arrival=tr('Llegada|Arrival|Arrivée|Chegada|Ankunft')
   const when=geo.planned?arrival+' '+clock(eta)+' CT':tr('Desde el origen|From pickup|Depuis le départ|Desde a origem|Ab Ausgangspunkt')
   text=[geo.source,summary(geo),clock(geo.checked)+' CT',geo.previous?'':when,geo.approximate?tr('Puntos aproximados|Approximate stops|Arrêts indicatifs|Paradas aproximadas|Ungefähre Halte'):''].filter(Boolean).join(' · ')
  }
  foot.textContent=text
  if(result.outage)notice.textContent=failure
  else if(tileError)notice.textContent=tr('Fondo de calles no disponible|Street map unavailable|Fond de carte indisponible|Mapa indisponível|Karte nicht verfügbar')
  animate=true;dirty?paint():fit()
  if(share&&demo&&canRoute&&geo.path&&geo.checked){
   const saved=routeCache.get(cacheKey())
   if(saved&&saved.result.choices===list)saved.result.index=picked
   demoRoads.share(r,Number(back),geo,picked)
  }
 }
 async function select(index){
  if(loading||index===picked||!canRoute)return
  const ticket=++sequence
  loading=true;roadBar.setAttribute('aria-busy','true')
  try{
   const res=demo?{choices:list,index}:await api('chooseRoute',{id,back,index,revision})
   if(ticket!==sequence||!box.isConnected)return
   show(res,true)
   notice.textContent=tr('Ruta elegida · La tarifa no cambia|Route selected · Fare unchanged|Trajet choisi · Tarif inchangé|Rota escolhida · Preço mantido|Route ausgewählt · Preis unverändert')
  }catch{notice.textContent=failure;retryAt=0}
  finally{loading=false;roadBar.removeAttribute('aria-busy')}
 }
 async function loadLine(reverse,reload=false,traffic=false){
  if(loading&&!reload&&back===reverse)return
  const ticket=++sequence,changed=back!==reverse
  if(changed)chooseTrip?.(reverse)
  back=reverse;box.displayBack=back;loading=true;notice.textContent='';proof.replaceChildren()
  buttons.forEach((b,i)=>{b.className=+reverse===i?'chosenMap':'';b.setAttribute('aria-pressed',String(+reverse===i));b.disabled=traffic})
  if(trafficButton)trafficButton.disabled=true
  if(reloadButton)reloadButton.disabled=true
  const key=cacheKey()
  const shared=(r.shared||r.d.shared)?.[Number(back)]
  const pins=r.d.gps||r.d.route.map(()=>null)
  const points=back?[...pins].reverse():pins
  const baseline=shared||{points,path:!back&&!r.newDestination0&&!r.newDestination1?r.d.routePath:null}
  if(!geo||changed){
   dirty=false;tileError=false
   show({choices:[baseline],index:0})
  }
  try{
   if(!driver&&(!demo||shared||r.d.reference!=='DR-00003'))return
   if(!active&&baseline.path&&!reload)return
   const saved=routeCache.get(key)
   if(!reload&&saved&&Date.now()-saved.at<120000&&demo&&driver){show(saved.result,true);return}
   notice.textContent=tr('Consultando ruta…|Checking route…|Calcul du trajet…|Calculando rota…|Route wird berechnet…')
   let result
   if(demo){
    const schedule=r.d.schedule?.[Number(back)]||RideModel.instant(back?r.d.back:r.d.pickup)
    const deploy=location.protocol!=='file:'&&points.every(RideMaps.valid)
    if(!deploy||custom&&!reload||!active&&!reload){
     if(driver&&!baseline.path){const sample=await api('map',{id,back});result={index:0,choices:[sample]}}
     else result={index:0,choices:[baseline]}
    }else{
     const depart=schedule>Date.now()+120000&&!r.stage?.endsWith('riding')?schedule:null
     const options=await demoRoads.lookup(points,traffic,depart,proof)
     if(traffic)options.push(...list.filter(x=>x.source==='OSRM').slice(0,2))
     const previous=options.findIndex(x=>x.source===geo?.source&&JSON.stringify(x.path)===JSON.stringify(geo?.path))
     result={choices:options,index:Math.max(0,previous)}
    }
   }else if(canRoute)result=await api('routes',{id,back})
   else result={index:0,choices:[await api('map',{id,back})]}
   if(ticket!==sequence||!box.isConnected)return
   if(demo&&result.choices[0]?.checked){
    if(routeCache.size>=10)routeCache.delete(routeCache.keys().next().value)
    routeCache.set(key,{result,at:Date.now()})
   }
   notice.textContent='';show(result,true)
  }catch{
   if(ticket!==sequence)return
   if(!geo.path&&demo&&driver&&!custom)try{show({index:0,choices:[await api('map',{id,back})]})}catch{}
   notice.textContent=failure
  }finally{
   if(ticket===sequence){
    loading=false;retryAt=Date.now()+120000
    if(trafficButton)trafficButton.disabled=false
    if(reloadButton)reloadButton.disabled=false
    buttons.forEach(b=>b.disabled=false)
   }
  }
 }
 if(r.d.back)paths.forEach((name,i)=>buttons.push(btn(choices,name,()=>loadLine(!!i))))
 const reloadButton=driver?btn(choices,'↻ '+routeLabel,()=>loadLine(back,true)):null
 if(reloadButton){reloadButton.title=refresh;reloadButton.setAttribute('aria-label',refresh)}
 const trafficButton=demo&&canRoute&&r.d.gps?.length===2&&r.d.gps.every(RideMaps.valid)&&previewMapConfig.traffic&&location.protocol!=='file:'?btn(choices,tr('Tráfico|Traffic|Trafic|Trânsito|Verkehr'),()=>loadLine(back,true,true)):null
 if(trafficButton)trafficButton.title='TomTom · '+live+' / '+planned
 const launch=btn(box,tr('Mostrar mapa|Show map|Voir la carte|Ver mapa|Karte anzeigen'),()=>{launch.hidden=true;stage.hidden=false;loadLine(back)},'primary')
 stage.hidden=true
 if(typeof ResizeObserver!=='undefined'){
  const observer=new ResizeObserver(()=>{if(!stage.isConnected)return observer.disconnect();if(geo&&stage.clientWidth)dirty?paint():fit()})
  observer.observe(stage)
 }
 if(r.passenger||active||parent.open||innerWidth>800&&parent.open!==false)launch.click()
 else if(parent.tagName==='DETAILS')parent.addEventListener('toggle',()=>{if(parent.open&&!launch.hidden)launch.click()})
 if(typeof globalThis.matchMedia==='function'&&active){
  const timer=setInterval(()=>{
   if(!box.isConnected)return clearInterval(timer)
   if(document.hidden||!box.getClientRects().length||loading)return
   if(canRoute&&!demo&&Date.now()>=retryAt&&(!geo?.planned||Date.now()>=geo.departure-900000))loadLine(back,true)
   else if(geo?.checked&&Date.now()-geo.checked>300000&&!foot.textContent.includes(stale))show({choices:list,index:picked,revision})
  },15000)
 }
 return reverse=>{launch.hidden=true;stage.hidden=false;loadLine(reverse)}
}
