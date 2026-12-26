export interface BalanceValue { left:number; right:number; leftMass:number; rightMass:number; }
export interface BalanceMoments { left:number; right:number; }
export interface BalanceDetail { value:BalanceValue;moments:BalanceMoments;balanced:boolean; }
export interface BalanceRail extends HTMLElement {
  get value():BalanceValue;set value(v:Partial<BalanceValue>);
  readonly moments:BalanceMoments;readonly balanced:boolean;disabled:boolean;reset():void;
  addEventListener<K extends 'input'|'change'>(type:K,listener:(this:BalanceRail,e:CustomEvent<BalanceDetail>)=>any,options?:boolean|AddEventListenerOptions):void;
  addEventListener<K extends keyof HTMLElementEventMap>(type:K,listener:(this:HTMLElement,e:HTMLElementEventMap[K])=>any,options?:boolean|AddEventListenerOptions):void;
  addEventListener(type:string,listener:EventListenerOrEventListenerObject|null,options?:boolean|AddEventListenerOptions):void;
}
declare global{interface HTMLElementTagNameMap{'rf-balance-rail':BalanceRail;}}
