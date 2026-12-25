# Precision Split

Actual complementary allocation of fictional local units. Two native allocation sliders edit a linked pair: increasing A decreases B by the same amount and vice versa. The physical divider and two filled chamber widths represent the retained pair; A + B always equals configured total. This is abstract allocation, never a physical resource distribution system.

## Contract

Load the script and use `<rf-precision-split total="100" step="5" a="35" name="allocation"></rf-precision-split>`. Total integer 1–1000 (default100); step effective positive divisor of total (otherwise1). `a` is the stored snapped/clamped allocation 0..total; `b` is always total−a and assigning b inversely updates a. Value getter returns the pair; assigning `{a}` or `{b}` works, when both supplied A is authoritative. A defaults to a snapped half of total. Native slider input on actual change, change once on native commitment when pair differs from gesture start; detail `{value:{a,b},total}`. Programmatic updates silent. Named form JSON, initial A reset under current total/step, state restore, disabled fieldset exclusion.

## Verify

Set A/B independently, assert exact complementary invariant, divider and chamber widths, native arrow/keyboard behavior, step invalid fallback, zero/full endpoints, total change, no fake commits, form/reset/disabled and independent instances, 320px/reduced motion. No network, actual hardware or sound. Hosted verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only preview with `npm pack ./precision-split --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-precision-split` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): exact property/attribute, normalization and event contract.
- [Making of](MAKING-OF.md): actual geometry, material and native semantics.
- [Testing](TESTING.md): component-specific regressions and historical evidence.
- [Standalone consumer](examples/consumer.html): real local integration with app-owned state.
- [TypeScript declaration](types.d.ts): actual native custom element interface and event details.
