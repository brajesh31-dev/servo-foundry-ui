export {};
declare global {
  interface ServoFoundryPurgeItem { id: string; label: string; }
  interface ServoFoundryPurgeDetail { action: "clear" | "undo"; value: ServoFoundryPurgeItem[]; canUndo: boolean; }
  interface ServoFoundrySamplePurge extends HTMLElement {
    get value(): ServoFoundryPurgeItem[]; set value(v: ReadonlyArray<ServoFoundryPurgeItem>);
    readonly pending: boolean; readonly canUndo: boolean; disabled: boolean;
    requestClear(): boolean; cancelClear(): boolean; confirmClear(): boolean; undo(): boolean; reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundrySamplePurge, ev: CustomEvent<ServoFoundryPurgeDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-sample-purge': ServoFoundrySamplePurge; }
}
