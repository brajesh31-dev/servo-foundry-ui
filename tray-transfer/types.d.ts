export {};
declare global {
  interface ServoFoundryTrayItem { id: string; label: string; }
  interface ServoFoundryTrayDetail { value: string[]; available: string[]; }
  interface ServoFoundryTrayTransfer extends HTMLElement {
    get items(): ServoFoundryTrayItem[]; set items(v: ReadonlyArray<ServoFoundryTrayItem>);
    get value(): string[]; set value(v: ReadonlyArray<string>);
    readonly available: string[];
    limit: number; disabled: boolean; reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryTrayTransfer, ev: CustomEvent<ServoFoundryTrayDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-tray-transfer': ServoFoundryTrayTransfer; }
}
