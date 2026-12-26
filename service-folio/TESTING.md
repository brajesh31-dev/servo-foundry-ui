# Service Folio verification matrix

## Scope and setup

Verify the actual reusable script, not a screenshot. Serve the checkout over HTTP and open the [independent demo](index.html), then use [consumer integration](examples/consumer.html) to observe the public state. This is a regression plan; a table entry is not evidence that a test ran in the latest browser deployment. Record browser/version, input modality, viewport, exact source commit, expected and observed state, and any failure. Consult the [API](API.md), [types](types.d.ts), and [mechanism notes](MAKING-OF.md).

## Existing machine-readable contract

The committed [contract fixture](fixtures/contract.json) covers programmatic normalization and reset without fabricating user events. Folio itself not form-associated; child light DOM controls follow host native form. reset restores first connected panel, not content data. Fixture parts, unknown→empty, disabled then reset inspection.

## Interaction cases

| Case | Operation | Expected observable evidence |
| --- | --- | --- |
| Exclusive disclosure | Open inspection, then parts, toggle selected header | Only one actual panel visible, then none; new toggle emits input/change. |
| Preserve nodes | Enter value in slotted input, close and reopen | Same node identity and value. No hidden panel focus traversal. |
| Keyboard | Up/Down/Home/End among headers, Enter/Space activation | Actual focus and expanded/region state match; moving focus alone not a user toggle. |
| Focus repair | Focus content then programmatically close selected panel while enabled | Focus moves to its header; externally triggered state silent. |
| Reset/disabled | Assign unknown then disable and reset after enabling | Unknown→empty, disabled blocks native toggle, first connected inspection restored but content unchanged. |

## Cross-cutting checks

Up/Down/Home/End move focus among headers, Enter/Space activate. Native expanded button/region relation, hidden closed content and focus return to header when hiding focused content. Slotted input nodes persist. Verify actual event count and data shape separately from state assignment: Actual user toggle emits bubbling composed input/change {value}; property writes silent. Selection is presentation state, not implicit content submit. Attach a listener before keyboard/pointer tests. Test two differently initialized instances together to verify isolation. Compare at 320px and larger desktop viewport; focus indicators, labels, actual controls, and status must remain available. Repeat with reduced-motion preference; no loss of functionality. Test native fieldset/reset only when form association is documented; no form submission for display/command/disclosure elements. Inspect console errors and unexpected network activity; verify browser-native behavior with the exact runtime and preserve relevant screenshots using fictional data only.

## Trust and status

Do not assume opening a panel confirms inspection or saves notes; host owns validation and storage. Store results with exact source revision and real observations. Tests establish the behavior exercised, not universal assistive technology certification, actual equipment functionality, package publication or a security guarantee. Keep static source checks, browser regression, hosted deployment and public registry status separate.
