/** Compile-only browser consumer checking six independent global tag contracts. */
const capacity = document.createElement('rf-battery-stack');
capacity.max = 100;
capacity.value = 65;
capacity.low = 0.2;
capacity.reset();
const interval = document.createElement('rf-twin-tolerances');
interval.value = { lower: 25, upper: 75 };
interval.value = { lower: 30 };
const low: number = interval.value.lower;
interval.addEventListener('change', event => {
  const upper: number = event.detail.value.upper;
  void upper;
});
const rack = document.createElement('rf-diagnostic-rack');
rack.options = [{ id: 'local', label: 'Local sample' }];
rack.value = 'local';
rack.addEventListener('change', event => {
  const choice: string = event.detail.value;
  void choice;
});
const flag = document.createElement('rf-fault-flag');
flag.open = true;
flag.severity = 'warning';
flag.message = 'Local notice';
flag.addEventListener('dismiss', event => {
  const open: false = event.detail.open;
  void open;
});
const tray = document.createElement('rf-optical-tray');
tray.accept = '.txt';
tray.file = new File(['sample'], 'sample.txt', { type: 'text/plain' });
tray.addEventListener('change', event => {
  const f: File | null = event.detail.file;
  const source: 'picker' | 'drop' | 'remove' = event.detail.source;
  void f;
  void source;
});
const cradle = document.createElement('rf-precision-cradle');
cradle.value = ['ring', 'pin'];
const chosen: ServoFoundrySamplePart | null = cradle.selected;
cradle.addEventListener('change', event => {
  const id: ServoFoundrySamplePart = event.detail.id;
  const action: 'seat' | 'return' = event.detail.action;
  void id;
  void action;
});
// @ts-expect-error application-supplied reading is a number
capacity.value = 'not numeric';
// @ts-expect-error unknown notice severity is outside the typed contract
flag.severity = 'invalid';
// @ts-expect-error this is not a supported part ID
cradle.value = ['invalid'];
void low;
void chosen;
