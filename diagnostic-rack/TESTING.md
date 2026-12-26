# Diagnostic Rack verification matrix

## Scope and setup

Verify the actual reusable script, not a screenshot. Serve the checkout over HTTP and open the [independent demo](index.html), then use [consumer integration](examples/consumer.html) to observe the public state. This is a regression plan; a table entry is not evidence that a test ran in the latest browser deployment. Record browser/version, input modality, viewport, exact source commit, expected and observed state, and any failure. Consult the [API](API.md), [types](types.d.ts), and [mechanism notes](MAKING-OF.md).

## Existing machine-readable contract

The committed [contract fixture](fixtures/contract.json) covers programmatic normalization and reset without fabricating user events. Named form value is selected ID or omitted when empty; query not submitted. Reset to initial ID if still available. Fixture beta, invalid unknown omitted, reset alpha.

## Interaction cases

| Case | Operation | Expected observable evidence |
| --- | --- | --- |
| Filtering | Use options alpha/Béta with detail; type beta, ID and detail | Case/accent-insensitive matching without altering selected ID. |
| Keyboard commit | Focus query, ArrowDown/Up and Enter | Matching active option chosen, exactly one input and change if new. |
| Dismiss | Type unmatched query, Escape, Tab or blur | Zero results visible, no forged commit; committed label returns on dismissal. |
| Options replacement | Replace options while old ID selected; assign unknown and reset | Invalid selected ID clears and FormData omitted; reset only if initial ID remains. |
| Literal labels | Supply <img src=x> inside label text | Literal visible label, no inserted image; distinct instances and IDs. |

## Cross-cutting checks

Combobox has expanded state, listbox and active descendant. Case/accent insensitive matching across id, label, detail; ArrowUp/Down cycles results, Enter commits and Escape dismisses. Zero results announced visibly without invented data. Verify actual event count and data shape separately from state assignment: Typing/query and active descendant navigation do not commit. Enter or pointer choice changes ID and emits input/change {value}; choosing same ID does not manufacture a commit. Escape/Tab/blur dismiss. Attach a listener before keyboard/pointer tests. Test two differently initialized instances together to verify isolation. Compare at 320px and larger desktop viewport; focus indicators, labels, actual controls, and status must remain available. Repeat with reduced-motion preference; no loss of functionality. Test native fieldset/reset only when form association is documented; no form submission for display/command/disclosure elements. Inspect console errors and unexpected network activity; verify browser-native behavior with the exact runtime and preserve relevant screenshots using fictional data only.

## Trust and status

Caller labels rendered with textContent, but app still validates IDs and access. No actual scanner diagnostics, remote requests or authentication. Store results with exact source revision and real observations. Tests establish the behavior exercised, not universal assistive technology certification, actual equipment functionality, package publication or a security guarantee. Keep static source checks, browser regression, hosted deployment and public registry status separate.
