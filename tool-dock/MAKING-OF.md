# Making of Tool Dock

## Mechanism as state, not decoration

Four labelled native checkbox overlays in responsive four-column grid. Each original slot SVG viewBox112×182, has separate part, bracket, and indicator; state translates part from −19px to +13px, seats bracket and lights indicator. scopeSVG prefixes internal references per dock slot, isolating gradient identifiers in the shadow tree.

The original vector layers and CSS are in the self-contained [runtime](tool-dock.js). No downloaded artwork or external dependency is needed. Original geometry, materials and artwork are retained unchanged. The [API guide](API.md) explains the real state model: `value` property is an array of exact IDs SEN (Sensor), CLP (Clamp), PRO (Probe), BRU (Brush), in fixed catalogue order. Getter allocates fresh array. Setter filters unknown and duplicate IDs, normalizes non-array to empty, reflects comma-separated values. Attribute accepts exact comma-delimited IDs with no trimming or case folding. `disabled` reflects attribute or form-disabled ancestor.

## Choreography and semantic ownership

Native labelled checkbox group, Tab visits each and Space toggles independently. Label text includes name and code; 0..4 count mirrors actual checked IDs. Focus outline around slot survives invisible native input. Reduced motion retains final seated geometry.

Each actual native checkbox change redistributes input then change with detail `{value: ServoFoundryDockTool[]}`. Native input propagation stopped. Setter/reset silent; returned arrays newly constructed on each read. Event recipients should treat snapshot as read-only rather than mutating it, since this runtime shares the selection value across the pair.

The browser element owns only a fictional local model. Visual transition cannot be treated as evidence that an external action completed. Applying reduced motion changes the tween, never the final model or submitted value. Native interaction and accessible semantics must survive host styling.

## State flow

```mermaid
flowchart LR
  A[Application or native input] --> B[Normalized local value]
  B --> C[Original vector geometry]
  B --> D[Accessible value and text]
  B --> E[Native form where supported]
  B --> F[Actual user events where implemented]
```

The form and events are conditional on the actual runtime contract, not implied merely by the shared drawing style. Each enabled selected ID contributes a repeated native form name, use getAll. Empty or unnamed has no entries. Set the name before connection: name is not an observed attribute, so renaming alone need not refresh the cached FormData until next sync. Native reset/reset() restore selection captured on latest connection. No separate formStateRestoreCallback.

## Maintenance and verification

Preserve exact original script and geometry. Review any future proposed change separately; do not rewrite the component to fit a documentation expectation. The [fixture](fixtures/contract.json) checks normalization and snapshots; the [verification plan](TESTING.md) includes physical drawing, native state and multiple independent instances. This file does not claim a test passed merely because it is described. No actual hardware, physical repair, remote data or device control is involved.
