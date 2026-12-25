# Mode Memory

An actual local preset selection with an explicit in-instance remembered slot. Native preset buttons select an active fictional view ID. Remember copies that active ID into the local memory slot; Recall selects the saved ID. Nothing controls real machinery and no data persists beyond this element unless an application explicitly stores it.

## Contract

Load the script and use `<rf-mode-memory name="mode" value="outline" remembered="paper"></rf-mode-memory>`. Default preset IDs outline, paper, detail. `presets` array/JSON attr accepts up to six unique nonempty trimmed `{id,label}` entries. Invalid or missing active ID normalizes to first available; invalid remembered ID exposes empty. `value` and `remembered` are independent reflected properties. `remember()` returns true only when it actually saves a different active ID, emitting bubbling/composed `memory-change` with `{value,remembered}`; `recall()` returns true only when it changes active ID, emitting input then change with the same snapshot. Native preset selection does likewise; no-op or programmatic writes are silent. Left/Right/Home/End focus preset buttons without selecting; Enter/Space selects. Disabled blocks commands. Named form value is active ID, not memory slot; state restore carries both and native reset restores initial normalized pair. Changing available presets can temporarily invalidate stored raw IDs; callers can reassign normalized values to persist pruning.

## Verify

Distinct active/remembered values, remember actual ID and event, recall actual selection and events, no-op commands silent, accessible focus and native buttons, invalid options/IDs, safe literal labels, FormData/reset/disabled and independent instances, 320px/reduced motion. No network, real mode control, storage service or audio. Hosted verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only preview with `npm pack ./mode-memory --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-mode-memory` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): precise public properties, normalized state and event contracts.
- [Making of](MAKING-OF.md): source-specific visual mechanics and native semantic state.
- [Testing](TESTING.md): actual behavior, boundaries and regression plan.
- [Standalone consumer](examples/consumer.html): independently usable local integration.
- [TypeScript declaration](types.d.ts): strict public custom element interface and event detail.
