export {};
declare global {
  type ServoFoundryRelayStatus = "idle" | "working" | "error" | "ready";
  interface ServoFoundryRelayDetail { status: "error"; message: string; }
  interface ServoFoundryCoreRelay extends HTMLElement {
    status: ServoFoundryRelayStatus;
    value: ServoFoundryRelayStatus;
    message: string;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'acknowledge', listener: (this: ServoFoundryCoreRelay, ev: CustomEvent<ServoFoundryRelayDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-core-relay': ServoFoundryCoreRelay; }
}
