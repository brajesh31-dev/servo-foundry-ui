export {};
declare global {
  type ServoFoundryBannerKind = "info" | "success" | "warning";
  interface ServoFoundryBannerDetail { kind: ServoFoundryBannerKind; message: string; }
  interface ServoFoundryWorkcellBanner extends HTMLElement {
    open: boolean; kind: ServoFoundryBannerKind; message: string; dismissible: boolean; dismiss(): boolean; reset(): void;
    addEventListener(type: 'dismiss', listener: (this: ServoFoundryWorkcellBanner, ev: CustomEvent<ServoFoundryBannerDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-workcell-banner': ServoFoundryWorkcellBanner; }
}
