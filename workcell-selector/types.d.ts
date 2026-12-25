export {};
declare global {
  type ServoFoundryStation = 'assembly' | 'inspection' | 'dispatch';
  interface ServoFoundryStationDetail { value: ServoFoundryStation; }
  interface ServoFoundryWorkcellSelector extends HTMLElement {
    value: ServoFoundryStation;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryWorkcellSelector, ev: CustomEvent<ServoFoundryStationDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-workcell-selector': ServoFoundryWorkcellSelector; }
}
