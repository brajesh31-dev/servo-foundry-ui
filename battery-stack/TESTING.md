# Battery Stack verification matrix

## Scope and setup

Verify the actual reusable script, not a screenshot. Serve the checkout over HTTP and open the [independent demo](index.html), then use [consumer integration](examples/consumer.html) to observe the public state. This is a regression plan; a table entry is not evidence that a test ran in the latest browser deployment. Record browser/version, input modality, viewport, exact source commit, expected and observed state, and any failure. Consult the [API](API.md), [types](types.d.ts), and [mechanism notes](MAKING-OF.md).

## Existing machine-readable contract

The committed [contract fixture](fixtures/contract.json) covers programmatic normalization and reset without fabricating user events. Not form-associated; no form data. reset() restores first connected reading within current max. Fixture tests clamping 150→100, max40 and threshold2→1, then restore65.

## Interaction cases

| Case | Operation | Expected observable evidence |
| --- | --- | --- |
| Bounds and meter semantics | Set value 150 with max100; max40; low2 | Value100 then40, low1; meter role reports bound and actual numeric value. |
| Fractional fill | Use 65/100 then 0 and 100 | Six full cells and seventh half; zero and full exact geometry without false loading animation. |
| Threshold | Set low .2, read just below/equal/above threshold | Visible band and numeric state communicate status; geometry stays proportional. |
| Mute and reset | Disable, change value, enable then reset with max restored100 | Display follows external value while muted; reset65; no user events. |
| Independent instance | Second labelled meter with 7/10 | Separate value, fill and accessible name. |

## Cross-cutting checks

Ten segments encode capacity proportion; at 65/100 six full, seventh half, remaining empty. Meter role with aria-valuemin/max/now/text and accessible label. No focusable decorative SVG; reduced motion jumps to final fill. Verify actual event count and data shape separately from state assignment: No user input/change, form submission, or fake interaction. Host updates properties and may render a separate status based on its own data. Attach a listener before keyboard/pointer tests. Test two differently initialized instances together to verify isolation. Compare at 320px and larger desktop viewport; focus indicators, labels, actual controls, and status must remain available. Repeat with reduced-motion preference; no loss of functionality. Test native fieldset/reset only when form association is documented; no form submission for display/command/disclosure elements. Inspect console errors and unexpected network activity; verify browser-native behavior with the exact runtime and preserve relevant screenshots using fictional data only.

## Trust and status

This is not a charger or actual battery monitor; do not infer safety or state of charge from an illustrated meter. Store results with exact source revision and real observations. Tests establish the behavior exercised, not universal assistive technology certification, actual equipment functionality, package publication or a security guarantee. Keep static source checks, browser regression, hosted deployment and public registry status separate.
