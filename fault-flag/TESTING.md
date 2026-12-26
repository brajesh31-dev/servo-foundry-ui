# Fault Flag verification matrix

## Scope and setup

Verify the actual reusable script, not a screenshot. Serve the checkout over HTTP and open the [independent demo](index.html), then use [consumer integration](examples/consumer.html) to observe the public state. This is a regression plan; a table entry is not evidence that a test ran in the latest browser deployment. Record browser/version, input modality, viewport, exact source commit, expected and observed state, and any failure. Consult the [API](API.md), [types](types.d.ts), and [mechanism notes](MAKING-OF.md).

## Existing machine-readable contract

The committed [contract fixture](fixtures/contract.json) covers programmatic normalization and reset without fabricating user events. Not form-associated. reset restores first connected open, severity, message but not disabled. Fixture verifies markup-like literal text, unknown severity→notice, reset open warning.

## Interaction cases

| Case | Operation | Expected observable evidence |
| --- | --- | --- |
| State and severity | Open warning, set error and markup-like message, close externally | Actual text rendered literally; open state matches, external close no dismiss. |
| Real user dismissal | Tab Dismiss, activate with Space or Enter | One dismiss event {open:false,severity,message}; focus moves to status. |
| Disabled | Open, disable, attempt native action | Notice stays open; no event. |
| Normalization and reset | Unknown severity then reset | Notice fallback, then first connected warning/open/message; disabled unchanged. |
| Announce and layout | Test notice/warning/error and reduced motion | Text severity remains readable; polite/assertive region as documented, no reliance on color. |

## Cross-cutting checks

Native Dismiss supports Enter/Space; status receives focus after dismissal. Visible severity and message convey state beyond color, notice/warning polite and error assertive announcements. Mechanism itself hidden from AT. Verify actual event count and data shape separately from state assignment: Only actual enabled Dismiss emits bubbling composed dismiss {open:false,severity,message}. Caller close or severity/message updates do not emit dismiss. No implicit expiry, repair or timeout. Attach a listener before keyboard/pointer tests. Test two differently initialized instances together to verify isolation. Compare at 320px and larger desktop viewport; focus indicators, labels, actual controls, and status must remain available. Repeat with reduced-motion preference; no loss of functionality. Test native fieldset/reset only when form association is documented; no form submission for display/command/disclosure elements. Inspect console errors and unexpected network activity; verify browser-native behavior with the exact runtime and preserve relevant screenshots using fictional data only.

## Trust and status

Never treat dismissed display as repaired hardware. Host independently verifies source problem and deciding to reopen. Store results with exact source revision and real observations. Tests establish the behavior exercised, not universal assistive technology certification, actual equipment functionality, package publication or a security guarantee. Keep static source checks, browser regression, hosted deployment and public registry status separate.
