export {};
declare global {
  interface ServoFoundryLocalFileDetail {
    file: File | null;
    name: string;
    size: number;
    type: string;
    source: 'picker' | 'drop' | 'remove';
  }
  interface ServoFoundryOpticalTray extends HTMLElement {
    file: File | null;
    value: File | null;
    accept: string;
    maxBytes: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryOpticalTray, ev: CustomEvent<ServoFoundryLocalFileDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-optical-tray': ServoFoundryOpticalTray; }
}
