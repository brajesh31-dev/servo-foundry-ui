export {};
declare global {
  interface ServoFoundryJointInterval { lower: number; upper: number; }
  interface ServoFoundryJointEnvelopeDetail { value: ServoFoundryJointInterval; }
  interface ServoFoundryJointEnvelope extends HTMLElement {
    /** Read both endpoints, or assign one or both. Pair assignment sorts them. */
    get value(): ServoFoundryJointInterval;
    set value(value: Partial<ServoFoundryJointInterval>);
    lower: number;
    upper: number;
    /** Positive integer divisor of 270, restricted to 1..30; otherwise 5. */
    step: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryJointEnvelope, ev: CustomEvent<ServoFoundryJointEnvelopeDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-joint-envelope': ServoFoundryJointEnvelope; }
}
