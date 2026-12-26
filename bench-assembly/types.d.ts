export {};
declare global {
  interface ServoFoundryBenchAssembly extends HTMLElement {
    value: number;
    /** Reset progress to zero, regardless of connected value. */
    reset(): void;
  }
  interface HTMLElementTagNameMap { 'rf-assembly': ServoFoundryBenchAssembly; }
}
