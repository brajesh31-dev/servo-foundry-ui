# Workcell Banner

An application-owned, nonmodal local notice. A tactile signal plate presents a readable kind and actual literal message; the native dismissal button closes only when explicitly activated. No auto-expiry, invented sensor state, focus trap, alerting system or external action. Notice uses polite live status; the application remains interactive.

## Contract

Load script and use `<rf-workcell-banner open kind="info" message="Local sample notice"></rf-workcell-banner>`. Boolean `open` reflects visibility, `kind` accepts info, success, warning (unknown falls back info), `message` is literal text rendered via textContent. `dismissible` defaults true; persistent attribute disables user dismissal and hides native button. `dismiss()` returns true only when an open dismissible notice actually closes; emits one bubbling/composed `dismiss` with `{kind,message}`. No input/change or form value because app-owned state. Programmatic visibility/message changes are silent. Reset restores first connected notice state. Native button supports keyboard/pointer. Application may restore focus after dismissal (demo does). No security or emergency notification claim.

## Verify

Open/close, different kinds, text literal and long wrapping, persistent state blocks dismissal, explicit dismiss event once and no auto-close, native keyboard/focus, no event on programmatic state, reset, independent instances, 320px and reduced motion. No actual device, network or audio. Hosted verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only preview with `npm pack ./workcell-banner --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-workcell-banner` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): precise public properties, normalized state and event contracts.
- [Making of](MAKING-OF.md): source-specific visual mechanics and native semantic state.
- [Testing](TESTING.md): actual behavior, boundaries and regression plan.
- [Standalone consumer](examples/consumer.html): independently usable local integration.
- [TypeScript declaration](types.d.ts): strict public custom element interface and event detail.
