export {};
declare global {
  interface ServoFoundryColorDetail { value: string; }
  interface ServoFoundryPaintCartridge extends HTMLElement {
    /** Normalizes a full six-digit hexadecimal string. */
    value: string;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryPaintCartridge, ev: CustomEvent<ServoFoundryColorDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-paint-cartridge': ServoFoundryPaintCartridge; }
}
