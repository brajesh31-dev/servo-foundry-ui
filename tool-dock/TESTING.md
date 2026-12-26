# Tool Dock verification guide

## Verification entry points

Serve the source checkout under HTTP; open [the original component demo](index.html) and [independent consumer](examples/consumer.html). Check exact [public API](API.md), [typed interface](types.d.ts), [mechanism notes](MAKING-OF.md). The existing repository's `tools/test-controls.cjs` covers the actual first four gallery mechanisms at 1280, 390, and 320 pixel viewports; its latest outcome must be checked in the exact hosted workflow. The [contract fixture](fixtures/contract.json) is consumed by the existing `tools/test-contract-fixtures.cjs` and tests initial/readback state, normalization, relevant native form values and absence of programmatic events at desktop and narrow viewport. A listed case is not a claim it was just run.

## Regression matrix

| Case | Operation | Expected observable result |
| --- | --- | --- |
| Canonical set | Assign BRU,SEN,SEN,unknown as array via JS | SEN,BRU; fresh getter arrays; no user events. |
| Exact attribute tokens | Set attribute value SEN, CLP then lowercase sen | Only exact known tokens accepted; whitespace-bearing CLP omitted. |
| Native checkbox | Check Sensor and Clamp, then Space Sensor | SEN,CLP then CLP, one input/change pair per actual toggle. |
| Repeated FormData | Name tool set before connection; select two, empty, disable fieldset | getAll returns both canonical IDs, empty/disabled omitted. |
| Reset/reconnect | First SEN, later BRU after reconnect, modify/reset | Reset latest connected selection BRU, not initial page selection. |
| Visual and accessibility | Check at narrow width, keyboard focus and reduced motion | Four independent reachable slots, actual count and seated pose; no remote actions. |

## Fixture-specific boundaries

Each enabled selected ID contributes a repeated native form name, use getAll. Empty or unnamed has no entries. Set the name before connection: name is not an observed attribute, so renaming alone need not refresh the cached FormData until next sync. Native reset/reset() restore selection captured on latest connection. No separate formStateRestoreCallback. Read actual properties and event payloads rather than inferring state from animation. Each actual native checkbox change redistributes input then change with detail `{value: ServoFoundryDockTool[]}`. Native input propagation stopped. Setter/reset silent; returned arrays newly constructed on each read. Event recipients should treat snapshot as read-only rather than mutating it, since this runtime shares the selection value across the pair. Record browser version, viewport, exact source commit, event counts and observed results; report failures separately from untested cases. Use two independently initialized instances in one consumer and verify neither can accidentally mutate the other. Check focus or read-only semantics, local text and effective disabled state where applicable. The underlying component is fictional, not equipment certification.

## Reduced motion and visual review

Native labelled checkbox group, Tab visits each and Space toggles independently. Label text includes name and code; 0..4 count mirrors actual checked IDs. Focus outline around slot survives invisible native input. Reduced motion retains final seated geometry. Four labelled native checkbox overlays in responsive four-column grid. Each original slot SVG viewBox112×182, has separate part, bracket, and indicator; state translates part from −19px to +13px, seats bracket and lights indicator. scopeSVG prefixes internal references per dock slot, isolating gradient identifiers in the shadow tree. Check 320px with reduced motion emulated as well as desktop. Do not require a particular animation-frame count; inspect final pose and actual numeric or Boolean state. Check console and overflow; do not use real private application data. Actual hosted workflow, not this guide, establishes latest test/deployment outcome.
