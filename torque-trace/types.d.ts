export {};
declare global {
  interface ServoFoundryTorqueTraceDetail { index: number; value: number; samples: number[]; }
  interface ServoFoundryTorqueTrace extends HTMLElement {
    get samples(): number[];
    set samples(value: readonly number[]);
    index: number;
    readonly value: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryTorqueTrace, ev: CustomEvent<ServoFoundryTorqueTraceDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-torque-trace': ServoFoundryTorqueTrace; }
}
