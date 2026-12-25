export {};
declare global {
  interface ServoFoundryHistoryDetail { value: string; index: number; snapshots: string[]; direction: 'undo' | 'redo'; }
  interface ServoFoundryRepairHistory extends HTMLElement {
    snapshots: string[];
    index: number;
    readonly value: string;
    disabled: boolean;
    record(note: string): boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryRepairHistory, ev: CustomEvent<ServoFoundryHistoryDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-repair-history': ServoFoundryRepairHistory; }
}
