export {};
declare global {
  interface ServoFoundryCodeWheelsDetail { value: string; }
  interface ServoFoundryCodeWheels extends HTMLElement {
    length:number; value:string; disabled:boolean; reset():void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryCodeWheels, ev: CustomEvent<ServoFoundryCodeWheelsDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-code-wheels': ServoFoundryCodeWheels; }
}
