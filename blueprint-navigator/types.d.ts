export {};
declare global {
  interface ServoFoundryBlueprintView { x: number; y: number; zoom: number; }
  interface ServoFoundryBlueprintDetail { value: ServoFoundryBlueprintView; }
  interface ServoFoundryBlueprintNavigator extends HTMLElement {
    get value(): ServoFoundryBlueprintView; set value(v: Partial<ServoFoundryBlueprintView>);
    x: number; y: number; zoom: number; disabled: boolean; reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryBlueprintNavigator, ev: CustomEvent<ServoFoundryBlueprintDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-blueprint-navigator': ServoFoundryBlueprintNavigator; }
}
