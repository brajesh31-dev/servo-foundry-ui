export {};
declare global {
  interface ServoFoundryMemoryPreset { id: string; label: string; }
  interface ServoFoundryMemoryDetail { value: string; remembered: string; }
  interface ServoFoundryModeMemory extends HTMLElement {
    get presets(): ServoFoundryMemoryPreset[]; set presets(v: ReadonlyArray<ServoFoundryMemoryPreset>);
    value: string; remembered: string; disabled: boolean;
    remember(): boolean; recall(): boolean; reset(): void;
    addEventListener(type: 'input' | 'change' | 'memory-change', listener: (this: ServoFoundryModeMemory, ev: CustomEvent<ServoFoundryMemoryDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-mode-memory': ServoFoundryModeMemory; }
}
