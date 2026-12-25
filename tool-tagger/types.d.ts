export {};
declare global {
  interface ServoFoundryTagsDetail { value: string[]; }
  interface ServoFoundryToolTagger extends HTMLElement {
    value: string[];
    maxLength: number;
    limit: number;
    required: boolean;
    disabled: boolean;
    readonly validity: ValidityState | undefined;
    readonly validationMessage: string;
    readonly willValidate: boolean;
    checkValidity(): boolean;
    reportValidity(): boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryToolTagger, ev: CustomEvent<ServoFoundryTagsDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-tool-tagger': ServoFoundryToolTagger; }
}
