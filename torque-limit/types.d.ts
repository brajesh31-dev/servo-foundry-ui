export {};
declare global {
  interface ServoFoundryThresholdDetail { value: number; }
  interface ServoFoundryTorqueLimit extends HTMLElement {
    min: number;
    max: number;
    step: number;
    /** Editable fictional numeric threshold, not an equipment safety limit. */
    value: number;
    /** Independent supplied reading, not a physical measurement. */
    reading: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryTorqueLimit, ev: CustomEvent<ServoFoundryThresholdDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-torque-limit': ServoFoundryTorqueLimit; }
}
