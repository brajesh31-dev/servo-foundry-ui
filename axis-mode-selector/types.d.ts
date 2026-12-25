export {};
declare global {
  interface ServoFoundryAxisModeOption {
    id: string;
    label: string;
    /** A literal true marks a native unavailable option. */
    disabled?: boolean;
  }
  interface ServoFoundryAxisModeDetail { value: string; }
  interface ServoFoundryAxisModeSelector extends HTMLElement {
    /** Read a normalized fresh option list; assign local option definitions. */
    get options(): Array<Required<ServoFoundryAxisModeOption>>;
    set options(value: ServoFoundryAxisModeOption[]);
    /** Enabled option ID, or empty if no enabled option exists. */
    value: string;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryAxisModeSelector, ev: CustomEvent<ServoFoundryAxisModeDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-axis-mode-selector': ServoFoundryAxisModeSelector; }
}
