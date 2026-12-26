export {};
declare global {
  interface ServoFoundryIrisCouplerDetail { value: boolean; }
  interface ServoFoundryIrisCoupler extends HTMLElement {
    checked: boolean;
    value: boolean;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryIrisCoupler, ev: CustomEvent<ServoFoundryIrisCouplerDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-coupler': ServoFoundryIrisCoupler; }
}
