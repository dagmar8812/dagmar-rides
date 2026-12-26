import {createRoot, type Root} from 'react-dom/client'
import {flushSync} from 'react-dom'
type Leg = {
 travel:{miles:number,minutes:number,source:string}
 factors:Record<string,number>
 cents:number
 percent:number
 event?:string
 ref?:[string,number,number,number]
 weatherAvailable?:boolean
}
type Props = {
 q:{legs:Leg[],viable:boolean,cents:number}
 expanded:boolean
 title:string
 compare:number
 missing:boolean[]
 t:(key:number|string)=>string
 usd:(amount:number)=>string
}
const traffic:Record<string,string>={live:'realTraffic',historical:'historical',tomtom:'predicted',proxy:'predicted'}
function Fare({q,expanded,title,compare,missing,t,usd}:Props){
 return <>
  <b data-fare="5">{q.viable?usd(q.cents)+' USD':t('reviewPrice')}</b>
  {!q.viable&&<small>{t('newTime')}</small>}
  <details className="fold45" open={expanded}>
   <summary>{title}</summary>
   {q.legs.map(({travel,ref,factors,cents,percent,event},i)=>{
    const extras=Object.entries(factors).filter(([,v])=>v>0).map(([k,v])=>t(k==='event'?52:k==='weather'?45:k)+' +'+v+'%')
    return <div key={i} style={{paddingBlock:'0.4rem'}}>
     <strong>{t(i?'return':'ride')}{q.viable?' · '+usd(cents):''}</strong>
     <small>{[travel.miles.toFixed(1)+' mi',travel.minutes+' min',t(traffic[travel.source]||'modeled')].join(' · ')}</small>
     <small>{['+'+percent+'%',...extras,event,missing[i]?t(71):''].filter(Boolean).join(' · ')}</small>
     {ref&&<small>{[t('average'),ref[0],usd(ref[3]),'24/12/2026'].join(' · ')}</small>}
    </div>
   })}
  </details>
  {q.viable&&Number.isFinite(compare)&&<small>{t('diff')+' '+(compare>=q.cents?'−':'+')+usd(Math.abs(compare-q.cents))}</small>}
 </>
}
const roots=new WeakMap<HTMLElement,Root>()
export function render(node:HTMLElement,props:Props){
 let root=roots.get(node)
 if(!root){root=createRoot(node);roots.set(node,root)}
 flushSync(()=>root.render(<Fare {...props}/>))
}
export function clear(node:HTMLElement){
 roots.get(node)?.unmount()
 roots.delete(node)
}
