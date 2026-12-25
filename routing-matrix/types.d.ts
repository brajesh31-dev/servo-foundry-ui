export {};
declare global {
  interface ServoFoundryRoutingPort { id: string; label: string; }
  interface ServoFoundryRoutingEdge { from: string; to: string; }
  interface ServoFoundryRoutingMatrixDetail { value: ServoFoundryRoutingEdge[]; }
  interface ServoFoundryRoutingMatrix extends HTMLElement {
    /** Each read returns a fresh normalized list; max eight ports per rail. */
    sources: ServoFoundryRoutingPort[];
    destinations: ServoFoundryRoutingPort[];
    /** Only valid unique pairs under the current ports; max 64. */
    value: ServoFoundryRoutingEdge[];
    /** Transient selection; empty when no source is armed. */
    readonly armedSource: string;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryRoutingMatrix, ev: CustomEvent<ServoFoundryRoutingMatrixDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-routing-matrix': ServoFoundryRoutingMatrix; }
}
