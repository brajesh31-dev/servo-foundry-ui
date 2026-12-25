export {};
declare global {
  type ServoFoundryModuleId = "optics" | "servo" | "logic" | "coupler";
  interface ServoFoundryConveyorDetail { value: ServoFoundryModuleId[]; }
  interface ServoFoundryModuleConveyor extends HTMLElement {
    get value(): ServoFoundryModuleId[];
    set value(value: ReadonlyArray<ServoFoundryModuleId>);
    disabled: boolean;
    reset(): void;
    addEventListener(type: 'input' | 'change', listener: (this: ServoFoundryModuleConveyor, ev: CustomEvent<ServoFoundryConveyorDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap { 'rf-module-conveyor': ServoFoundryModuleConveyor; }
}
