# Workcell Selector verification matrix

## Scope and setup

Verify the actual reusable script, not a screenshot. Serve the checkout over HTTP and open the [independent demo](index.html), then use [consumer integration](examples/consumer.html) to observe the public state. This is a regression plan; a table entry is not evidence that a test ran in the latest browser deployment. Record browser/version, input modality, viewport, exact source commit, expected and observed state, and any failure. Consult the [API](API.md), [types](types.d.ts), and [mechanism notes](MAKING-OF.md).

## Existing machine-readable contract

The committed [contract fixture](fixtures/contract.json) covers programmatic normalization and reset without fabricating user events. No form association; reset first connected station only, not consumer data. Fixture dispatch→unavailable normalizes assembly→reset inspection.

## Interaction cases

| Case | Operation | Expected observable evidence |
| --- | --- | --- |
| Focus before commit | Tab to selected station, ArrowRight to next | Focused tab changes without selection, input/change or panel switch. |
| Native activation | Enter/Space focused station | Actual panel switches and decorative rotation settles; one input/change for new ID. |
| Preserve consumer state | Enter text/check control in slotted panel, switch away/back | Same nodes and values, hidden content not focusable. |
| External selection | Focus current panel then assign new selection | Focus moves to selected tab when enabled, no synthetic user event. |
| Normalize/reset | Unknown value, disable navigation, re-enable and reset | Assembly fallback; initial inspection restored; disabled does not erase content. |

## Cross-cutting checks

Roving tabindex role=tab; Left/Right/Home/End move focus; Enter/Space/click manually activate. Only selected panel visible, slotted values persist; hiding focused panel moves focus to selected tab when enabled. Reduced motion removes rotary interpolation. Verify actual event count and data shape separately from state assignment: Only actual new selection emits input/change {value}. Keyboard focus movement by itself does not activate or emit. Programmatic changes are silent. Attach a listener before keyboard/pointer tests. Test two differently initialized instances together to verify isolation. Compare at 320px and larger desktop viewport; focus indicators, labels, actual controls, and status must remain available. Repeat with reduced-motion preference; no loss of functionality. Test native fieldset/reset only when form association is documented; no form submission for display/command/disclosure elements. Inspect console errors and unexpected network activity; verify browser-native behavior with the exact runtime and preserve relevant screenshots using fictional data only.

## Trust and status

No route, equipment or backend workflow transition. Consumer owns panel content and any explicit authorization. Store results with exact source revision and real observations. Tests establish the behavior exercised, not universal assistive technology certification, actual equipment functionality, package publication or a security guarantee. Keep static source checks, browser regression, hosted deployment and public registry status separate.
