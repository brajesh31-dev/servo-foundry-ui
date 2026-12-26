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

const folio = document.createElement("rf-service-folio");
folio.value = "notes";
folio.addEventListener("change", event => { const panel: ServoFoundryFolioPanel = event.detail.value; void panel; });
const workcell = document.createElement("rf-workcell-selector");
workcell.value = "inspection";
workcell.addEventListener("change", event => { const station: ServoFoundryStation = event.detail.value; void station; });
const torque = document.createElement("rf-torque-limit");
torque.value = 60; torque.reading = 42;
torque.addEventListener("change", event => { const limit: number = event.detail.value; void limit; });
// @ts-expect-error not one of the supported panel identifiers
folio.value = "unknown";
// @ts-expect-error threshold must be numeric
torque.value = "not a number";

const coil = document.createElement("rf-reset-coil");
coil.label = "Local reset"; coil.reset();
coil.addEventListener("reset-request", event => { const count: number = event.detail.requestCount; void count; });
const localHistory = document.createElement("rf-repair-history");
localHistory.snapshots = ["Draft", "Review"]; localHistory.record("New note");
localHistory.addEventListener("change", event => { const direction: "undo" | "redo" = event.detail.direction; void direction; });
const docket = document.createElement("rf-job-docket");
docket.value = ["inspect", "file"];
docket.addEventListener("change", event => { const selected: ServoFoundryDocketId[] = event.detail.value; void selected; });
// @ts-expect-error unsupported docket item
docket.value = ["unknown"];

const paint = document.createElement("rf-paint-cartridge");
paint.value = "#aabbcc";
paint.addEventListener("change", event => { const color: string = event.detail.value; void color; });
const serial = document.createElement("rf-serial-stamp");
serial.minLength = 3; serial.maxLength = 24; serial.value = "SF-001";
const valid: boolean = serial.checkValidity(); void valid;
const tagger = document.createElement("rf-tool-tagger");
tagger.limit = 8; tagger.value = ["Caliper", "Brush"];
tagger.addEventListener("change", event => { const labels: string[] = event.detail.value; void labels; });
// @ts-expect-error color value must be a string
paint.value = 123;
// @ts-expect-error tag values are strings
tagger.value = [12];

const shiftDate = document.createElement("rf-shift-drum");
shiftDate.value = "2028-02-29"; shiftDate.required = true;
shiftDate.addEventListener("input", e => { const date: string = e.detail.value; const valid: boolean = e.detail.valid; void date; void valid; });
const localClock = document.createElement("rf-maintenance-clock");
localClock.step = 900; localClock.step = "any"; localClock.value = "23:30";
const normalizedStep: string = localClock.step; void normalizedStep;
localClock.addEventListener("change", e => { const valid: boolean = e.detail.valid; void valid; });
const localTimer = document.createElement("rf-inspection-timer");
localTimer.duration = 4;
const started: boolean = localTimer.start(); void started;
localTimer.addEventListener("complete", e => { const status: "finished" = e.detail.status; const zero: 0 = e.detail.remainingMs; void status; void zero; });
localTimer.addEventListener("change", e => { if (e.detail.action === "complete") { const zero: 0 = e.detail.value; void zero; } });
// @ts-expect-error date must remain a literal string
shiftDate.value = new Date();
// @ts-expect-error actual elapsed timer status cannot be set
localTimer.status = "running";

const gearChoice = document.createElement("rf-gear-ratio");
gearChoice.value = "low"; gearChoice.addEventListener("input", e => { const v: ServoFoundryGearRatioValue = e.detail.value; void v; });
const gimbal = document.createElement("rf-servo-trim");
gimbal.value = {x: 15}; gimbal.value = {x: 10,y: -5};
const yAxis: number = gimbal.value.y; void yAxis;
gimbal.addEventListener("change", e => { const xAxis: number = e.detail.value.x; void xAxis; });
const rotor = document.createElement("rf-pivot-encoder");
rotor.min = 3; rotor.max = 18; rotor.step = 4; rotor.value = 7;
rotor.addEventListener("change", e => { const n: number = e.detail.value; void n; });
// @ts-expect-error gear value is a defined literal choice
gearChoice.value = "unavailable";
// @ts-expect-error gimbal axis accepts numbers
gimbal.value = {y: "15"};
// @ts-expect-error rotor value is numeric
rotor.value = "12";

