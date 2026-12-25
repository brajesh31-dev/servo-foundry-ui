export {};
declare global {
  interface ServoFoundryTrimPoint { x: number; y: number; }
  interface ServoFoundryTrimDetail { value: ServoFoundryTrimPoint; }
  interface ServoFoundryServoTrim extends HTMLElement {
    /** Reading returns both normalized axes; an assignment may update one or both. */
    get value(): ServoFoundryTrimPoint;
    set value(value: Partial<ServoFoundryTrimPoint>);
    x: number;
    y: number;
    limit: number;
    step: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryServoTrim, ev: CustomEvent<ServoFoundryTrimDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-servo-trim': ServoFoundryServoTrim; }
}
