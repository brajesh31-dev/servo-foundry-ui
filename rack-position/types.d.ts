export {};
declare global {
  interface ServoFoundryRackCoordinate { row: number; column: number; }
  interface ServoFoundryRackDetail { value: ServoFoundryRackCoordinate; }
  interface ServoFoundryRackPosition extends HTMLElement {
    get value(): ServoFoundryRackCoordinate; set value(v: Partial<ServoFoundryRackCoordinate>);
    rows: number; columns: number; row: number; column: number; disabled: boolean; reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryRackPosition, ev: CustomEvent<ServoFoundryRackDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-rack-position': ServoFoundryRackPosition; }
}
