globalThis.DagmarDevice=(()=>{
 const root=document.documentElement
 function setSize(){
 const width=globalThis.innerWidth||1024
 root.setAttribute('data-layout',width<700?'mobile':width<1100?'tablet':'desktop')
 }
 setSize()
 globalThis.addEventListener?.('resize',setSize,{passive:true})
 function language(){
 const list=navigator.languages?.length?navigator.languages:[navigator.language||'es']
 return list.map(s=>s.toLowerCase().split(/[-_]/)[0]).find(s=>['es','en','pt','de','fr'].includes(s))||'es'
 }
 function theme(key,button,paint){
 const media=globalThis.matchMedia?.('(prefers-color-scheme: light)')
 let saved
 try{saved=localStorage.getItem(key)}catch{}
 const apply=light=>{
 root.classList.toggle('light',light)
 const meta=document.querySelector?.('meta[name="theme-color"]')
 if(meta)meta.content=light?'#f2f6fa':'#08131f'
 button.setAttribute('aria-pressed',String(light))
 if(paint)paint(light);else button.textContent=light?'☾':'☀'
 }
 function follow(){if(!saved)apply(!!media?.matches)}
 media?.addEventListener?.('change',follow)
 apply(saved?saved==='light':!!media?.matches)
 button.onclick=()=>{saved=root.classList.contains('light')?'dark':'light';const change=()=>apply(saved==='light');if(document.startViewTransition&&!globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(change);else change();try{localStorage.setItem(key,saved)}catch{}}
 }
 return {theme,language}
})()
