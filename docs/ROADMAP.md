# Servo Foundry UI — implementation roadmap · expanded target 167

The first fixed target of 50 real independent controls was completed and verified live. The expansion target is 167, selected once from 51–300. The source phase is explicitly separated from deployed evidence. Developer documentation and public package distribution are separately gated. Do not count a proposal, theme variant, test fixture or illustration as a shipped control.

| # | Control | Actual UI function | Mechanical interaction | State |
|--:|---|---|---|---|
| 1 | Iris Coupler | Boolean switch | Press the central rotor; jaws engage or release the bearing. | Verified preview |
| 2 | Optic Gantry | Single range | The optical carriage travels along a lead-screw rail. | Verified preview |
| 3 | Tool Dock | Multi-select | Seat and lift distinct modules into their own physical sockets. | Verified preview |
| 4 | Bench Assembly | Controlled progress | The robot gains distinct parts as the supplied value advances. | Verified preview |
| 5 | Gear Ratio | Single-choice radio | A selector fork engages one of three counter-rotating gear pairs. | Verified preview |
| 6 | Servo Trim | XY vector input | A central gimbal knob traces exact signed offsets. | Verified preview |
| 7 | Pivot Encoder | Bounded integer stepper | Index detents turn a physical rotor; keyboard tabs allow single-step changes. | Verified preview |
| 8 | Service Guard | Deliberate hold-to-confirm | Raise transparent safety cover, hold latch, commit only after threshold; short hold cancels. | Verified preview |
| 9 | Module Conveyor | Sortable list | Drag physical module between marked assembly positions, keyboard reorder, invalid drop returns. | Verified preview |
| 10 | Core Relay | Application status | Original service robot changes eye, tool and pose with idle, working, error or ready supplied by app. | Verified preview |
| 11 | Battery Stack | Bounded capacity meter | Industrial cells light according to real remaining capacity; no hidden auto-progress. | Verified preview |
| 12 | Twin Tolerances | Dual range | A dial caliper's two jaws represent ordered lower/upper limits. | Verified preview |
| 13 | Diagnostic Rack | Searchable combobox | Inspection sample plates slide out for matching text; select one plate by keyboard or touch. | Verified preview |
| 14 | Fault Flag | Dismissible alert | A red fault pennant rises on error and retracts only on dismissal. | Verified preview |
| 15 | Optical Tray | File attachment | Local sample document enters a transparent receiving tray, actual selected file name and removal. | Verified preview |
| 16 | Precision Cradle | Drag/drop target | Transfer a sample part from an available bay to the inspection cradle; reject unsupported item. | Verified preview |
| 17 | Service Folio | Accordion | A robot tool case unfolds real slotted content panels through independent hinges. | Verified preview |
| 18 | Workcell Selector | Tabs | A rotating workbench presents one station and corresponding panel, focus remains correct. | Verified preview |
| 19 | Torque Limit | Threshold control | Knurled safety stop moves alongside an engraved target; app reads actual value. | Verified preview |
| 20 | Reset Coil | Reset command | A spring-loaded recoil key returns the related local state only when activated. | Verified preview |
| 21 | Repair History | Undo/redo pair | Separate return/forward ratchets restore committed local history, boundaries disabled. | Verified preview |
| 22 | Job Docket | Task checklist | Robot work orders are represented by paperless mechanical completion tabs; select/unselect. | Verified preview |
| 23 | Paint Cartridge | Color input | Swivel a paint swatch drum, chosen color appears on a real sample plate. | Verified preview |
| 24 | Serial Stamp | Text input | Type a fictional serial into an engraved nameplate, with live character limit. | Verified preview |
| 25 | Tool Tagger | Tag input | Label tiles slide into individual rack slots; add unique tags/remove selected. | Verified preview |
| 26 | Shift Drum | Date picker | Rotate separate date drums, select an actual date with unavailable days marked. | Verified preview |
| 27 | Maintenance Clock | Time picker | A servo clock has linked hour/minute discs, selecting real time on the clock face. | Verified preview |
| 28 | Inspection Timer | Timer | Set marked mechanical countdown; actual elapsed/remaining time moves hand, pause/reset. | Verified preview |
| 29 | Lens Calibration | Image comparison | Move physical lens carriage across same registered original sample pair, actual coverage split. | Verified preview |
| 30 | Joint Envelope | Two-axis range bounds | Set shoulder and wrist limits with two independent labelled angular stops; actual values. | Verified preview |
| 31 | Routing Matrix | Connection editor | Join a named source port to a destination; committed graph edges and explicit disconnect. | Verified preview |
| 32 | Torque Trace | Chart cursor | Move a carriage along actual data points and reveal values using labels, not only color. | Verified preview |
| 33 | Control Tray | Command menu | Pull a physical drawer holding real selectable application actions; closing restores focus. | Verified preview |
| 34 | Vent Hood | Disclosure | Lift the instrument's inspection panel to expose actual content; close returns focus. | Verified preview |
| 35 | Work Log | Multiline text editor | A reusable industrial note plate expands to accept multiple lines and retains literal text. | Verified preview |
| 36 | Code Wheels | Sample OTP input | Six original numbered wheel positions collect a fictional demonstration code, never real secrets. | Verified preview |
| 37 | Privacy Shield | Toggle visibility | Slide a metal shield across a local sample text field; actual masked/revealed state. | Verified preview |
| 38 | Tool Rack Gauge | Rating | Five physical tool sockets lock through selected count; keyboard radio semantics. | Verified preview |
| 39 | Inspection Queue | Bounded pagination | Turn a carousel of inspection tray pages; one page at a time, correct first/last limits. | Verified preview |
| 40 | Calibration Comparator | Numeric comparison | Adjust a sample under matched optical heads; actual two sample values and delta. | Verified preview |
| 41 | Precision Split | Allocation | Move a sliding separator between two reservoirs of fictional resources; complementary ratio values. | Verified preview |
| 42 | Axis Mode Selector | Select menu | A physical keyed selector rotates to the chosen option, supporting native keyboard and unavailable options. | Verified preview |
| 43 | Workbench Zoom | Magnification | Drag a modeled lens over a fictional printed circuit and set magnification with native keys; no network. | Verified preview |
| 44 | Sensor Wake | Indeterminate loader | A scanner sweeps across the specimen while an actual app busy property is true; stops instantly when false. | Verified preview |
| 45 | Tray Transfer | Transfer list | Select individual parts and transfer between two bins with real available/selected sets. | Verified preview |
| 46 | Blueprint Navigator | Pan and zoom coordinate control | A mechanical viewfinder slides across blueprint pan coordinates, zoom is a separate value. | Verified preview |
| 47 | Rack Position | Grid selection | Choose a particular visible rack slot with directional focus and selection; exact row/column. | Verified preview |
| 48 | Mode Memory | Preset selector | Slide numbered preset blocks into a selector, preserve actual selected preset ID. | Verified preview |
| 49 | Workcell Banner | Non-modal toast | A mechanical status flag pops from a slot on supplied notice and can be dismissed. | Verified preview |
| 50 | Sample Purge | Reversible clear | Empty a local sample tray only on an explicit deliberate gesture, offer actual undo of cleared items. | Verified preview |
| 51 | Punch Tape | Ordered sequence editor | A moving paper strip commits the actual punched token; transport sets insertion point and removal changes the ordered array. | Isolated browser and declaration verification passed ([run 51873524628](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51873524628)); integrated deployment verified ([run 51873822955](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51873822955)) |
| 52 | Stencil Aperture | Four-edge crop editor | Four independent physical blades operate a real clipped rectangular image field; normalized coordinates retain a minimum opening. | Isolated browser and declaration verification passed ([run 51874326632](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51874326632)); integrated Pages verified ([run 51874627475](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51874627475)) |
| 53 | Balance Rail | Weighted moment comparator | Two movable virtual masses and distances determine actual moments and beam tilt, with exact equilibrium. | Isolated browser and declaration verification passed ([run 51875179322](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51875179322)); integrated Pages verified ([run 51875448483](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51875448483)) |
| 54 | Logic Bridge | Boolean expression editor | Two independent relay switches and AND/OR/XOR rule compute a real output and animate actual signal path. | Isolated browser and declaration verification passed ([run 51875989553](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51875989553)); integrated Pages pending |

The appearance is original vector mechanics first, with a later selective registered-render pass only if valuable. Each control requires distinct semantic functionality, testable state, independent instances, an accessible hit target, documented events and attributes, reduced-motion behavior, relevant touch/keyboard scenarios and real hosted checks. Confirmations are browser-local prototypes; never connect these controls to real machinery or sensitive operations without an actual safe application integration.
