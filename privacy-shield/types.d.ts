export {};
declare global {
  interface ServoFoundryPrivacyShieldDetail { value: string; }
  interface ServoFoundryPrivacyShieldRevealDetail { revealed:boolean; }
  interface ServoFoundryPrivacyShield extends HTMLElement {
    value:string; maxLength:number; required:boolean; revealed:boolean; disabled:boolean; readonly validity:ValidityState; readonly validationMessage:string; checkValidity():boolean; reportValidity():boolean; reset():void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryPrivacyShield, ev: CustomEvent<ServoFoundryPrivacyShieldDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: 'reveal-change', listener: (this: ServoFoundryPrivacyShield, ev: CustomEvent<ServoFoundryPrivacyShieldRevealDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-privacy-shield': ServoFoundryPrivacyShield; }
}
