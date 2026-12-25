export {};
declare global {
  /** A native calendar edit snapshot, not a UTC instant. */
  interface ServoFoundryShiftDrumDetail {
    value: string;
    valid: boolean;
  }
  interface ServoFoundryShiftDrum extends HTMLElement {
    /** Normalized Gregorian YYYY-MM-DD, or empty. */
    value: string;
    min: string;
    max: string;
    required: boolean;
    disabled: boolean;
    name: string;
    readonly validity: ValidityState;
    readonly validationMessage: string;
    checkValidity(): boolean;
    reportValidity(): boolean;
    /** Silently restore the first connected calendar value, not the initial bounds. */
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryShiftDrum, ev: CustomEvent<ServoFoundryShiftDrumDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap {
    'rf-shift-drum': ServoFoundryShiftDrum;
  }
}
