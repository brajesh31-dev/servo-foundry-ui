export {};
declare global {
  interface ServoFoundryOpticGantryDetail { value: number; }
  interface ServoFoundryOpticGantry extends HTMLElement {
    value: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryOpticGantry, ev: CustomEvent<ServoFoundryOpticGantryDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-optic': ServoFoundryOpticGantry; }
}
