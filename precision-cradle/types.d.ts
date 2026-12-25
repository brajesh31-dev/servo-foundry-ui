export {};
declare global {
  type ServoFoundrySamplePart = 'ring' | 'hex' | 'pin';
  interface ServoFoundryTransferDetail {
    value: ServoFoundrySamplePart[];
    id: ServoFoundrySamplePart;
    action: 'seat' | 'return';
  }
  interface ServoFoundryPrecisionCradle extends HTMLElement {
    value: ServoFoundrySamplePart[];
    readonly selected: ServoFoundrySamplePart | null;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryPrecisionCradle, ev: CustomEvent<ServoFoundryTransferDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-precision-cradle': ServoFoundryPrecisionCradle; }
}
