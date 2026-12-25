export {};
declare global {
  type ServoFoundryNoticeSeverity = 'notice' | 'warning' | 'error';
  interface ServoFoundryNoticeDismissal { open: false; severity: ServoFoundryNoticeSeverity; message: string; }
  interface ServoFoundryFaultFlag extends HTMLElement {
    open: boolean;
    severity: ServoFoundryNoticeSeverity;
    message: string;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'dismiss', listener: (this: ServoFoundryFaultFlag, ev: CustomEvent<ServoFoundryNoticeDismissal>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-fault-flag': ServoFoundryFaultFlag; }
}