const comparison = document.createElement("rf-lens-calibration");
comparison.value = 45; comparison.step = 5;
comparison.addEventListener("change", e => { const v: number = e.detail.value; void v; });
const anglePair = document.createElement("rf-joint-envelope");
anglePair.value = {lower: -30}; anglePair.upper = 90;
anglePair.addEventListener("change", e => { const upper: number = e.detail.value.upper; void upper; });
const localGraph = document.createElement("rf-routing-matrix");
localGraph.sources = [{id:"blue",label:"Blue token"}]; localGraph.destinations = [{id:"tray-a",label:"Tray A"}];
localGraph.value = [{from:"blue",to:"tray-a"}];
localGraph.addEventListener("input", e => { const edge: ServoFoundryRoutingEdge = e.detail.value[0]; void edge; });
// @ts-expect-error comparison is numeric
comparison.value = "45";
// @ts-expect-error endpoint values are numeric
anglePair.value = {lower:"-30"};
// @ts-expect-error committed logical edge requires both endpoint IDs
localGraph.value = [{from:"blue"}];

const sampleTrace = document.createElement("rf-torque-trace");
sampleTrace.samples = [0,10,20] as const; sampleTrace.index = 1;
sampleTrace.addEventListener("change", e => { const selected: number = e.detail.value; void selected; });
const commandCassette = document.createElement("rf-control-tray");
commandCassette.commands = [{id:"draft",label:"Local draft"}] as const;
commandCassette.addEventListener("command", e => { const chosen: string = e.detail.id; void chosen; });
const disclosureHood = document.createElement("rf-vent-hood");
disclosureHood.label = "Inspection note"; disclosureHood.open = true;
disclosureHood.addEventListener("toggle", e => { const shown: boolean = e.detail.open; void shown; });
// @ts-expect-error chart sample array must contain numbers
sampleTrace.samples = ["0"];
// @ts-expect-error command label is required
commandCassette.commands = [{id:"x"}];
// @ts-expect-error disclosure state is boolean
disclosureHood.open = "yes";

const workNotes = document.createElement("rf-work-log");
workNotes.value = "First\nSecond"; workNotes.rows = 4; workNotes.required = true;
workNotes.addEventListener("change", e => { const notes: string = e.detail.value; void notes; });
const fictionalDigits = document.createElement("rf-code-wheels");
fictionalDigits.length = 4; fictionalDigits.value = "0127";
fictionalDigits.addEventListener("input", e => { const label: string = e.detail.value; void label; });
const displayMask = document.createElement("rf-privacy-shield");
displayMask.value = "Invented sample"; displayMask.revealed = false;
displayMask.addEventListener("reveal-change", e => { const shown: boolean = e.detail.revealed; void shown; });
// @ts-expect-error multiline value is a string
workNotes.value = 123;
// @ts-expect-error leading zeros require string labels
fictionalDigits.value = 127;
// @ts-expect-error revealed is boolean only
displayMask.revealed = "yes";

const rating = document.createElement("rf-tool-rack-gauge");
rating.max=5; rating.value=3; rating.addEventListener("change", e=>{ const v:number=e.detail.value;void v; });
const pageSelector = document.createElement("rf-inspection-queue");
pageSelector.pages=5; pageSelector.page=2; pageSelector.addEventListener("change",e=>{const total:number=e.detail.pages;void total;});
const comparatorPair = document.createElement("rf-calibration-comparator");
comparatorPair.value={a:15};const difference:number=comparatorPair.delta;void difference;
const allotment = document.createElement("rf-precision-split");
allotment.value={a:35};allotment.addEventListener("input",e=>{const total:number=e.detail.total;void total;});
const axisChoice = document.createElement("rf-axis-mode-selector");
axisChoice.options=[{id:"view",label:"Local view"}];axisChoice.value="view";
const magnifier = document.createElement("rf-workbench-zoom");
magnifier.value=200;magnifier.step=25;
// @ts-expect-error rating value must be number
rating.value="3";
// @ts-expect-error comparator delta is read-only
comparatorPair.delta=12;
// @ts-expect-error split values are actual numbers
allotment.value={a:"35"};
// @ts-expect-error options need a label
axisChoice.options=[{id:"bad"}];

