# Servo Foundry UI

![Original fictional service robot in a photographic-style workshop concept study](art/service-bench.webp)

**The machine is the control.** Original, reusable browser-native interactive UI mechanisms by Brajesh Kumar. This collection treats an actuated physical object as the underlying usable control rather than artwork beside a normal button.

[Try the live gallery](https://brajesh31-dev.github.io/servo-foundry-ui/) · [Design and architecture](DESIGN.md) · [167-control expansion roadmap](docs/ROADMAP.md) · [Making of](making-of/README.md) · [Testing](docs/TESTING.md) · [Release process](docs/PACKAGE-RELEASE.md) · [Preview package directory](docs/DELIVERY-MATRIX.md) · [Changelog](CHANGELOG.md) · [Maintainer checklist](docs/MAINTAINER-CHECKLIST.md) · [GitHub](https://github.com/brajesh31-dev/servo-foundry-ui)

## Contents

- [Status and scope](#status-and-scope)
- [Why this library exists](#why-this-library-exists)
- [Current controls](#current-controls)
- [Design and motion language](#design-and-motion-language)
- [Quick start](#quick-start)
- [Package and distribution status](#package-and-distribution-status)
- [Verified v0.0.1 preview delivery](#verified-v001-preview-delivery)
- [Native component integration](#native-component-integration)
- [Accessibility and interaction boundaries](#accessibility-and-interaction-boundaries)
- [Verification](#verification)
- [Repository organization](#repository-organization)
- [Reference benchmarks](#reference-benchmarks)
- [Rights, privacy and security](#rights-privacy-and-security)
- [Contributing and support](#contributing-and-support)

## Status and scope

| Milestone | Verified state |
| --- | --- |
| Repository | Public GitHub repository under `brajesh31-dev`, default branch `main` |
| Scope | Historical 50 controls completed; **167 distinct controls** is the confirmed expansion target |
| Latest verified live checkpoint | **54** existing controls, including Logic Bridge; [Pages run 51877165899](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51877165899) passed on exact [source revision dc0ecdc](https://github.com/brajesh31-dev/servo-foundry-ui/commit/dc0ecdcedd0b0a89a9dea8043156cfa66d178942). |
| Extended roadmap | **167** is a separate long-term target. New control development is paused; the current preview delivery scope is the 54 genuine existing controls. |
| Historical closing control families | Rack Position, Mode Memory, Workcell Banner and Sample Purge are implemented and hosted-verified |
| Hosted browser and deployment | Exact revision [db05694](https://github.com/brajesh31-dev/servo-foundry-ui/commit/db05694cbc1f69276ddb8a75c048c6f231bfb366) passed [Pages run 51843737341](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51843737341) at 1280/390/320px, fifty-one local code-archive installations, strict declaration checks, and Pages deployment. Both [CodeQL languages](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51843736530) passed. |
| Current package release status | Verified v0.0.1 code-only preview: 55 public GitHub Packages and 55 named GitHub prereleases, plus 110 exact hash-verified npm stage submissions (55 per scope); registry validation and separate owner approval are required before public npm availability. Development manifests remain private; the 167-control roadmap is separate. |

The 54-control gallery is a **verified functional development preview**, not a completed 167-control production package release or claim of exhaustive accessibility certification. Future source changes require the current revision's own successful test and deployment evidence. A roadmap entry, art layer, design variant, README, or prepared candidate is never counted as a shipped component.

## Punch Tape (RF-051)

[Standalone source demo](punch-tape/index.html) · [API](punch-tape/API.md) · [Testing](punch-tape/TESTING.md). This native form-aware one-file ordered sequence control translates the physical paper strip under a die and records the exact selected token. Transport moves the insertion point, and removal deletes the previous token. Its runtime has embedded CSS, original programmatic graphics, and no dependencies.

## Stencil Aperture (RF-052)

[Standalone source demo](stencil-aperture/index.html) · [API](stencil-aperture/API.md) · [Testing](stencil-aperture/TESTING.md). Move four independent brass handles to alter a real clipped visual field, rather than merely updating a numerical label. The one-file runtime supports supplied local specimen content, native forms, pointer or keyboard operation and a normalized rectangle with minimum width and height.

## Balance Rail (RF-053)

[Standalone source demo](balance-rail/index.html) · [API](balance-rail/API.md) · [Testing](balance-rail/TESTING.md). Drag the two virtual weights along their beam to change distance, choose a local mass, and see the actual product values and calculated physical tilt. Everything lives in a single zero-dependency native custom-element script; no real equipment is involved.

## Logic Bridge (RF-054)

[Standalone source demo](logic-bridge/index.html) · [API](logic-bridge/API.md) · [Testing](logic-bridge/TESTING.md). Two independent mechanical relay levers and an AND/OR/XOR rule select a real Boolean expression. The original vector signal path and physical lamp illuminate from the actual computed result. Single-file zero-dependency runtime; no hardware operation.

## Why this library exists

The Service Bench gallery uses a photographic-style original concept illustration, graphite and olive-green materials, and a searchable workcell index. Every card links to its standalone demonstration. The index hides and shows existing custom-element instances without replacing them: an interaction state survives a search. This presentation change preserves the existing 50 individual APIs, and expansion preserves the same isolation and private package status.

A UI switch, slider, picker or progress indicator can communicate state through a physical metaphor. Servo Foundry uses the visual language of a fictional robot service workshop: torque, joints, guide rails, inspection optics and service mechanisms. The moving physical object represents the value. A coupling opens or engages in response to a Boolean state. A carriage follows a numerical calibration. A tool latches into a socket only when it is selected. A working robot assembles only as the application-supplied progress changes.

This does not mean a normal form control is removed. Native semantic controls live within the mechanism so a person can use keyboard, touch or pointer. Real state is authoritative. The behavior survives without motion, sound or color, and the code does not pretend to control real equipment, store a credential, contact a service or complete a remote task.

## Current controls

| Control | Custom element | UI function | Physical feedback | Details |
| --- | --- | --- | --- | --- |
| [Iris Coupler](iris-coupler/index.html) | `rf-coupler` | Boolean switch | Opposing jaws move inward as the rotor engages; explicit contact state. | [Guide](iris-coupler/README.md) · [Script](iris-coupler/iris-coupler.js) |
| [Optic Gantry](optic-gantry/index.html) | `rf-optic` | 0–100 range | The illuminated optical carriage follows the actual position along an etched screw rail. | [Guide](optic-gantry/README.md) · [Script](optic-gantry/optic-gantry.js) |
| [Tool Dock](tool-dock/index.html) | `rf-dock` | Multiple selection | Four separate tool modules descend into physical sockets as selected, with count and names. | [Guide](tool-dock/README.md) · [Script](tool-dock/tool-dock.js) |
| [Bench Assembly](bench-assembly/index.html) | `rf-assembly` | Controlled progress | Distinct base, left arm, right arm and optic head attach at real progress thresholds. | [Guide](bench-assembly/README.md) · [Script](bench-assembly/bench-assembly.js) |
| [Gear Ratio](gear-ratio/index.html) | `rf-gear-ratio` | Single-choice radio | Three real selector choices move distinct meshing gear pairs. | [Guide](gear-ratio/README.md) · [Script](gear-ratio/gear-ratio.js) |
| [Servo Trim](servo-trim/index.html) | `rf-servo-trim` | XY vector input | Gimbal motion tracks two signed native axis inputs. | [Guide](servo-trim/README.md) · [Script](servo-trim/servo-trim.js) |
| [Pivot Encoder](pivot-encoder/index.html) | `rf-pivot-encoder` | Bounded integer stepper | Detented rotor, number field and increment buttons share one bounded value. | [Guide](pivot-encoder/README.md) · [Script](pivot-encoder/pivot-encoder.js) |
| [Service Guard](service-guard/index.html) | `rf-service-guard` | Two-stage local confirmation | Cover opens, recessed actuator holds or the explicit review confirms a fictional sample. | [Guide](service-guard/README.md) · [Script](service-guard/service-guard.js) |
| [Module Conveyor](module-conveyor/index.html) | `rf-module-conveyor` | Ordered array reorder | Modules travel across the rail in a reversible draft before placement commits the order. | [Guide](module-conveyor/README.md) · [Script](module-conveyor/module-conveyor.js) |
| [Core Relay](core-relay/index.html) | `rf-core-relay` | Application-controlled status | Service robot pose and indicator change with supplied idle, working, error or ready state. | [Guide](core-relay/README.md) · [Script](core-relay/core-relay.js) |
| [Battery Stack](battery-stack/index.html) | `rf-battery-stack` | Application capacity meter | Ten discrete physical cells fill fractionally according to actual capacity. | [Guide](battery-stack/README.md) · [Script](battery-stack/battery-stack.js) |
| [Twin Tolerances](twin-tolerances/index.html) | `rf-twin-tolerances` | Ordered dual interval | Two native ranges drive separate jaws and highlight the measured interval. | [Guide](twin-tolerances/README.md) · [Script](twin-tolerances/twin-tolerances.js) |
| [Diagnostic Rack](diagnostic-rack/index.html) | `rf-diagnostic-rack` | Searchable finite combobox | Search results are physical inspection plates; only explicit selection changes the committed slot. | [Guide](diagnostic-rack/README.md) · [Script](diagnostic-rack/diagnostic-rack.js) |
| [Fault Flag](fault-flag/index.html) | `rf-fault-flag` | Dismissible notice | Raised flag stows only when supplied notice closes or the user dismisses it. | [Guide](fault-flag/README.md) · [Script](fault-flag/fault-flag.js) |
| [Optical Tray](optical-tray/index.html) | `rf-optical-tray` | Local file selection | Carrier seats on actual file selection without reading or transmitting its bytes. | [Guide](optical-tray/README.md) · [Script](optical-tray/optical-tray.js) |
| [Precision Cradle](precision-cradle/index.html) | `rf-precision-cradle` | Matching drop-target transfer | A chosen fictional part seats only in its matching socket and can return. | [Guide](precision-cradle/README.md) · [Script](precision-cradle/precision-cradle.js) |
| [Service Folio](service-folio/index.html) | `rf-service-folio` | Slotted single-open accordion | Mechanical case lids disclose actual consumer panels and preserve supplied controls. | [Guide](service-folio/README.md) · [Script](service-folio/service-folio.js) |
| [Workcell Selector](workcell-selector/index.html) | `rf-workcell-selector` | Manual tabs | Indexed workbench rotates to selected station and exposes its actual matching panel. | [Guide](workcell-selector/README.md) · [Script](workcell-selector/workcell-selector.js) |
| [Torque Limit](torque-limit/index.html) | `rf-torque-limit` | Numeric comparator | Editable mechanical stop and independent application reading share a fictional scale. | [Guide](torque-limit/README.md) · [Script](torque-limit/torque-limit.js) |
| [Reset Coil](reset-coil/index.html) | `rf-reset-coil` | Momentary command | A real native command compresses and returns the spring; the application receives a reset request. | [Guide](reset-coil/README.md) · [Script](reset-coil/reset-coil.js) |
| [Repair History](repair-history/index.html) | `rf-repair-history` | Linear undo/redo | Rewind and advance wheels move through actual local snapshots, and a new record replaces an undone branch. | [Guide](repair-history/README.md) · [Script](repair-history/repair-history.js) |
| [Job Docket](job-docket/index.html) | `rf-job-docket` | Form-associated checklist | Native row checkboxes drive stamp state, progress and repeated canonical submitted IDs. | [Guide](job-docket/README.md) · [Script](job-docket/job-docket.js) |
| [Paint Cartridge](paint-cartridge/index.html) | `rf-paint-cartridge` | Native color input | The actual pigment value fills the mechanical drum and visible material swatch. | [Guide](paint-cartridge/README.md) · [Script](paint-cartridge/paint-cartridge.js) |
| [Serial Stamp](serial-stamp/index.html) | `rf-serial-stamp` | Bounded, validated text | The local engraving plate displays the exact text, native constraints and count. | [Guide](serial-stamp/README.md) · [Script](serial-stamp/serial-stamp.js) |
| [Tool Tagger](tool-tagger/index.html) | `rf-tool-tagger` | Unique tag input | Label tiles seat/remove with actual normalized selected values and repeated form entries. | [Guide](tool-tagger/README.md) · [Script](tool-tagger/tool-tagger.js) |

| [Shift Drum](shift-drum/index.html) | `rf-shift-drum` | Native calendar date | Three date drums mirror the actual selected Gregorian date. | [Guide](shift-drum/README.md) · [Script](shift-drum/shift-drum.js) |
| [Maintenance Clock](maintenance-clock/index.html) | `rf-maintenance-clock` | Native local wall-clock time | Hour and minute discs follow the chosen time, with constraint validity. | [Guide](maintenance-clock/README.md) · [Script](maintenance-clock/maintenance-clock.js) |
| [Inspection Timer](inspection-timer/index.html) | `rf-inspection-timer` | Monotonic countdown | Cam and marked ring track the local deadline; pause and resume preserve remaining time. | [Guide](inspection-timer/README.md) · [Script](inspection-timer/inspection-timer.js) |

| [Lens Calibration](lens-calibration/index.html) | `rf-lens-calibration` | Image comparison | Real clip width reveals one of two original registered samples. | [Guide](lens-calibration/README.md) · [Script](lens-calibration/lens-calibration.js) |
| [Joint Envelope](joint-envelope/index.html) | `rf-joint-envelope` | Ordered angular interval | Two radial endpoints and native ranges share one abstract ordered pair. | [Guide](joint-envelope/README.md) · [Script](joint-envelope/joint-envelope.js) |
| [Routing Matrix](routing-matrix/index.html) | `rf-routing-matrix` | Local graph editor | Actual logical edges connect named source and destination ports. | [Guide](routing-matrix/README.md) · [Script](routing-matrix/routing-matrix.js) |

| [Torque Trace](torque-trace/index.html) | `rf-torque-trace` | Data series cursor | The trace and probe derive from the actual supplied numeric series. | [Guide](torque-trace/README.md) · [Script](torque-trace/torque-trace.js) |
| [Control Tray](control-tray/index.html) | `rf-control-tray` | Local command menu | Mechanical cassette opens a real accessible command list and returns focus. | [Guide](control-tray/README.md) · [Script](control-tray/control-tray.js) |
| [Vent Hood](vent-hood/index.html) | `rf-vent-hood` | Slotted disclosure | Lift the cover to reveal the same actual caller nodes without replacing them. | [Guide](vent-hood/README.md) · [Script](vent-hood/vent-hood.js) |

| [Work Log](work-log/index.html) | `rf-work-log` | Multiline text input | Actual paper-roll textarea retains literal lines, native validity and form value. | [Guide](work-log/README.md) · [Script](work-log/work-log.js) |
| [Code Wheels](code-wheels/index.html) | `rf-code-wheels` | Fixed-length fictional digit sample | Independent physical wheels change actual fixed string with leading zeros. | [Guide](code-wheels/README.md) · [Script](code-wheels/code-wheels.js) |
| [Privacy Shield](privacy-shield/index.html) | `rf-privacy-shield` | Local sample mask/reveal | Native password/text display switches without claiming security or authentication. | [Guide](privacy-shield/README.md) · [Script](privacy-shield/privacy-shield.js) |

| [Tool Rack Gauge](tool-rack-gauge/index.html) | `rf-tool-rack-gauge` | Discrete rating | Native radio choices seat and illuminate the actual count of tool bays. | [Guide](tool-rack-gauge/README.md) · [Script](tool-rack-gauge/tool-rack-gauge.js) |
| [Inspection Queue](inspection-queue/index.html) | `rf-inspection-queue` | Bounded pagination | Mechanical carriage tracks the page index; local consumer displays actual records. | [Guide](inspection-queue/README.md) · [Script](inspection-queue/inspection-queue.js) |
| [Calibration Comparator](calibration-comparator/index.html) | `rf-calibration-comparator` | Independent sample comparison | Actual A/B native values control separate columns and exact signed difference. | [Guide](calibration-comparator/README.md) · [Script](calibration-comparator/calibration-comparator.js) |

| [Precision Split](precision-split/index.html) | `rf-precision-split` | Complementary allocation | Two linked native ranges and chamber widths always share the configured total. | [Guide](precision-split/README.md) · [Script](precision-split/precision-split.js) |
| [Axis Mode Selector](axis-mode-selector/index.html) | `rf-axis-mode-selector` | Finite native select | Actual available selected mode drives the physical rotary switch. | [Guide](axis-mode-selector/README.md) · [Script](axis-mode-selector/axis-mode-selector.js) |
| [Workbench Zoom](workbench-zoom/index.html) | `rf-workbench-zoom` | Actual magnification | The original vector sheet scales inside a fixed clipped viewport. | [Guide](workbench-zoom/README.md) · [Script](workbench-zoom/workbench-zoom.js) |

| [Sensor Wake](sensor-wake/index.html) | `rf-sensor-wake` | App-owned indeterminate status | Rotor and native progress follow explicit busy state; no fake progress. | [Guide](sensor-wake/README.md) · [Script](sensor-wake/sensor-wake.js) |
| [Tray Transfer](tray-transfer/index.html) | `rf-tray-transfer` | Dual-list selected set | Native candidate selection and explicit transfer commit actual complementary sets. | [Guide](tray-transfer/README.md) · [Script](tray-transfer/tray-transfer.js) |
| [Blueprint Navigator](blueprint-navigator/index.html) | `rf-blueprint-navigator` | Pan and zoom viewport | Original abstract sheet transforms with actual pan and zoom inside a fixed clip. | [Guide](blueprint-navigator/README.md) · [Script](blueprint-navigator/blueprint-navigator.js) |

| [Rack Position](rack-position/index.html) | `rf-rack-position` | Grid selection | Native directional focus and actual row/column selection follow the physical socket plate. | [Guide](rack-position/README.md) · [Script](rack-position/rack-position.js) |
| [Mode Memory](mode-memory/index.html) | `rf-mode-memory` | Local preset memory | Active and remembered IDs are separate, with actual explicit remember and recall. | [Guide](mode-memory/README.md) · [Script](mode-memory/mode-memory.js) |
| [Workcell Banner](workcell-banner/index.html) | `rf-workcell-banner` | Nonmodal app notice | The mechanical flag follows literal application state and explicit dismissal. | [Guide](workcell-banner/README.md) · [Script](workcell-banner/workcell-banner.js) |
| [Sample Purge](sample-purge/index.html) | `rf-sample-purge` | Reversible local clear | An explicit local confirmation clears fictional items; Undo restores their exact prior list. | [Guide](sample-purge/README.md) · [Script](sample-purge/sample-purge.js) |
| [Punch Tape](punch-tape/index.html) | `rf-punch-tape` | Ordered sequence editor | Punch an actual sequence token at the current transport position and remove previous entries. | [Guide](punch-tape/README.md) · [Script](punch-tape/punch-tape.js) |
| [Stencil Aperture](stencil-aperture/index.html) | `rf-stencil-aperture` | Four-edge crop editor | Move four actual blades over a real clipped local image region. | [Guide](stencil-aperture/README.md) · [Script](stencil-aperture/stencil-aperture.js) |
| [Balance Rail](balance-rail/index.html) | `rf-balance-rail` | Weighted virtual moment comparator | Move the actual weights and compare the actual products, which drive the beam tilt. | [Guide](balance-rail/README.md) · [Script](balance-rail/balance-rail.js) |
| [Logic Bridge](logic-bridge/index.html) | `rf-logic-bridge` | Two-input Boolean expression | Independent switches and logic rule determine the actual output trace and lamp. | [Guide](logic-bridge/README.md) · [Script](logic-bridge/logic-bridge.js) |

### Interaction examples

- **Iris Coupler**: press or keyboard-activate the exposed rotor. Watch the actual state become engaged. Press again to reverse. The switch's accessible checked state and `value` agree with the label and artwork.
- **Optic Gantry**: drag within the rail control or use ArrowLeft/ArrowRight, Home and End. The visible head follows the integer calibration; no fake kinetic effect changes the underlying value after release.
- **Tool Dock**: select Sensor and Clamp to seat two independent modules. Uncheck just Sensor using Space; Clamp stays selected. The returned value is a fresh ordered array of selected IDs.
- **Bench Assembly**: the gallery's local sample build exposes Run/Pause, Advance stage and Reset. The indicator itself follows externally set progress, revealing mechanically separate robot parts at 25/50/75/100. It is not a clickable progressbar or remote job simulator disguised as a backend.

- **Gear Ratio**: select reduction, direct or overdrive; the selected gear pair rotates in the appropriate directions and the radio selection stays authoritative.
- **Servo Trim**: move the gimbal with a pointer or its two native axis sliders; reset to the actual center.
- **Pivot Encoder**: turn the detent control or enter an integer; previous/next buttons reach the same bounded state.
- **Service Guard**: open the cover, hold the actuator or use the explicit review path. Releasing early, closing, disabling or losing focus cancels the incomplete hold. This is only a fictional digital sample.
- **Module Conveyor**: pick up the optics module, move to the next position with arrows or drag, and place it to commit. Escape abandons the draft.
- **Core Relay**: choose an application-supplied status in the sample consumer. The relay accurately displays error or ready rather than claiming any external work.
- **Battery Stack**: update a local application reading to 0, 65 or 100; the actual meter value and individual cell geometry agree. It is not a charger or input.
- **Twin Tolerances**: use either native slider to move its jaw, with shared bounds, step and non-crossing endpoints. The interval is a real named form value.
- **Diagnostic Rack**: type a plate ID, label or detail, then choose the result with Enter or a pointer. Escape dismisses the query without changing the committed ID.
- **Fault Flag**: choose a local sample notice severity and dismiss the visible flag. This does not claim an underlying problem has been repaired.
- **Optical Tray**: choose or drop one harmless local file, observing the actual metadata and removing the File reference. No content is read or uploaded.
- **Precision Cradle**: activate a fictional sample part and its matching socket; mismatch or cancellation never commits a transfer.
- **Service Folio**: toggle actual slotted regions with header buttons; hidden input state stays intact and focus is restored if the host closes an active panel.
- **Workcell Selector**: use arrow keys to move between tabs, then activate a station. The selected carousel index and its only visible tabpanel follow the actual committed ID.
- **Torque Limit**: adjust the native threshold while a separately supplied fictional reading is shown unmodified. Equality is within the sample limit; strictly above is shown as above.
- **Reset Coil**: move the independent local sample slider, then request reset. The consuming example restores 25; the command itself does not claim success.
- **Repair History**: move backwards and forwards through exact fictional notes. Record a new note after undo and verify the discarded future branch is no longer reachable.
- **Job Docket**: toggle native task checkboxes or mark/clear all. Selected IDs, progress and native repeated local FormData remain synchronized.
- **Paint Cartridge**: activate the physical pigment drum to open the actual browser-native color picker. Both the material sample and readable hex value follow the chosen color.
- **Serial Stamp**: write a bounded fictional serial string. The engraving shows literal value and actual length/validity; no arbitrary markup or hardware stamp is generated.
- **Tool Tagger**: enter unique local label text, seat it with Enter or Add, and remove by its native button or Backspace on an empty draft. FormData captures repeated real selected labels.
- **Shift Drum**: choose a real local calendar date; the three linked drums reflect year, month and day without an invented timezone. Native date constraints remain authoritative.
- **Maintenance Clock**: choose local time through native input; the hour and minute discs and seconds readout reflect the valid value, not a simulated running clock.
- **Inspection Timer**: set a local duration, start and pause the actual monotonic countdown, resume without adding paused time, or reset explicitly.
- **Lens Calibration**: move the native range, revealing precisely the selected percentage of the aligned specimen while the complementary region remains unaligned.
- **Joint Envelope**: rotate either radial handle or edit its native range. Ordered endpoints, actual arc and form JSON change together; fictional local values are not equipment settings.
- **Routing Matrix**: arm a source without modifying data, then toggle actual named connections. The SVG cable and removable committed list mirror the same graph.
- **Torque Trace**: supply numeric data and move the native cursor between actual samples. The chart scales against the real bounded range and never claims live telemetry.
- **Control Tray**: open by keyboard or pointer, navigate enabled commands, choose a real app-owned ID and restore focus. The element emits intent without executing a remote action.
- **Vent Hood**: open the true slotted panel, edit an actual local field, close and reopen. The same node and value remain; programmatic closing restores focus when appropriate.
- **Work Log**: enter multiple lines into the actual paper textarea. The form carries literal text and native validity; programmatic assignment preserves newline semantics.
- **Code Wheels**: each native digit selector and its two mechanical buttons changes the actual fictional fixed-length label independently. Leading zeros remain; this is not authentication.
- **Privacy Shield**: use invented sample text only. The shutter changes native masked/revealed input type, event and visual state, not security or encryption.
- **Tool Rack Gauge**: choose a real radio value, including explicit zero. The cumulative physical tool bays reflect the selected count and native form value.
- **Inspection Queue**: choose a bounded page by native control or keyboard; the sample list shows actual matching local records, including the shorter final page.
- **Calibration Comparator**: adjust two independent fictional samples, including crossings and equality. Actual columns, signed difference and named form JSON agree.
- **Precision Split**: increase either native allocation and the complementary value decreases by the same amount. Physical chamber fills and divider track the exact pair and named form JSON.
- **Axis Mode Selector**: use the actual native finite select; disabled choices remain visible yet unavailable. The rotary knob follows the valid selected option, not a separate animation.
- **Workbench Zoom**: change native magnification and inspect the real scaled artwork inside the stationary housing. This is a fictional original print, not a camera or equipment operation.
- **Sensor Wake**: the app explicitly sets busy or idle; its rotor and genuine indeterminate native progress follow that Boolean. It cannot invent a finish time or detection.
- **Tray Transfer**: select real candidate items in a native multiple list, then transfer/return explicitly. The committed set and available complement remain coherent.
- **Blueprint Navigator**: use native ranges, keyboard or pointer to pan and magnify an original decorative abstract print. Cancel a pointer gesture to restore its original view without a false commit.

- **Rack Position**: choose a native row/column socket by pointer or directional keyboard focus; changing the grid shape clamps the actual selected coordinate.
- **Mode Memory**: assign active mode, remember explicitly, change mode and recall actual in-instance memory. Nothing is persisted remotely.
- **Workcell Banner**: show an app-owned literal message, then dismiss it if allowed; persistent notices do not expose a dismissal control.
- **Sample Purge**: request and cancel before commitment, or confirm to clear an invented local list; Undo restores its exact prior contents.
- **Punch Tape**: each punch records a canonical hole pattern and advances the actual sequence cursor. Transport repositions insertion, and removal deletes the previous token.
- **Stencil Aperture**: four independent blades clip the actual specimen field; moving an edge preserves the minimum opening and the committed normalized crop rectangle.
- **Balance Rail**: changing either virtual weight position or mass updates the actual moments, beam angle and exact balanced status.
- **Logic Bridge**: independent input levers and the selected AND/OR/XOR rule compute the actual output, with corresponding trace and lamp states.

The [167-control expansion roadmap](docs/ROADMAP.md) records all implemented and historically verified functional mechanisms. Developer contracts and distribution verification are tracked separately.

## Design and motion language

See the [design system](DESIGN.md) and [original making-of](making-of/README.md). The palette combines powder-coated sage enamel, etched ink, restrained amber contact parts and jade state feedback. Controls use visible rails, durable metal chassis, deliberately exposed moving components, mechanical stops, and coordinate-aligned original vector artwork. Shadows and texture are subordinate to a readable action.

A transition should have clearly distinguishable rest, gesture, commitment and settle states when meaningful. It must be reversible or cancellable where the underlying operation is reversible. If animation preferences remove interpolation, the component still reaches the exact value. The current preview deliberately uses silent, original code-rendered visual mechanisms rather than copied characters, official media or unrelated music. Selected future controls may deserve original rendered layered art, but only when aligned with the actual hit target and verified behavior.

## Quick start

Use a local static server or the current live Pages preview. Individual scripts are self-contained classic browser files; they can be loaded only where the relevant tag is needed.

```sh
git clone https://github.com/brajesh31-dev/servo-foundry-ui.git
cd servo-foundry-ui
python3 -m http.server 8000 --bind 127.0.0.1
```

Open the gallery at `http://127.0.0.1:8000/`. A standalone demo is available at its component path, for example `http://127.0.0.1:8000/iris-coupler/`. Keep the script, demo files and original source together. The application is static and browser-local, requires no sign-in, backend, production npm dependencies, external assets, recorded sound or analytics. Serve only the intended checkout and never place private data within the served directory.

For a standalone integration:

```html
<script src="iris-coupler/iris-coupler.js" defer></script>
<rf-coupler name="connected"></rf-coupler>
```

Use a responsive host and keep the control out of a clipping parent that would conceal its keyboard focus indicator.

## Package and distribution status

Each current component has an actual local npm package manifest. The manifests are development-private to avoid making unverified registry claims. These names are real local manifest names, not a promise that public registry versions exist:

| Component | Local manifest name | Create a local archive |
| --- | --- | --- |
| Iris Coupler | `@brajesh31-dev/servo-foundry-iris-coupler` | `npm pack ./iris-coupler --offline --ignore-scripts` |
| Optic Gantry | `@brajesh31-dev/servo-foundry-optic-gantry` | `npm pack ./optic-gantry --offline --ignore-scripts` |
| Tool Dock | `@brajesh31-dev/servo-foundry-tool-dock` | `npm pack ./tool-dock --offline --ignore-scripts` |
| Bench Assembly | `@brajesh31-dev/servo-foundry-bench-assembly` | `npm pack ./bench-assembly --offline --ignore-scripts` |
| Gear Ratio | `@brajesh31-dev/servo-foundry-gear-ratio` | `npm pack ./gear-ratio --offline --ignore-scripts` |
| Servo Trim | `@brajesh31-dev/servo-foundry-servo-trim` | `npm pack ./servo-trim --offline --ignore-scripts` |
| Pivot Encoder | `@brajesh31-dev/servo-foundry-pivot-encoder` | `npm pack ./pivot-encoder --offline --ignore-scripts` |
| Service Guard | `@brajesh31-dev/servo-foundry-service-guard` | `npm pack ./service-guard --offline --ignore-scripts` |
| Module Conveyor | `@brajesh31-dev/servo-foundry-module-conveyor` | `npm pack ./module-conveyor --offline --ignore-scripts` |
| Core Relay | `@brajesh31-dev/servo-foundry-core-relay` | `npm pack ./core-relay --offline --ignore-scripts` |
| Battery Stack | `@brajesh31-dev/servo-foundry-battery-stack` | `npm pack ./battery-stack --offline --ignore-scripts` |
| Twin Tolerances | `@brajesh31-dev/servo-foundry-twin-tolerances` | `npm pack ./twin-tolerances --offline --ignore-scripts` |
| Diagnostic Rack | `@brajesh31-dev/servo-foundry-diagnostic-rack` | `npm pack ./diagnostic-rack --offline --ignore-scripts` |
| Fault Flag | `@brajesh31-dev/servo-foundry-fault-flag` | `npm pack ./fault-flag --offline --ignore-scripts` |
| Optical Tray | `@brajesh31-dev/servo-foundry-optical-tray` | `npm pack ./optical-tray --offline --ignore-scripts` |
| Precision Cradle | `@brajesh31-dev/servo-foundry-precision-cradle` | `npm pack ./precision-cradle --offline --ignore-scripts` |
| Service Folio | `@brajesh31-dev/servo-foundry-service-folio` | `npm pack ./service-folio --offline --ignore-scripts` |
| Workcell Selector | `@brajesh31-dev/servo-foundry-workcell-selector` | `npm pack ./workcell-selector --offline --ignore-scripts` |
| Torque Limit | `@brajesh31-dev/servo-foundry-torque-limit` | `npm pack ./torque-limit --offline --ignore-scripts` |
| Reset Coil | `@brajesh31-dev/servo-foundry-reset-coil` | `npm pack ./reset-coil --offline --ignore-scripts` |
| Repair History | `@brajesh31-dev/servo-foundry-repair-history` | `npm pack ./repair-history --offline --ignore-scripts` |
| Job Docket | `@brajesh31-dev/servo-foundry-job-docket` | `npm pack ./job-docket --offline --ignore-scripts` |
| Paint Cartridge | `@brajesh31-dev/servo-foundry-paint-cartridge` | `npm pack ./paint-cartridge --offline --ignore-scripts` |
| Serial Stamp | `@brajesh31-dev/servo-foundry-serial-stamp` | `npm pack ./serial-stamp --offline --ignore-scripts` |
| Tool Tagger | `@brajesh31-dev/servo-foundry-tool-tagger` | `npm pack ./tool-tagger --offline --ignore-scripts` |
| Shift Drum | `@brajesh31-dev/servo-foundry-shift-drum` | `npm pack ./shift-drum --offline --ignore-scripts` |
| Maintenance Clock | `@brajesh31-dev/servo-foundry-maintenance-clock` | `npm pack ./maintenance-clock --offline --ignore-scripts` |
| Inspection Timer | `@brajesh31-dev/servo-foundry-inspection-timer` | `npm pack ./inspection-timer --offline --ignore-scripts` |
| Lens Calibration | `@brajesh31-dev/servo-foundry-lens-calibration` | `npm pack ./lens-calibration --offline --ignore-scripts` |
| Joint Envelope | `@brajesh31-dev/servo-foundry-joint-envelope` | `npm pack ./joint-envelope --offline --ignore-scripts` |
| Routing Matrix | `@brajesh31-dev/servo-foundry-routing-matrix` | `npm pack ./routing-matrix --offline --ignore-scripts` |
| Torque Trace | `@brajesh31-dev/servo-foundry-torque-trace` | `npm pack ./torque-trace --offline --ignore-scripts` |
| Control Tray | `@brajesh31-dev/servo-foundry-control-tray` | `npm pack ./control-tray --offline --ignore-scripts` |
| Vent Hood | `@brajesh31-dev/servo-foundry-vent-hood` | `npm pack ./vent-hood --offline --ignore-scripts` |
| Work Log | `@brajesh31-dev/servo-foundry-work-log` | `npm pack ./work-log --offline --ignore-scripts` |
| Code Wheels | `@brajesh31-dev/servo-foundry-code-wheels` | `npm pack ./code-wheels --offline --ignore-scripts` |
| Privacy Shield | `@brajesh31-dev/servo-foundry-privacy-shield` | `npm pack ./privacy-shield --offline --ignore-scripts` |
| Tool Rack Gauge | `@brajesh31-dev/servo-foundry-tool-rack-gauge` | `npm pack ./tool-rack-gauge --offline --ignore-scripts` |
| Inspection Queue | `@brajesh31-dev/servo-foundry-inspection-queue` | `npm pack ./inspection-queue --offline --ignore-scripts` |
| Calibration Comparator | `@brajesh31-dev/servo-foundry-calibration-comparator` | `npm pack ./calibration-comparator --offline --ignore-scripts` |
| Precision Split | `@brajesh31-dev/servo-foundry-precision-split` | `npm pack ./precision-split --offline --ignore-scripts` |
| Axis Mode Selector | `@brajesh31-dev/servo-foundry-axis-mode-selector` | `npm pack ./axis-mode-selector --offline --ignore-scripts` |
| Workbench Zoom | `@brajesh31-dev/servo-foundry-workbench-zoom` | `npm pack ./workbench-zoom --offline --ignore-scripts` |
| Sensor Wake | `@brajesh31-dev/servo-foundry-sensor-wake` | `npm pack ./sensor-wake --offline --ignore-scripts` |
| Tray Transfer | `@brajesh31-dev/servo-foundry-tray-transfer` | `npm pack ./tray-transfer --offline --ignore-scripts` |
| Blueprint Navigator | `@brajesh31-dev/servo-foundry-blueprint-navigator` | `npm pack ./blueprint-navigator --offline --ignore-scripts` |
| Rack Position | `@brajesh31-dev/servo-foundry-rack-position` | `npm pack ./rack-position --offline --ignore-scripts` |
| Mode Memory | `@brajesh31-dev/servo-foundry-mode-memory` | `npm pack ./mode-memory --offline --ignore-scripts` |
| Workcell Banner | `@brajesh31-dev/servo-foundry-workcell-banner` | `npm pack ./workcell-banner --offline --ignore-scripts` |
| Sample Purge | `@brajesh31-dev/servo-foundry-sample-purge` | `npm pack ./sample-purge --offline --ignore-scripts` |
| Punch Tape | `@brajesh31-dev/servo-foundry-punch-tape` | `npm pack ./punch-tape --offline --ignore-scripts` |
| Stencil Aperture | `@brajesh31-dev/servo-foundry-stencil-aperture` | `npm pack ./stencil-aperture --offline --ignore-scripts` |
| Balance Rail | `@brajesh31-dev/servo-foundry-balance-rail` | `npm pack ./balance-rail --offline --ignore-scripts` |
| Logic Bridge | `@brajesh31-dev/servo-foundry-logic-bridge` | `npm pack ./logic-bridge --offline --ignore-scripts` |
| Umbrella | `@brajesh31-dev/servo-foundry-ui` | `npm pack . --offline --ignore-scripts` |

A packed tarball can be installed into a disposable offline consumer project with `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz`. Check the actual archived paths and the browser entry point for the exact revision. The future publication target is code-only GitHub Packages and a GitHub release with checksums after quality gates. Public npm is not in scope; no `npm install` from an unverified registry URL is advertised. Code packages exclude the standalone hero illustration. Art and other media require separate provenance and license review even when original.

## Verified v0.0.1 preview delivery

All 54 existing native controls and the umbrella package have independent original-code preview archives. The verified source revision is [4f2135b1](https://github.com/brajesh31-dev/servo-foundry-ui/commit/4f2135b1c64e9df8488af64d581f0e4f6210cead); the exact [preview release workflow](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51902154134) completed all 55 publications and their evidence files.

| Route | Verified result |
| --- | --- |
| GitHub Pages | 54 original controls; browser, type, fixture and package-install checks passed |
| GitHub Packages | 55 public preview packages, including umbrella and 54 single controls |
| GitHub Releases | 55 named prereleases, each with matching archive, evidence and checksum |
| npm personal and organization | 110 exact hash-verified npm stage submissions (55 per scope); registry validation and separate owner approval are required before public npm availability |
| GitHub-backed jsDelivr | 54 exact standalone JavaScript byte comparisons passed |
| npm-backed jsDelivr | Requires independently approved public npm versions; verify actual versions and CDN bytes before relying on them |

[Public packages](https://github.com/brajesh31-dev?tab=packages&repo_name=servo-foundry-ui) · [GitHub releases](https://github.com/brajesh31-dev/servo-foundry-ui/releases) · [Full package directory](docs/DELIVERY-MATRIX.md).

Only verified public GitHub Packages are installable from the GitHub registry subject to its normal access requirements. A single package example:

~~~sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/servo-foundry-logic-bridge@0.0.1
~~~

Use a browser application or bundler to load the control's one-file runtime with the named package. For the umbrella use the individual subpath such as @brajesh31-dev/servo-foundry-ui/logic-bridge. The [immutable Logic Bridge CDN runtime](https://cdn.jsdelivr.net/gh/brajesh31-dev/servo-foundry-ui@4f2135b1c64e9df8488af64d581f0e4f6210cead/logic-bridge/logic-bridge.js) is a direct GitHub-backed module, distinct from npm-backed delivery.

Original software is MIT licensed. The separate gallery illustration does not ship in the registry or release archives. Each preview includes one-file registered component source, matching declarations, independently authored examples and documentation, and actual test fixture evidence. The full roadmap is not a production completeness claim. npm staging does not bypass the owner's separate approval process.

## Native component integration

![Original Servo Foundry state flow diagram](art/servo-state-flow.svg)

Read the [local application integration guide](docs/CONTROL-INTEGRATION.md) for native state, events, form use and application-owned side effects.

Use element properties for authoritative programmatic value updates. The current controls emit composed bubbling custom `input`/`change` events when real user actions update a value. An application owns its business operations; do not infer successful storage or authorization from an animation.

```html
<script src="optic-gantry/optic-gantry.js" defer></script>
<rf-optic name="calibration" value="32"></rf-optic>
<script>
  document.addEventListener('DOMContentLoaded', () => {
    const optic = document.querySelector('rf-optic');
    optic.addEventListener('change', event => {
      console.log('New calibration', event.detail.value);
    });
    optic.value = 50; // actual programmatic value update, not a synthetic user event
  });
</script>
```

`rf-coupler` exposes a Boolean checked state, the optic a bounded numeric scale, the dock a canonical array of selected module IDs, and assembly a controlled progress number. Each element has an independent open shadow root and locally scoped original vector rendering. Native semantic input, visual feedback and app integration are separate responsibilities. Form-associated controls submit their intended value where browser support permits; the progress display does not represent a form submission. See the component guide for exact property/reset behavior and current limits.

Do not embed a module twice by duplicating raw scene markup with document-global IDs. Register one script and instantiate the custom element as many times as the consumer needs. Verify multi-instance behavior and scoped form integration in the consumer environment; no sweeping framework or cross-browser claim is made for a development preview.

## Accessibility and interaction boundaries

![Original diagram of the four control verification surfaces](art/servo-control-contract.svg)

See the [accessibility verification guide](docs/ACCESSIBILITY-VERIFICATION.md) for keyboard, focus, reduced motion, semantic and form review.

- Iris Coupler is a native button with switch semantics and keyboard state. Optic Gantry keeps a native range input and physical carriage visible. Tool Dock uses explicitly named native checkboxes. Bench Assembly reports a progressbar and visible numeric/status output.
- Important state has text and semantic output, not color alone. Focus has a high contrast outline; disabled controls are genuinely disabled, not merely dimmed. Programmatic value changes do not pretend to be user actions.
- System reduced motion suppresses decorative transitions; functional state still changes. Test keyboard, touch, pointer interruption, modal focus restoration for future relevant controls, and semantic/form-value boundaries. Use a responsive wrapper rather than crop the stage.
- A progress animation never represents a remote success unless an integrating application supplies the actual completion state. Browser-local demo input is sample data, never actual machine control, authentication, financial approval or safety-critical operations.

## Verification

See [the detailed test record](docs/TESTING.md). The [data-driven contract fixture guide](docs/CONTRACT-FIXTURES.md) describes actual component-specific state checks and provides the initial fixture inventory. The [initial hosted workflow](.github/workflows/pages.yml) checks registry and standalone paths, installs a pinned development-only Playwright browser runtime, executes the real gallery at 1280/390/320px, and validates the Pages artifact. The first [successful run](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51817183917) exercised real click and keyboard states, native range limits, multi-selection, progress thresholds, disabled/reset behaviors, page exceptions and horizontal overflow at all three widths, before deploying. Direct spot checks of the deployed gallery confirmed the four controls respond.

To evaluate a new revision locally where the test browser is already available:

```sh
node tools/verify-site.cjs
node tools/verify-doc-links.cjs
node tools/test-controls.cjs
node tools/test-next-controls.cjs
node tools/test-third-controls.cjs
node tools/test-fourth-controls.cjs
node tools/test-fourth-consumers.cjs
node tools/test-fifth-controls.cjs
node tools/test-sixth-controls.cjs
node tools/test-seventh-controls.cjs
node tools/test-eighth-controls.cjs
node tools/test-ninth-controls.cjs
node tools/test-tenth-controls.cjs
node tools/test-eleventh-controls.cjs
node tools/test-twelfth-controls.cjs
node tools/test-thirteenth-controls.cjs
node tools/test-fourteenth-controls.cjs
node tools/test-fifteenth-controls.cjs
node tools/test-sixteenth-controls.cjs
node tools/test-fifth-consumers.cjs
node tools/test-sixth-consumers.cjs
node tools/test-seventh-consumers.cjs
node tools/test-eighth-consumers.cjs
node tools/test-ninth-consumers.cjs
node tools/test-early-consumers.cjs
node tools/test-tenth-consumers.cjs
node tools/test-eleventh-consumers.cjs
node tools/test-twelfth-consumers.cjs
node tools/test-late-consumers.cjs
node tools/test-final-consumers.cjs
node tools/test-contract-fixtures.cjs
node tools/verify-pack.cjs
node tools/assemble-pages.cjs
node tools/verify-site.cjs _site
```

The declaration-contract compiler check is run separately with the pinned TypeScript test runtime, using `tsconfig.types.json` and `tools/types-consumer.ts`. It checks actual tag property types, event details and invalid assignments without emitting JS. A declaration file itself is not proof of type compatibility.

The CI workflow supplies `PLAYWRIGHT_MODULE` for its pinned installation. No local browser pass was claimed before the initial hosted run. Repeat meaningful tests when behavior changes; do not remove a failed assertion merely to make a workflow pass. This is a functional regression gate, not a comprehensive cross-browser, full assistive technology or security audit. Confirm the exact head and deployed page before announcing each batch.

## Repository organization

- Root `index.html`, `gallery.css`, and `gallery.js`: the live gallery and its demonstration consumer.
- `registry.json`: actual current source-preview inventory, target and individual entry points.
- Each component folder: independently loadable script, standalone demo and CSS, README, package manifest and license.
- `art/`: original reference/provenance artwork for the repository, excluded from code-only registry assets.
- `DESIGN.md`, `making-of/README.md`, `docs/ROADMAP.md`, `docs/TESTING.md`: actual design, build and testing notes; planned work distinguished from verified behavior.
- `tools/` and `.github/workflows/`: actual checks and deployment. Governance documents and issue/PR templates sit at root and under `.github/`.

Additional per-component API guides, examples, typed declarations, fixtures and regressions are to be created as real component-specific work, not as boilerplate for a file count. A single genuine path per upstream commit and independently verified builds support understandable history.

## Reference benchmarks

The four original Brajesh Kumar repositories are creative and engineering references, not templates to copy:

| Library | What to learn |
| --- | --- |
| [CelRift UI](https://github.com/brajesh31-dev/CelRift-UI) · [demo](https://brajesh31-dev.github.io/CelRift-UI/) | Expressive motion, independent custom elements, typed events and a shared animation system. |
| [StencilKit UI](https://github.com/brajesh31-dev/stencilkit-ui) · [demo](https://brajesh31-dev.github.io/stencilkit-ui/) | Physical paper/prop interactions, clear state changes, and visible reversible actions. |
| [RelicKit UI](https://github.com/brajesh31-dev/relickit-ui) · [demo](https://brajesh31-dev.github.io/relickit-ui/) | Registered art layers, physical linkage, meaningful contact and cancellation. |
| [ColossusKit UI](https://github.com/brajesh31-dev/colossuskit-ui) · [demo](https://brajesh31-dev.github.io/colossuskit-ui/) | Interactive miniature scene composition, functional progress, and visible state. |

The source, selected authoring/making-of documents and representative live interactions were reviewed. Servo Foundry uses original artwork, original mechanisms, new component names, and a distinct robot workshop identity. No existing media, exact component scene, characters or code are duplicated. Do not copy or redistribute protected embedded audio.

## Rights, privacy and security

Original software is [MIT licensed](LICENSE); see [NOTICE](NOTICE.md) for provenance and media boundaries. The gallery uses original authored SVG rendering and system fonts, no fan art, remote assets, telemetry or soundtrack. Public code-only package delivery is conditional on a reviewed contents inventory. No user data is sent to a service by these examples. Treat every demo as fictional; do not type credentials, control real machinery, use test values for actual safety decisions, or provide other people's data.

Read [SECURITY.md](SECURITY.md) for suspected vulnerability reporting. Verification of a workflow or lack of production dependencies never proves absence of defects. Report meaningful problems rather than suppressing or silently dismissing them.

## Contributing and support

Start with [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) and [SUPPORT.md](SUPPORT.md). Provide exact revision, actual interaction, expected result and reproducible fictional example. Use the component's source and meaningful test context. Never submit a cosmetic duplicate as a new control. Keep the mechanical metaphor, value and real app semantics coupled. Document actual verification and limitations.
