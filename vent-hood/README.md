# Vent Hood

**Development source preview; hosted verification pending.** Lift the access cover to reveal actual caller-supplied nodes that preserve identity and state. Native disclosure changes actual available content, not a ventilation device.

## Local use

Open the [standalone demo](index.html) from a static server, or load `vent-hood.js` into an HTML document. Build the private preview with `npm pack ./vent-hood --offline --ignore-scripts`. `@brajesh31-dev/servo-foundry-vent-hood` is a proposed registry name, not a published package claim.

## Actual interaction contract

The `open` property and attribute control actual visibility of the labelled panel and native trigger expanded state. The `label` is literal bounded text, and `disabled` blocks the trigger while preserving the currently displayed panel. `reset()` restores the initial connected state. Native user click or keyboard activation emits one composed `toggle` event with `{open}`; programmatic assignment is silent. The default slot accepts real caller-owned nodes; they are not regenerated on disclosure changes. Programmatic closing while an assigned child is focused restores focus to the enabled trigger. Test node identity, value retention, hidden panel tab order, keyboard/pointer, disabled and initial reset, two independent instances and reduced motion.

## Boundaries

The native mechanism is the semantic control, not a static image. SVG and CSS artwork are original and local, with reduced-motion support. No external equipment, network request, credential, audio or third-party image is used. Production integration requires independently verifying your own application behavior.

## Detailed developer resources

- [Making of](MAKING-OF.md): exact geometry, semantic state and lifecycle design.
- [Testing](TESTING.md): actual component-specific contracts and historical evidence.
- [Standalone consumer](examples/consumer.html): independent app-owned local state.
- [TypeScript declaration](types.d.ts): actual native custom element interface and event detail.