const confirmGuard = document.createElement("rf-service-guard");
confirmGuard.holdMs = 600; confirmGuard.addEventListener("confirm", e=>{ const method:"hold"|"review"=e.detail.method;void method; });
const conveyorOrder = document.createElement("rf-module-conveyor");
conveyorOrder.value=["logic","optics","servo","coupler"];
conveyorOrder.addEventListener("change",e=>{const order:ServoFoundryModuleId[]=e.detail.value;void order;});
const localRelay = document.createElement("rf-core-relay");
localRelay.status="working";localRelay.message="Local sample";localRelay.addEventListener("acknowledge",e=>{const state:"error"=e.detail.status;void state;});
const wakeStatus = document.createElement("rf-sensor-wake");wakeStatus.busy=true;
const dualTray = document.createElement("rf-tray-transfer");dualTray.value=["caliper"];
const printView = document.createElement("rf-blueprint-navigator");printView.value={x:15,zoom:150};
const bay = document.createElement("rf-rack-position");bay.value={row:2};bay.column=3;
const presetMemory = document.createElement("rf-mode-memory");presetMemory.value="paper";presetMemory.remembered="outline";
const localBanner = document.createElement("rf-workcell-banner");localBanner.kind="info";localBanner.message="Local sample";localBanner.open=true;
const clearSamples = document.createElement("rf-sample-purge");clearSamples.value=[{id:"a",label:"Paper A"}];
// @ts-expect-error guard confirmation value is read-only
confirmGuard.value=true;
// @ts-expect-error local relay status is finite
localRelay.status="complete";
// @ts-expect-error blueprint coordinates are numeric
printView.value={x:"15"};
// @ts-expect-error sample item label is required
clearSamples.value=[{id:"a"}];

const punchedSequence = document.createElement("rf-punch-tape");
punchedSequence.value=["inspect","label"];
punchedSequence.moveCursor(1);
const inserted: boolean=punchedSequence.insert("clean"); void inserted;
punchedSequence.addEventListener("change", e=>{ const token:"inspect"|"label"|"clean"=e.detail.value[0]; void token; });
punchedSequence.addEventListener("cursor-change", e=>{ const cursor:number=e.detail.cursor; void cursor; });
// @ts-expect-error only supported fictional sample token IDs
punchedSequence.value=["unsupported"];

const cropAperture = document.createElement("rf-stencil-aperture");
cropAperture.value={left:20, right:80};
const cropWidth:number=cropAperture.value.right-cropAperture.value.left;void cropWidth;
cropAperture.addEventListener("change", e=>{const edge:number=e.detail.value.top;void edge;});
// @ts-expect-error normalized edges are numeric
cropAperture.value={left:"20"};

const momentBalance=document.createElement("rf-balance-rail");
momentBalance.value={left:50,leftMass:4};
const leftMoment:number=momentBalance.moments.left;void leftMoment;
momentBalance.addEventListener("change",e=>{const level:boolean=e.detail.balanced;void level;});
// @ts-expect-error distance is a number
momentBalance.value={right:"30"};

const booleanBridge=document.createElement("rf-logic-bridge");
booleanBridge.value={a:true,mode:"xor"};
const booleanOutput:boolean=booleanBridge.output;void booleanOutput;
booleanBridge.addEventListener("change",e=>{const output:boolean=e.detail.output;void output;});
// @ts-expect-error only the three specified Boolean rules
booleanBridge.value={mode:"invalid"};

// Original first four mechanisms: precise approved declarations.
const originalCoupler = document.createElement('rf-coupler');
originalCoupler.checked = true;
originalCoupler.value = false;
originalCoupler.reset();
originalCoupler.addEventListener('change', e => {const engaged:boolean=e.detail.value;void engaged;});
// @ts-expect-error Boolean preference is not a string
originalCoupler.value = 'on';

const originalOptic = document.createElement('rf-optic');
originalOptic.value = 32;
originalOptic.disabled = true;
originalOptic.addEventListener('input', e => {const position:number=e.detail.value;void position;});
// @ts-expect-error property contract is numeric
originalOptic.value = '32';

const originalDock = document.createElement('rf-dock');
originalDock.value = ['SEN','BRU'];
originalDock.addEventListener('change', e => {const tools:ServoFoundryDockTool[]=e.detail.value;void tools;});
// @ts-expect-error unknown identifiers are not supported
originalDock.value = ['UNKNOWN'];

const originalAssembly = document.createElement('rf-assembly');
originalAssembly.value = 25;
originalAssembly.reset();
// @ts-expect-error application progress is a number
originalAssembly.value = '25';
// @ts-expect-error display-only assembly has no disabled property
originalAssembly.disabled = true;
