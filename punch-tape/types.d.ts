export type PunchToken = 'inspect' | 'clean' | 'label';
export interface PunchValueDetail { value: PunchToken[]; cursor: number; }
export interface PunchCursorDetail { cursor: number; }
export interface PunchTape extends HTMLElement {
  value: PunchToken[];
  readonly cursor: number;
  maxLength: number;
  disabled: boolean;
  readonly form: HTMLFormElement | null;
  readonly name: string;
  insert(token: PunchToken): boolean;
  removePrevious(): boolean;
  moveCursor(index: number): void;
  reset(): void;
  addEventListener<K extends 'input' | 'change'>(type: K, listener: (this: PunchTape, ev: CustomEvent<PunchValueDetail>) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: 'cursor-change', listener: (this: PunchTape, ev: CustomEvent<PunchCursorDetail>) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
}
declare global {
  interface HTMLElementTagNameMap { 'rf-punch-tape': PunchTape; }
}
