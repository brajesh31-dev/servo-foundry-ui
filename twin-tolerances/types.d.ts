export {};
declare global {
  interface ServoFoundryInterval {
    lower: number;
    upper: number;
  }
  interface ServoFoundryIntervalEventDetail { value: ServoFoundryInterval; }
  interface ServoFoundryTwinTolerances extends HTMLElement {
    min: number;
    max: number;
    step: number;
    lower: number;
    upper: number;
    /** Reads a fresh pair. Assign one endpoint to clamp or both to sort. */
    get value(): ServoFoundryInterval;
    set value(value: Partial<ServoFoundryInterval>);
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryTwinTolerances, ev: CustomEvent<ServoFoundryIntervalEventDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap {
    'rf-twin-tolerances': ServoFoundryTwinTolerances;
  }
}
