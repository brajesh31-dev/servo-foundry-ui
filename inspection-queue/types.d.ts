export {};
declare global {
  interface ServoFoundryInspectionQueueDetail {
    /** Same one-based number as page. */
    value: number;
    page: number;
    pages: number;
  }
  interface ServoFoundryInspectionQueue extends HTMLElement {
    page: number;
    pages: number;
    /** Alias for page. */
    value: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryInspectionQueue, ev: CustomEvent<ServoFoundryInspectionQueueDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-inspection-queue': ServoFoundryInspectionQueue; }
}
