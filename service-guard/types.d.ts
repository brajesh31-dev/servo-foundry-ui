export {};
declare global {
  interface ServoFoundryGuardDetail { value: true; method: "hold" | "review"; action: "digital-sample"; }
  interface ServoFoundryServiceGuard extends HTMLElement {
    readonly value: boolean;
    readonly armed: boolean;
    holdMs: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'confirm', listener: (this: ServoFoundryServiceGuard, ev: CustomEvent<ServoFoundryGuardDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-service-guard': ServoFoundryServiceGuard; }
}
