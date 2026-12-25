# Inspection Queue

An actual one-based bounded pagination controller. The physical carriage position is a true normalized page index, not automatic progress. Up to five numbered plates show a sliding window of selectable pages, and First/Previous/Next/Last are native buttons disabled at the appropriate ends. The standalone demo gives the controller seven fictional local records with a two-record page size; changing the index displays the real matching slice.

## Contract

Load the script and use `<rf-inspection-queue pages="4" page="1"></rf-inspection-queue>`. `pages` is integer 1–500, `page` (also `value` property) integer 1..pages. Invalid page falls back to 1, finite values round/clamp. The host exposes `disabled`, optional accessible nav `label`, and reset to the first connected page under current total pages. Use native buttons, Left/Right/Home/End while focused inside the navigator, or Tab and Enter/Space. The actual selected page has aria-current="page"; a user change emits composed input and change with `{value,page,pages}`. Programmatic changes and no-op commands are silent. This is navigation, not a data-entry form field; the component does not infer items, execute a request, or submit anything. Its caller owns content; the demo updates actual local items on change.

## Verify

Single-page endpoints, first/previous/next/last, middle/end window of five plates, actual page/selected ARIA state, keyboard, no-op event silence, pages shrink clamps, reset/disabled, two instances, carriage positions, real demo record slices, 320px/reduced motion and no external request. Hosted browser verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only preview with `npm pack ./inspection-queue --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-inspection-queue` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): exact property/attribute, normalization and event contract.
- [Making of](MAKING-OF.md): actual geometry, material and native semantics.
- [Testing](TESTING.md): component-specific regressions and historical evidence.
- [Standalone consumer](examples/consumer.html): real local integration with app-owned state.
- [TypeScript declaration](types.d.ts): actual native custom element interface and event details.
