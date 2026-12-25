export {};
declare global {
  type ServoFoundryGearRatioValue = 'low' | 'direct' | 'high';
  interface ServoFoundryGearRatioDetail { value: ServoFoundryGearRatioValue; }
  interface ServoFoundryGearRatio extends HTMLElement {
    value: ServoFoundryGearRatioValue;
    disabled: boolean;
    /** Silently restores the first connected selection. */
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryGearRatio, ev: CustomEvent<ServoFoundryGearRatioDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-gear-ratio': ServoFoundryGearRatio; }
}
