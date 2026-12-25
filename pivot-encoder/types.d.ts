export {};
declare global {
  interface ServoFoundryPivotEncoderDetail { value: number; }
  interface ServoFoundryPivotEncoder extends HTMLElement {
    /** Integer minimum; allowed configuration range -1000..999. */
    min: number;
    /** Getter is the last step-aligned index, setter configures requested maximum. */
    max: number;
    /** Positive integer lattice increment. */
    step: number;
    /** Current snapped and bounded integer index. */
    value: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryPivotEncoder, ev: CustomEvent<ServoFoundryPivotEncoderDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-pivot-encoder': ServoFoundryPivotEncoder; }
}
