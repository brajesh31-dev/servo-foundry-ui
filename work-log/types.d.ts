export {};
declare global {
  interface ServoFoundryWorkLogDetail { value: string; }
  interface ServoFoundryWorkLog extends HTMLElement {
    value:string; maxLength:number; minLength:number; rows:number; required:boolean; disabled:boolean; readonly validity:ValidityState; readonly validationMessage:string; readonly willValidate:boolean; checkValidity():boolean; reportValidity():boolean; reset():void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryWorkLog, ev: CustomEvent<ServoFoundryWorkLogDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-work-log': ServoFoundryWorkLog; }
}
