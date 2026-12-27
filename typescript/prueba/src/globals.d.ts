type Shared=typeof import('../.check/shared.js')
declare var DR:Shared['DR'], RideWait:Shared['RideWait'], RideModel:Shared['RideModel'], portSnapshot:Shared['portSnapshot'], RideOutlook:Shared['RideOutlook']
declare var DagmarFare:typeof import('./Fare.js')
declare var L:any,turnstile:any
type Control=HTMLElement & Pick<HTMLInputElement,'value'|'checked'|'disabled'|'select'|'focus'|'type'|'files'|'min'|'max'|'required'|'placeholder'> & HTMLFormElement & Pick<HTMLSelectElement,"add"|"options"|"selectedIndex"> & HTMLDialogElement & HTMLAnchorElement & HTMLInputElement & Pick<HTMLScriptElement,"src"> & Pick<HTMLImageElement,"alt">
interface Navigator {readonly standalone?:boolean}
interface RequestInit {cf?:{cacheEverything:boolean,cacheTtl:number}}

interface Mobility {port?:Record<string,any>,faa?:Record<string,any>,tm?:number,trafficAt?:number}
interface FareRequest {route:string[],pickup:string,back?:string,miles:number,minutes:number,inputs?:Record<string,any>[],market?:Record<string,number>}
type CancelInput={total:number,returnCents?:number,first:number,second?:number,paidAt:number,stage:string,arrivedAt?:number,driver?:boolean,now:number}

declare const DriverAuth:{init:(enter:()=>void,lock:()=>void)=>void,logout:()=>Promise<unknown>}
declare const previewMapConfig:{routing:string,siteKey:string,traffic:string}
declare const config:{api:string}
declare const lx48:(line:string)=>string
declare const returning:(row:{stage:string})=>boolean
declare function rideMap(parent:HTMLElement,row:unknown,chooseTrip?:boolean):void
interface Element {
 rideId?:string
 rideStage?:string
 displayBack?:boolean
 drawPins?:(rows:unknown[])=>void
 ridePins?:{id:string,rows:unknown[]}
}
interface TripRecord {id:string,body:string,stage:string,status:string,payment:string,updated:number,model?:string,authAt?:number,paid?:number}
interface GeoRequest {action:'routes'|'chooseRoute',back?:boolean,index?:number,revision?:string}
interface MobilityDay {fecha:string,buques:string[],horarios_confirmados:boolean,origen:string}
interface DriverWait {d?:{schedule:number[],grace:number[]},stage:string,status:string,payment:string,schedule?:number[],grace?:number[]}
interface RiderUI52 {portrait:()=>HTMLElement|null,picture:()=>void,demoId:()=>string|undefined,club:(code:string)=>Promise<number|null>,open:()=>void,label:()=>string,headers:()=>Record<string,string>}
declare var initRider52:(api:string,sky:(el:HTMLElement,time:string,xy:number[]|null,back:boolean)=>void)=>RiderUI52
declare var riderUI52:RiderUI52|undefined
