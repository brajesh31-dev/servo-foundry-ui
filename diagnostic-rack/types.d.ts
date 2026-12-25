export {};
declare global {
  interface ServoFoundryInspectionOption {
    id: string;
    label: string;
    detail?: string;
  }
  interface ServoFoundryInspectionSelectionDetail { value: string; }
  interface ServoFoundryDiagnosticRack extends HTMLElement {
    options: ServoFoundryInspectionOption[];
    /** Committed ID, or empty string when no matching option is selected. */
    value: string;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryDiagnosticRack, ev: CustomEvent<ServoFoundryInspectionSelectionDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap {
    'rf-diagnostic-rack': ServoFoundryDiagnosticRack;
  }
}
