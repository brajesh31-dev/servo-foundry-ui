export {};
declare global {
  type ServoFoundryDocketId = 'inspect' | 'label' | 'proof' | 'file';
  interface ServoFoundryDocketDetail { value: ServoFoundryDocketId[]; completed: number; total: number; action: 'toggle' | 'all' | 'clear'; id: ServoFoundryDocketId | null; }
  interface ServoFoundryJobDocket extends HTMLElement {
    value: ServoFoundryDocketId[];
    name: string;
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryJobDocket, ev: CustomEvent<ServoFoundryDocketDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-job-docket': ServoFoundryJobDocket; }
}
