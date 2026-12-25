# Calibration Comparator

An independent pair of fictional integer numeric samples. Each true native number editor changes its own sample; the two physical columns fill according to their separate normalized readings. The central pointer and readout report exact signed B minus A. Samples can cross freely; equality yields zero. This is a mathematical UI demonstration, not real equipment calibration or a machine control.

## Contract

Load the script and use `<rf-calibration-comparator min="-20" max="120" step="5" a="35" b="60" name="samples"></rf-calibration-comparator>`. Integer min −1000..999, requested max −1000..1000 (clamped no lower than min), step 1..1000; effective maximum is the last reachable lattice point. A/B are independently snapped and bounded; `value={a,b}` accepts either or both fields. Readonly `delta` equals b−a. Native inputs permit number entry/arrow keys; invalid intermediate text does not commit, native commitment snaps it to the lattice and blank restores retained value. Each genuine sample input emits `{value:{a,b},delta}`; change on a native committed edit differing from its captured start. Programmatic updates are silent. Named form JSON, reset initial pair under current constraints, state restoration, disabled fieldset exclusion.

## Verify

Two independent samples, crossing and equality, exact signed delta, degenerate/effective bounds, invalid number and step snapping, actual native number events/keyboard; two column heights and pointer reflect exact retained values; FormData/reset/disabled and independent instances, 320px/reduced motion. No network, physical control, actual measurement procedure or sound. Hosted verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only preview with `npm pack ./calibration-comparator --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-calibration-comparator` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): exact property/attribute, normalization and event contract.
- [Making of](MAKING-OF.md): actual geometry, material and native semantics.
- [Testing](TESTING.md): component-specific regressions and historical evidence.
- [Standalone consumer](examples/consumer.html): real local integration with app-owned state.
- [TypeScript declaration](types.d.ts): actual native custom element interface and event details.
