export {};
declare global {
  type ServoFoundryInspectionTimerStatus = 'idle' | 'running' | 'paused' | 'finished';
  interface ServoFoundryInspectionTimerSnapshot {
    status: ServoFoundryInspectionTimerStatus;
    value: number;
    remainingMs: number;
    duration: number;
  }
  interface ServoFoundryInspectionTimerCompleteDetail extends ServoFoundryInspectionTimerSnapshot {
    action: 'complete';
    status: 'finished';
    value: 0;
    remainingMs: 0;
  }
  type ServoFoundryInspectionTimerChangeDetail =
    | (ServoFoundryInspectionTimerSnapshot & { action: 'start' | 'resume'; status: 'running' })
    | (ServoFoundryInspectionTimerSnapshot & { action: 'pause'; status: 'paused' })
    | (ServoFoundryInspectionTimerSnapshot & { action: 'reset'; status: 'idle' })
    | ServoFoundryInspectionTimerCompleteDetail;
  interface ServoFoundryInspectionTimer extends HTMLElement {
    /** Duration in whole seconds, normalized to 1..86400. */
    duration: number;
    disabled: boolean;
    readonly status: ServoFoundryInspectionTimerStatus;
    /** Sampled nonnegative time remaining, which may reach zero before completion is observed. */
    readonly remainingMs: number;
    /** Ceiling seconds remaining. */
    readonly value: number;
    start(): boolean;
    pause(): boolean;
    resume(): boolean;
    /** Explicit cancellation/reset; allowed even when disabled. Returns whether state changed. */
    reset(): boolean;
    addEventListener(type: 'complete', listener: (this: ServoFoundryInspectionTimer, ev: CustomEvent<ServoFoundryInspectionTimerCompleteDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: 'change', listener: (this: ServoFoundryInspectionTimer, ev: CustomEvent<ServoFoundryInspectionTimerChangeDetail>) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  }
  interface HTMLElementTagNameMap {
    'rf-inspection-timer': ServoFoundryInspectionTimer;
  }
}
