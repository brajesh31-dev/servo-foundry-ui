# Sensor Wake

An indeterminate application-controlled busy state, presented as a fictional robot-workshop wake ring. The rotor only animates while the host says busy; idle removes the animation and hides the native indeterminate progress element. The readable status is always actual busy/idle, and there is deliberately no value, percentage, elapsed estimate, detection claim or autonomous timeout. Reduced motion keeps the busy lamp and text without rotating decoration.

## Contract

Load the script and use `<rf-sensor-wake busy></rf-sensor-wake>` or assign `element.busy = true/false`. `busy` is Boolean reflection; optional `label` describes the local activity. `reset()` restores first connected state. No input/change or form value is generated: this is an application-owned status display. The standalone example's two real buttons explicitly drive the property, never fabricate progress or complete automatically. No actual sensor, external request, hardware, background process or sound.

## Verify

Toggle host busy, assert rotor animation only when true, native progress visible and indeterminate (no value), true status text, idle stops/hides, reduced motion disables rotation without altering busy state, reset, independent instances, 320px and no external request. Hosted browser verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only source with `npm pack ./sensor-wake --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-sensor-wake` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): precise public properties, normalized state and event contracts.
- [Making of](MAKING-OF.md): source-specific visual mechanics and native semantic state.
- [Testing](TESTING.md): actual behavior, boundaries and regression plan.
- [Standalone consumer](examples/consumer.html): independently usable local integration.
- [TypeScript declaration](types.d.ts): strict public custom element interface and event detail.
