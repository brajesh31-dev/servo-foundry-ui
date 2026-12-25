/** Global browser custom element registered by battery-stack.js. */
export {};
declare global {
  interface ServoFoundryBatteryStack extends HTMLElement {
    /** Finite app supplied value within the effective maximum. */
    value: number;
    max: number;
    /** Low band fraction between 0 and 1, default 0.2. */
    low: number;
    /** Visually muted only; app-supplied value remains authoritative. */
    disabled: boolean;
    reset(): void;
  }
  interface HTMLElementTagNameMap {
    'rf-battery-stack': ServoFoundryBatteryStack;
  }
}
