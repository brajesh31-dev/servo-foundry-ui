export {};
declare global {
  interface ServoFoundryPrecisionAllocation { a: number; b: number; }
  interface ServoFoundryPrecisionSplitDetail {
    value: ServoFoundryPrecisionAllocation;
    total: number;
  }
  interface ServoFoundryPrecisionSplit extends HTMLElement {
    get value(): ServoFoundryPrecisionAllocation;
    set value(value: Partial<ServoFoundryPrecisionAllocation>);
    total: number;
    step: number;
    a: number;
    b: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryPrecisionSplit, ev: CustomEvent<ServoFoundryPrecisionSplitDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-precision-split': ServoFoundryPrecisionSplit; }
}
