export {};
declare global {
  type ServoFoundryDockTool = 'SEN' | 'CLP' | 'PRO' | 'BRU';
  interface ServoFoundryToolDockDetail { value: ServoFoundryDockTool[]; }
  interface ServoFoundryToolDock extends HTMLElement {
    value: ServoFoundryDockTool[];
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryToolDock, ev: CustomEvent<ServoFoundryToolDockDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-dock': ServoFoundryToolDock; }
}
