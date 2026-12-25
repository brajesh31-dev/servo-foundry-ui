# Torque Trace

**Development source preview; hosted verification pending.** Move the marked inspection carriage on a chart of actual caller-supplied fictional samples. Actual supplied numeric samples, no sensor telemetry or physical measurement.

## Local use

Open the [standalone demo](index.html) from a static server, or load `torque-trace.js` into an HTML document. Build the private preview with `npm pack ./torque-trace --offline --ignore-scripts`. `@brajesh31-dev/servo-foundry-torque-trace` is a proposed registry name, not a published package claim.

## Actual interaction contract

The `samples` property is a copied array of finite numeric samples, bounded to 64 entries and within ±1,000,000. Empty/invalid arrays become the original default sample set. The JSON `samples` attribute is also accepted. The integer `index` is clamped to the available range; read-only `value` is the actual sample at that index. A single sample is centered, and constant values use the center ordinate. The optional label and disabled state affect the native range. Programmatic assignment and reset are silent; reset restores the original index clamped to the current set. Native user inputs dispatch composed input/change details `{index,value,samples}`. Test known arrays, exact polyline and probe coordinates, degenerate series, independent copies, keyboard/pointer and 320px layout.

## Boundaries

The native mechanism is the semantic control, not a static image. SVG and CSS artwork are original and local, with reduced-motion support. No external equipment, network request, credential, audio or third-party image is used. Production integration requires independently verifying your own application behavior.

## Detailed developer resources

- [Making of](MAKING-OF.md): exact geometry, semantic state and lifecycle design.
- [Testing](TESTING.md): actual component-specific contracts and historical evidence.
- [Standalone consumer](examples/consumer.html): independent app-owned local state.
- [TypeScript declaration](types.d.ts): actual native custom element interface and event detail.
