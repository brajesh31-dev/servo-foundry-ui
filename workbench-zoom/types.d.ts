export {};
declare global {
  interface ServoFoundryWorkbenchZoomDetail {
    /** Actual percentage of original vector scale. */
    value: number;
  }
  interface ServoFoundryWorkbenchZoom extends HTMLElement {
    min: number;
    /** Setter requests upper bound; getter is last reachable step. */
    max: number;
    step: number;
    value: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryWorkbenchZoom, ev: CustomEvent<ServoFoundryWorkbenchZoomDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-workbench-zoom': ServoFoundryWorkbenchZoom; }
}
