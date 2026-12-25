# Rack Position

A genuine row/column position choice made from a grid of physical recessed rack bays. Each cell is a native radio; exactly one position is checked and its plate and lamp visibly change. Rows and columns are literal one-based numbers. This fictional local selector has no warehouse, physical equipment or remote system attached.

## Contract

Load the script and use `<rf-rack-position rows="3" columns="4" row="2" column="2" name="position"></rf-rack-position>`. Rows/columns integer 1–6 each (default3×4). Row/column independently clamp within dimension; full getter `value={row,column}` supports partial assignment. Native radios provide Tab, Space and pointer; directional arrows focus and select the neighboring row/column with wrap in that direction; Home/End select first/last column within the current row. Actual new choice emits one composed input and change with `{value:{row,column}}`; programmatic assignments silent. Named FormData JSON, disabled host/fieldset omission, reset initial position normalized under current dimensions, state restoration. Optional label customizes legend.

## Verify

Native radio checked count, directional row and column movement/wrap, Home/End, actual coordinate after click, one event pair per new value and no duplicate on current choice, dimensions clamping and focus restoration, actual form/reset/disabled/independent instances, 320px and reduced motion. No network, hardware or audio. Hosted verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only preview with `npm pack ./rack-position --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-rack-position` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): precise public properties, normalized state and event contracts.
- [Making of](MAKING-OF.md): source-specific visual mechanics and native semantic state.
- [Testing](TESTING.md): actual behavior, boundaries and regression plan.
- [Standalone consumer](examples/consumer.html): independently usable local integration.
- [TypeScript declaration](types.d.ts): strict public custom element interface and event detail.
