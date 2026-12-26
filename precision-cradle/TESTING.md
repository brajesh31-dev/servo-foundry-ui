# Precision Cradle verification matrix

## Scope and setup

Verify the actual reusable script, not a screenshot. Serve the checkout over HTTP and open the [independent demo](index.html), then use [consumer integration](examples/consumer.html) to observe the public state. This is a regression plan; a table entry is not evidence that a test ran in the latest browser deployment. Record browser/version, input modality, viewport, exact source commit, expected and observed state, and any failure. Consult the [API](API.md), [types](types.d.ts), and [mechanism notes](MAKING-OF.md).

## Existing machine-readable contract

The committed [contract fixture](fixtures/contract.json) covers programmatic normalization and reset without fabricating user events. Not form-associated, host reads array. reset restores first connected placements. Fixture duplicates/unknowns normalize to ring,pin then empty, reset hex.

## Interaction cases

| Case | Operation | Expected observable evidence |
| --- | --- | --- |
| Draft | Select source ring without target | selected ring, committed value unchanged, no value event. |
| Mismatch | Select ring then activate hex socket | Mismatch status, selected source retained, no commit. |
| Matching seat | Activate matching ring socket via keyboard and repeat equivalent actual drag | Committed canonical ring added, one input/change with id ring/action seat; real socket and clamps occupied. |
| Cancel/return | Cancel via Escape or outside drop, then return occupied part | Cancel retains set; successful return emits action return and source receives focus. |
| Normalize/reset | Set duplicate/unknown array, disable draft then reset | ring,pin canonical, disabled cancels draft; reset original hex, all without synthetic events. |

## Cross-cutting checks

Native source/target buttons support Tab, Enter/Space and Escape. Pointer capture supports real drag to matching socket. Occupied part return moves focus to source; text status and actual clamps reinforce occupancy. Verify actual event count and data shape separately from state assignment: Only genuine successful matching seat/return emits input/change {value,id,action}, action seat or return. Selecting source, mismatch, cancel/outside drop do not change committed set. Attach a listener before keyboard/pointer tests. Test two differently initialized instances together to verify isolation. Compare at 320px and larger desktop viewport; focus indicators, labels, actual controls, and status must remain available. Repeat with reduced-motion preference; no loss of functionality. Test native fieldset/reset only when form association is documented; no form submission for display/command/disclosure elements. Inspect console errors and unexpected network activity; verify browser-native behavior with the exact runtime and preserve relevant screenshots using fictional data only.

## Trust and status

This local matching model is not a real inspection or device operation. Consumer validates selections independently. Store results with exact source revision and real observations. Tests establish the behavior exercised, not universal assistive technology certification, actual equipment functionality, package publication or a security guarantee. Keep static source checks, browser regression, hosted deployment and public registry status separate.
