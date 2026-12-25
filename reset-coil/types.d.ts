export {};
declare global {
  interface ServoFoundryResetRequest { requestCount: number; command: 'reset'; }
  interface ServoFoundryResetCoil extends HTMLElement {
    label: string;
    disabled: boolean;
    readonly requestCount: number;
    reset(): void;
    addEventListener(type: 'reset-request', listener: (this: ServoFoundryResetCoil, ev: CustomEvent<ServoFoundryResetRequest>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-reset-coil': ServoFoundryResetCoil; }
}
