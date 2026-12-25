# Routing Matrix

Actual local bipartite graph editor. Source port click/keyboard arms or disarms transient selection (not committed data). Destination click toggles unique named edge for armed source; physical SVG cable draws between correct row centers. Committed list includes remove button per edge. ArrowUp/Down/Home/End move focus within each rail; native Enter/Space activate.

## Usage and contract

`sources` and `destinations` arrays `{id,label}` (max 8 per rail unique valid trimmed IDs), corresponding JSON attrs; `value` array `{from,to}` accepted only if both ports valid and pair unique; max 64 edges. Named form JSON, reset/restore, disabled. User connection/disconnect emits one input then one change; arming and programmatic edits silent. TextContent and safe generated geometry only; no network/hardware wiring or actual equipment routing.

## Test plan

Verify source arming no events, actual connect/disconnect unique edges and path count, remove list, invalid port pruning, keyboard, focus retention, long labels, FormData/fieldset/reset, independent instances, 320px/reduced motion. Local offline package commands only once reviewed package exists.

## Local package and demo

Open the [standalone demo](index.html) from a static server. Build the private source preview with `npm pack ./routing-matrix --offline --ignore-scripts`. The proposed package name is `@brajesh31-dev/servo-foundry-routing-matrix`; public registry publication has not yet been verified.

## Detailed developer resources

- [Making of](MAKING-OF.md): actual geometry, native interaction, state and lifecycle.
- [Testing](TESTING.md): component-specific regression matrix and dated source evidence.
- [Standalone consumer](examples/consumer.html): real local application or named form.
- [TypeScript declaration](types.d.ts): actual custom element contract and typed input/change events.
