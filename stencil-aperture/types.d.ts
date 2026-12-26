export interface ApertureRect { left:number; top:number; right:number; bottom:number; }
export interface ApertureValueDetail { value:ApertureRect; }
export interface StencilAperture extends HTMLElement {
  get value():ApertureRect;
  set value(v:Partial<ApertureRect>);
  disabled:boolean;
  reset():void;
  addEventListener<K extends 'input'|'change'>(type:K,listener:(this:StencilAperture,e:CustomEvent<ApertureValueDetail>)=>any,options?:boolean|AddEventListenerOptions):void;
  addEventListener<K extends keyof HTMLElementEventMap>(type:K,listener:(this:HTMLElement,e:HTMLElementEventMap[K])=>any,options?:boolean|AddEventListenerOptions):void;
  addEventListener(type:string,listener:EventListenerOrEventListenerObject|null,options?:boolean|AddEventListenerOptions):void;
}
declare global {interface HTMLElementTagNameMap {'rf-stencil-aperture':StencilAperture;}}
