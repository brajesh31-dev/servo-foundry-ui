export type PinMask=boolean[][];
export interface PinMatrixDetail{value:PinMask;selectedCount:number;rows:number;cols:number;}
export interface PinMatrix extends HTMLElement{
 value:PinMask;rows:number;cols:number;readonly selectedCount:number;disabled:boolean;reset():void;
 addEventListener<K extends 'input'|'change'>(type:K,listener:(this:PinMatrix,e:CustomEvent<PinMatrixDetail>)=>any,options?:boolean|AddEventListenerOptions):void;
 addEventListener<K extends keyof HTMLElementEventMap>(type:K,listener:(this:HTMLElement,e:HTMLElementEventMap[K])=>any,options?:boolean|AddEventListenerOptions):void;
 addEventListener(type:string,listener:EventListenerOrEventListenerObject|null,options?:boolean|AddEventListenerOptions):void;
}
declare global{interface HTMLElementTagNameMap{'rf-pin-matrix':PinMatrix;}}
