export {};
declare global {
  /** Percentage of the calibrated-left specimen, normalized to 0..100. */
  interface ServoFoundryLensCalibrationDetail { value: number; }
  interface ServoFoundryLensCalibration extends HTMLElement {
    value: number;
    /** Positive integer divisor of 100, otherwise normalized to 1. */
    step: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryLensCalibration, ev: CustomEvent<ServoFoundryLensCalibrationDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-lens-calibration': ServoFoundryLensCalibration; }
}
