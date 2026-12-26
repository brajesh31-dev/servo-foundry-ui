export type LogicMode = 'and'|'or'|'xor';
export interface LogicValue { a:boolean;b:boolean;mode:LogicMode; }
export interface LogicDetail { value:LogicValue;output:boolean; }
export interface LogicBridge extends HTMLElement {
 get value():LogicValue;set value(v:Partial<LogicValue>);
 readonly output:boolean;disabled:boolean;reset():void;
 addEventListener<K extends 'input'|'change'>(type:K,listener:(this:LogicBridge,e:CustomEvent<LogicDetail>)=>any,options?:boolean|AddEventListenerOptions):void;
 addEventListener<K extends keyof HTMLElementEventMap>(type:K,listener:(this:HTMLElement,e:HTMLElementEventMap[K])=>any,options?:boolean|AddEventListenerOptions):void;
 addEventListener(type:string,listener:EventListenerOrEventListenerObject|null,options?:boolean|AddEventListenerOptions):void;
}
declare global{interface HTMLElementTagNameMap{'rf-logic-bridge':LogicBridge;}}
