# Data-driven component contract fixtures

A fixture is a small, component-specific set of real values and expectations stored separately from the browser test. It does not assert that artwork matches a screenshot. The [fixture runner](../tools/test-contract-fixtures.cjs) mounts a new actual registered native element, sets its documented attributes and properties, reads the normalized state, calls reset when specified, and verifies named FormData and programmatic event boundaries in Chromium at desktop and narrow widths.

## Initial fixture inventory

- [Gear Ratio](../gear-ratio/fixtures/contract.json): literal radio state, invalid choice normalization, disabled form omission and reset.
- [Servo Trim](../servo-trim/fixtures/contract.json): partial vector update, actual step rounding, bounded signed axes and reset.
- [Pivot Encoder](../pivot-encoder/fixtures/contract.json): minimum-anchored lattice, effective maximum and actual bounded integer value.
- [Service Guard](../service-guard/fixtures/contract.json): local fictional hold duration configuration, disabled state and explicit reset without claiming confirmation.
- [Module Conveyor](../module-conveyor/fixtures/contract.json): unique valid ordered set, preservation of the complete fixed catalog, named array serialization and reset.
- [Core Relay](../core-relay/fixtures/contract.json): explicit caller-owned status and literal message, invalid status fallback and restoration.

## Capacity, interval, selection and local sample fixtures

- [Battery Stack](../battery-stack/fixtures/contract.json): caller-owned capacity, max clamping and fractional low threshold.
- [Twin Tolerances](../twin-tolerances/fixtures/contract.json): ordered pair, no crossing, explicit pair sort and named interval reset.
- [Diagnostic Rack](../diagnostic-rack/fixtures/contract.json): actual finite option ID, unknown choice omission and reset.
- [Fault Flag](../fault-flag/fixtures/contract.json): caller-owned notice severity, literal text and visibility restoration.
- [Optical Tray](../optical-tray/fixtures/contract.json): empty attachment and normalized byte/accept constraints without reading bytes.
- [Precision Cradle](../precision-cradle/fixtures/contract.json): canonical set of fictional matched parts and reset.

## Disclosure, local commands and checklist fixtures

- [Service Folio](../service-folio/fixtures/contract.json): actual finite open panel, invalid close and reset.
- [Workcell Selector](../workcell-selector/fixtures/contract.json): manual tab value and station fallback.
- [Torque Limit](../torque-limit/fixtures/contract.json): bounded local target and independent caller sample; no equipment setting.
- [Reset Coil](../reset-coil/fixtures/contract.json): programmatic reset and label updates never fabricate a user command.
- [Repair History](../repair-history/fixtures/contract.json): actual snapshot/index replacement and initial restoration.
- [Job Docket](../job-docket/fixtures/contract.json): canonical repeated FormData entries and empty/reset behavior.

## Native local value and time fixtures

- [Paint Cartridge](../paint-cartridge/fixtures/contract.json): bounded sample hex value, invalid fallback, disabled omission.
- [Serial Stamp](../serial-stamp/fixtures/contract.json): literal sample text and Unicode-safe truncation.
- [Tool Tagger](../tool-tagger/fixtures/contract.json): normalized unique labels and repeated form values.
- [Shift Drum](../shift-drum/fixtures/contract.json): actual Gregorian literal date, invalid clear and reset.
- [Maintenance Clock](../maintenance-clock/fixtures/contract.json): local literal time normalization, invalid clear and step.
- [Inspection Timer](../inspection-timer/fixtures/contract.json): actual idle duration clamping without fabricated start or completion.

## Graph, chart, disclosure and selection fixtures

- [Lens Calibration](../lens-calibration/fixtures/contract.json): actual percentage, step normalization and named reset.
- [Joint Envelope](../joint-envelope/fixtures/contract.json): abstract ordered endpoint rules and exact local form.
- [Routing Matrix](../routing-matrix/fixtures/contract.json): unique logical graph and invalid endpoint filter.
- [Torque Trace](../torque-trace/fixtures/contract.json): finite array, index bounds and reset.
- [Control Tray](../control-tray/fixtures/contract.json): true availability and silence of programmatic drawer commands.
- [Vent Hood](../vent-hood/fixtures/contract.json): actual disclosure, disabled preservation and silent reset.
- [Work Log](../work-log/fixtures/contract.json): multiline literal text and clipping.
- [Code Wheels](../code-wheels/fixtures/contract.json): leading-zero local digit label and current length.
- [Privacy Shield](../privacy-shield/fixtures/contract.json): invented sample literal form value and programmatic display mask without fake events.
- [Tool Rack Gauge](../tool-rack-gauge/fixtures/contract.json): explicit native zero rating and bounded form state.
- [Inspection Queue](../inspection-queue/fixtures/contract.json): one-based bounded local page and alias.
- [Calibration Comparator](../calibration-comparator/fixtures/contract.json): independent abstract samples, signed difference and named form.

## Final source-specific fixtures

- [Precision Split](../precision-split/fixtures/contract.json): complementary allocation and total normalization.
- [Axis Mode Selector](../axis-mode-selector/fixtures/contract.json): actual available local option and named omission.
- [Workbench Zoom](../workbench-zoom/fixtures/contract.json): actual magnification lattice and bounded reset.
- [Sensor Wake](../sensor-wake/fixtures/contract.json): caller-owned indeterminate busy Boolean without invented completion.
- [Tray Transfer](../tray-transfer/fixtures/contract.json): unique retained local set, capacity and actual complement.
- [Blueprint Navigator](../blueprint-navigator/fixtures/contract.json): actual bounded abstract pan/zoom partial state.
- [Rack Position](../rack-position/fixtures/contract.json): one-based positions normalized under dimensions.
- [Mode Memory](../mode-memory/fixtures/contract.json): independent selected/remembered local preset IDs.
- [Workcell Banner](../workcell-banner/fixtures/contract.json): app-owned literal nonmodal notice and programmatic dismissal silence.
- [Sample Purge](../sample-purge/fixtures/contract.json): local list replacement and reset never creates stale undo.

## Fixture schema

A fixture's tag must match its registry entry. The purpose explains the actual source-specific behavior rather than describing a generic test. Attributes initialize a fresh element. The initial object specifies properties read from that instance. Each step may assign documented properties, optionally call reset, and assert actual normalized properties. Form expectations are exact values from FormData; null means omitted. The formAll key checks actual ordered repeated values.

The optional eventTypes field selects a specific event contract such as command, toggle or reveal-change; otherwise input/change are observed. The programmaticEvents field is the expected number of observed events for this particular state-only fixture. A separate user-interaction browser suite exercises native pointer and keyboard behavior. Do not rewrite a source-specific expectation merely because an implementation changed unexpectedly: inspect the actual intended contract first.

Use literal synthetic values only. No secrets, personal records or production machine data belongs in a fixture. Test metadata is not an external service instruction, and the runner does not execute arbitrary script from JSON.

## Running the fixture suite

```sh
node tools/test-contract-fixtures.cjs
```

The [Pages workflow](../.github/workflows/pages.yml) supplies its pinned Playwright module. A working browser test runtime is required. Source syntax or fixture JSON parsing alone does not establish a browser pass. See [TESTING.md](TESTING.md) for exact historical runs; do not claim a new fixture passed until the actual hosted test records it.
