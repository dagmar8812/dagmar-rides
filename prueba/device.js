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
                                
 const labels                                 ={
  es:['Apariencia','Automático','Claro','Oscuro','Seguir el sistema','Cerrar'],
  en:['Appearance','Automatic','Light','Dark','Follow system settings','Close'],
  fr:['Apparence','Automatique','Clair','Sombre','Suivre le système','Fermer'],
  pt:['Aparência','Automático','Claro','Escuro','Seguir o sistema','Fechar'],
  de:['Darstellung','Automatisch','Hell','Dunkel','Systemeinstellung verwenden','Schließen']
 }
 function theme(key       ,button            ,paint                       ){
  const media=globalThis.matchMedia?.('(prefers-color-scheme: light)')
  const modes       =['auto','light','dark']
  const valid=(v        )     =>v==='dark'||v==='light'?v:'auto'
  let saved     ='auto'
  try{saved=valid(localStorage.getItem(key))}catch{}
  const lang=document.getElementById(button.id==='driverTheme'?'driverLang48':button.id==='tripTheme'?'lang':'language')                     
  const words=()=>labels[lang?.value]||labels[root.lang]||labels[language()]||labels.es
  const apply=()=>{
   const light=saved==='auto'?!!media?.matches:saved==='light'
   root.classList.toggle('light',light)
   root.setAttribute('data-theme',saved)
   if(root.style)root.style.colorScheme=light?'light':'dark'
   const meta=document.querySelector?.                 ('meta[name="theme-color"]')
   if(meta)meta.content=light?'#f2f6fa':'#08131f'
   const t=words()
   button.setAttribute('aria-label',button.title=t[0]+' · '+t[1+modes.indexOf(saved)])
   button.setAttribute('aria-haspopup','dialog')
   if(paint)paint(!light)
   else button.textContent=light?'☀':'☾'
  }
  const follow=()=>{if(saved==='auto')apply()}
  if(media?.addEventListener)media.addEventListener('change',follow)
  else media?.addListener?.(follow)
  globalThis.addEventListener?.('storage',e=>{if(e.key===key||e.key===null){saved=valid(e.newValue);apply()}})
  lang?.addEventListener?.('change',apply)
  apply()
  button.onclick=()=>{
   const t=words()
   const dialog=document.createElement('dialog')
   dialog.id='appearance51'
   dialog.className='sheet48'
   dialog.setAttribute('aria-label',t[0])
   const head=document.createElement('div')
   head.className='head48'
   const title=document.createElement('strong')
   title.textContent=t[0]
   const close=document.createElement('button')
   close.type='button'
   close.textContent='×'
   close.setAttribute('aria-label',t[5])
   close.onclick=()=>dialog.close()
   head.append(title,close)
   dialog.append(head)
   modes.forEach((mode,i)=>{
    const option=document.createElement('button')
    option.type='button'
    option.dataset.mode=mode
    option.className='item48'+(saved===mode?' chosen48':'')
    option.setAttribute('aria-pressed',String(saved===mode))
    option.textContent=t[i+1]+(saved===mode?'   ✓':'')
    if(!i){
     const hint=document.createElement('small')
     hint.textContent=t[4]
     option.append(hint)
    }
    option.onclick=()=>{
     saved=mode
     try{localStorage.setItem(key,mode)}catch{}
     apply()
     dialog.close()
    }
    dialog.append(option)
   })
   document.body.append(dialog)
   dialog.onclose=()=>{dialog.remove();button.focus({preventScroll:true})}
   dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
   dialog.showModal()
   dialog.querySelector                   ('[aria-pressed=true]')?.focus()
  }
 }
 return {theme,language}
})()
