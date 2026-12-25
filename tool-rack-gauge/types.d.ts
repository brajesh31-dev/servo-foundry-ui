export {};
declare global {
  interface ServoFoundryToolRackGaugeDetail {
    /** Integer 0 through current max, including explicit zero. */
    value: number;
  }
  interface ServoFoundryToolRackGauge extends HTMLElement {
    value: number;
    max: number;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryToolRackGauge, ev: CustomEvent<ServoFoundryToolRackGaugeDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-tool-rack-gauge': ServoFoundryToolRackGauge; }
}
