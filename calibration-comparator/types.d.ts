export {};
declare global {
  interface ServoFoundryCalibrationPair { a: number; b: number; }
  interface ServoFoundryCalibrationComparatorDetail {
    value: ServoFoundryCalibrationPair;
    /** Exact signed b minus a. */
    delta: number;
  }
  interface ServoFoundryCalibrationComparator extends HTMLElement {
    /** Reading returns both samples; assigning one endpoint preserves the other. */
    get value(): ServoFoundryCalibrationPair;
    set value(value: Partial<ServoFoundryCalibrationPair>);
    min: number;
    /** Effective last lattice point; setter configures requested upper bound. */
    max: number;
    step: number;
    a: number;
    b: number;
    readonly delta: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryCalibrationComparator, ev: CustomEvent<ServoFoundryCalibrationComparatorDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-calibration-comparator': ServoFoundryCalibrationComparator; }
}
