# Sample Purge

An actual reversible clear of a fictional local list. The mechanical tray shows the retained sample items. Clear opens an explicit nonmodal confirmation region; Cancel/Escape leaves the list intact. Confirm Clear removes only this in-memory list, records the previous exact items, and actuates the visual gate. Undo restores the previous list and consumes that undo operation. It never deletes actual files, account data, equipment state or connected records.

## Contract

Load script and use `<rf-sample-purge name="samples" value='[{"id":"a","label":"Paper A"}]'></rf-sample-purge>`. Value is array of up to50 unique trimmed valid `{id,label}` objects; missing uses local fictional defaults, malformed input empty. `pending` and `canUndo` readonly. `requestClear()` prepares confirmation and returns true when possible. `cancelClear()` cancels pending state. `confirmClear()` only succeeds with actual pending request and an enabled nonempty list. `undo()` only restores available previous clear. Confirm/undo each emit bubbling/composed input then change with `{action:'clear'|'undo',value,canUndo}`; request/cancel and ordinary property assignment silent. External value replacement invalidates pending confirmation and stale undo. Disabled blocks data mutations and closes confirmation; named form JSON, disabled omission, reset initial list and clears undo, state restoration restores serialized current list but not stale undo. Native button interaction, explicit focus after UI request/cancel/confirm/undo, no auto-confirm.

## Verify

Request/cancel keeps exact list and no data events, confirm without pending fails, explicit confirmed clear produces empty JSON and enables undo, undo restores exact original IDs/labels once, no duplicate actions, programmatic replacement invalidates undo, fieldset/reset/FormData, literal text and duplicate normalization, keyboard/Escape/focus, independent instances, 320px/reduced motion. No external deletion, equipment, network or sound. Hosted verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only preview with `npm pack ./sample-purge --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-sample-purge` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): precise public properties, normalized state and event contracts.
- [Making of](MAKING-OF.md): source-specific visual mechanics and native semantic state.
- [Testing](TESTING.md): actual behavior, boundaries and regression plan.
- [Standalone consumer](examples/consumer.html): independently usable local integration.
- [TypeScript declaration](types.d.ts): strict public custom element interface and event detail.
