export {};
declare global {
  interface ServoFoundryControlTrayCommand { id: string; label: string; disabled?: boolean; }
  interface ServoFoundryControlTrayNormalizedCommand { id: string; label: string; disabled: boolean; }
  interface ServoFoundryControlTrayDetail { id: string; label: string; }
  interface ServoFoundryControlTray extends HTMLElement {
    get commands(): ServoFoundryControlTrayNormalizedCommand[];
    set commands(value: readonly ServoFoundryControlTrayCommand[]);
    open: boolean;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'command', listener: (this: ServoFoundryControlTray, ev: CustomEvent<ServoFoundryControlTrayDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-control-tray': ServoFoundryControlTray; }
}
