export {};
declare global {
  type ServoFoundryFolioPanel = 'inspection' | 'parts' | 'notes' | '';
  interface ServoFoundryFolioDetail { value: ServoFoundryFolioPanel; }
  interface ServoFoundryServiceFolio extends HTMLElement {
    value: ServoFoundryFolioPanel;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryServiceFolio, ev: CustomEvent<ServoFoundryFolioDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-service-folio': ServoFoundryServiceFolio; }
}
