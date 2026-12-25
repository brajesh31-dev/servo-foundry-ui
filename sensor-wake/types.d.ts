export {};
declare global {
  
  interface ServoFoundrySensorWake extends HTMLElement {
    busy: boolean; reset(): void;
  }
  interface HTMLElementTagNameMap { 'rf-sensor-wake': ServoFoundrySensorWake; }
}
