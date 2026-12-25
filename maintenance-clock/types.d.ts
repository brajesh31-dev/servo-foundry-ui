export {};
declare global {
  /** Normalized local wall-clock value and native validity. No date or timezone. */
  interface ServoFoundryMaintenanceClockDetail {
    value: string;
    valid: boolean;
  }
  interface ServoFoundryMaintenanceClock extends HTMLElement {
    /** HH:mm with optional nonzero seconds/fraction, or empty. */
    value: string;
    min: string;
    max: string;
    /** Normalized string of integer seconds or 'any'; setter also accepts a number. */
    get step(): string;
    set step(value: string | number);
    required: boolean;
    disabled: boolean;
    name: string;
    readonly validity: ValidityState;
    readonly validationMessage: string;
    checkValidity(): boolean;
    reportValidity(): boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryMaintenanceClock, ev: CustomEvent<ServoFoundryMaintenanceClockDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap {
    'rf-maintenance-clock': ServoFoundryMaintenanceClock;
  }
}
