// Google Maps URLs only. Build a link locally. Never fetch Maps, redirect pasted links or send booking data.
globalThis.RideMaps=(()=>{
 const maps='https://www.google.com/maps/'
 const external=s=>/(?:https?:\/\/|www\.|maps\.app\.goo\.gl|goo\.gl\/maps|(?:^|\s)\w+:\/\/)/i.test(String(s||''))
 const valid=(a        )                     =>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite)&&Math.abs(a[0])<=180&&Math.abs(a[1])<=85
 const coord=a=>valid(a)?a.slice().reverse().map(n=>n.toFixed(6)).join(','):''
 const tidy=s=>String(s||'').replace(/(?:,?\s+(?:apartment|apt\.?|suite|ste\.?|unit|apto\.?|apartamento|piso|floor|fl\.)\s*#?\s*[\w-]+|\s+#\s*[\w-]+)/ig,'').replace(/\s+/g,' ').trim().slice(0,190)
 function point(raw        ){
 let s=String(raw||'').trim()
 if(s.length>4096)return
 if(external(s)){
 let u
 try{u=new URL(s)}catch{return}
 if(u.protocol!=='https:'||!['google.com','www.google.com','maps.google.com'].includes(u.hostname)||u.port||u.username||u.password)return
 if(!/^\/maps(?:\/|$)/.test(u.pathname)&&!(u.hostname==='maps.google.com'&&u.pathname==='/'))return
 // The @ pair is a camera center, never a destination.
 s=u.searchParams.get('query')||u.searchParams.get('q')||u.searchParams.get('destination')||''
 if(!s){
 let path
 try{path=decodeURIComponent(u.pathname)}catch{return}
 if(!/^\/maps\/place\//.test(path))return
 const hits=Array.from(path.matchAll(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)(?=!|\/|$)/g))
 s=hits.length===1?hits[0][1]+','+hits[0][2]:path.split('/')[3]
 }
 }
 const m=s?.match(/^([+-]?\d{1,2}(?:\.\d+)?)\s*,\s*([+-]?\d{1,3}(?:\.\d+)?)$/)
 if(!m)return
 const pair=[Number(m[2]),Number(m[1])]
 // Continental US, Alaska (including the Aleutians), Hawaii and US Caribbean.
 const [x,y]=pair
 if(!valid(pair)||!(x>=-125.5&&x<=-66&&y>=24&&y<=50||Math.abs(x)>=129&&y>=50&&y<=72||x>=-161&&x<=-154&&y>=18&&y<=23||x>=-68.5&&x<=-64&&y>=17&&y<=19.5))return
 return pair
 }
 function query(value){
 const q=valid(value)?coord(value):external(value)?'':tidy(value)
 return q?maps+'search/?api=1&query='+encodeURIComponent(q):''
 }
 function target(p){
 if(valid(p?.xy))return coord(p.xy)
 const text=tidy(p?.value||p?.name)
 return text&&!external(text)&&!text.includes('|')?text:''
 }
 function directions(items,start=false){
 const way=items.map(target)
 if(!way.length||way.some(x=>!x)||way.length>(start?4:5)||(!start&&way.length<2))return ''
 const dest=way.pop(),origin=start?'':way.shift()
 const parts=[['destination',dest],['travelmode','driving']]
 if(origin)parts.push(['origin',origin])
 if(way.length)parts.push(['waypoints',way.join('|')])
 if(start)parts.push(['dir_action','navigate'])
 const url=maps+'dir/?api=1&'+parts.map(([k,v])=>k+'='+encodeURIComponent(v)).join('&')
 return url.length<=2048?url:''
 }
 // Mobile web supports at most three intermediate stops. Overlap the end and start of sections.
 function sections(points,back=false){
 const all=back?[...points].reverse():points
 const out=[]
 for(let i=0;i<all.length-1;){
 let end=Math.min(i+4,all.length-1),url=''
 while(end>i&&!(url=directions(all.slice(i,end+1))))end--
 if(!url)return []
 out.push({url,from:i,to:end})
 i=end
 }
 return out
 }
 function anchor(root,name,url,css=''){
 if(!url)return
 const a=document.createElement('a')
 a.className=css;a.href=url;a.textContent=name+' ↗︎'
 a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer'
 root.append(a);return a
 }
 return {valid,coord,query,tidy,point,external,directions,sections,anchor}
})()
