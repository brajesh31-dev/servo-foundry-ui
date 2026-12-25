# Tool Rack Gauge

A native discrete rating group built from physical tool-rack bays. Exactly one radio is checked; the bays through that rating are seated and lit, while the checked bay is distinctly marked. Zero is an explicit selectable rating, not an absent field. The selected rack value is an actual integer.

## Contract

Load the script and use `<rf-tool-rack-gauge name="rating" value="3" max="5"></rf-tool-rack-gauge>`. `max` is an integer 1–10 (default5), `value` is rounded/clamped 0..max (default0), `label` customizes fieldset legend. Actual native radio semantics provide pointer and Tab/arrow/Space keyboard behavior. Accepted changed choice emits one composed input followed by change, with detail `{value:number}`; programmatic updates and reselecting current value are silent. Named form value decimal string, disabled/fieldset exclusion, reset initial normalized rating and state restore. Multiple instances remain independent.

## Verify

Native check/keyboard selection, exactly one checked, number of filled bays equals rating, explicit zero, changed event sequence, max clamping and radio rebuilding, FormData/reset/disabled and independent instances, 320px wrapping/reduced motion and visible focus. No actual tool/device, service, sound or external resource. Hosted browser verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only preview with `npm pack ./tool-rack-gauge --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-tool-rack-gauge` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): exact property/attribute, normalization and event contract.
- [Making of](MAKING-OF.md): actual geometry, material and native semantics.
- [Testing](TESTING.md): component-specific regressions and historical evidence.
- [Standalone consumer](examples/consumer.html): real local integration with app-owned state.
- [TypeScript declaration](types.d.ts): actual native custom element interface and event details.
