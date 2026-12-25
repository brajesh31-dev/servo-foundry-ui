export {};
declare global {
  interface ServoFoundryVentHoodDetail { open: boolean; }
  interface ServoFoundryVentHood extends HTMLElement {
    open: boolean;
    disabled: boolean;
    label: string;
    reset(): void;
    addEventListener(type: 'toggle', listener: (this: ServoFoundryVentHood, ev: CustomEvent<ServoFoundryVentHoodDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-vent-hood': ServoFoundryVentHood; }
}
