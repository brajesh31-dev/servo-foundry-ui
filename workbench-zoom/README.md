# Workbench Zoom

Actual magnification of one original fictional printed workbench illustration. The illustrated sheet is scaled around the center of a fixed clipping viewport; the surrounding housing remains fixed and the actual native zoom slider moves a physical rail knob. Higher zoom genuinely reveals a larger, cropped view of the same vector details. There is no camera, external picture, network, real design/calibration drawing or hardware.

## Contract

Load the script and use `<rf-workbench-zoom name="zoom" min="100" max="300" step="25" value="100"></rf-workbench-zoom>`. Integer min50..499 default100, requested max50..500 default300 (clamped no lower than min), step1..450 default25. Effective maximum is min plus the largest reachable number of steps; value snaps/clamps, 100% is scale1, 200% is scale2, 50% is scale0.5. Optional accessible label. Native pointer/keyboard input updates actual scale and knob; one input per changed value, change after native gesture ending at a different zoom. Programmatic changes silent. Named form decimal percentage, reset initial normalized zoom, state restore, disabled fieldset exclusion.

## Verify

100/200/300 exact sheet transform, preserved clip and stationary housing, 50 zoom when configured, invalid/degenerate bounds, native keyboard/drag and commit events, actual rail position and readout, form/reset/disabled and independent instances, 320px and reduced motion. No camera, service, external image or sound. Hosted verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only preview with `npm pack ./workbench-zoom --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-workbench-zoom` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): exact property/attribute, normalization and event contract.
- [Making of](MAKING-OF.md): actual geometry, material and native semantics.
- [Testing](TESTING.md): component-specific regressions and historical evidence.
- [Standalone consumer](examples/consumer.html): real local integration with app-owned state.
- [TypeScript declaration](types.d.ts): actual native custom element interface and event details.
