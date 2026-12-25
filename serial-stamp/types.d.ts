export {};
declare global {
  interface ServoFoundrySerialDetail { value: string; }
  interface ServoFoundrySerialStamp extends HTMLElement {
    value: string;
    minLength: number;
    maxLength: number;
    required: boolean;
    disabled: boolean;
    readonly validity: ValidityState | undefined;
    readonly validationMessage: string;
    readonly willValidate: boolean;
    checkValidity(): boolean;
    reportValidity(): boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundrySerialStamp, ev: CustomEvent<ServoFoundrySerialDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-serial-stamp': ServoFoundrySerialStamp; }
}
