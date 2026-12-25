# Tray Transfer

An actual reversible dual-list set editor built as two mechanical trays. Native multiple selects choose candidate items; explicit transfer or return buttons commit the new retained set. The available tray is exactly the current item catalog minus selected IDs. The conveyor marker merely acknowledges a real transition, never invents movement or data.

## Contract

Load the script and use `<rf-tray-transfer name="selected" value='["caliper"]' limit="4"></rf-tray-transfer>`. `items` is an array of up to40 unique `{id,label}` entries or JSON attribute; missing uses fictional local default items, malformed array yields empty. `value` is selected ID array, unique valid IDs capped at `limit` (0..item count, default current count). `available` readonly complement. Native multiple-select keyboard/pointer selection is transient and silent; actual transfer/return sends input then change with `{value,available}` fresh arrays. If capacity is smaller than selected candidates, transfer only as many as fit in available display order. Programmatic changes are silent. If items disappear or limit shrinks the current exposed set filters accordingly; assigning the current normalized value back makes pruning permanent. Named form JSON, reset initial selection under current catalog/limit, state restore and disabled fieldset exclusion.

## Verify

Select multiple, transfer/return, capacity cutoff, duplicate/remove invalid ID, actual complement, no events before explicit transfer/no-op, event order/details, safe literal labels, actual FormData/reset/disabled and independent instances, 320px/reduced motion. No physical distribution, network, equipment or sound. Hosted verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only source with `npm pack ./tray-transfer --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-tray-transfer` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): precise public properties, normalized state and event contracts.
- [Making of](MAKING-OF.md): source-specific visual mechanics and native semantic state.
- [Testing](TESTING.md): actual behavior, boundaries and regression plan.
- [Standalone consumer](examples/consumer.html): independently usable local integration.
- [TypeScript declaration](types.d.ts): strict public custom element interface and event detail.
