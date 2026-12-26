# Torque Limit verification matrix

## Scope and setup

Verify the actual reusable script, not a screenshot. Serve the checkout over HTTP and open the [independent demo](index.html), then use [consumer integration](examples/consumer.html) to observe the public state. This is a regression plan; a table entry is not evidence that a test ran in the latest browser deployment. Record browser/version, input modality, viewport, exact source commit, expected and observed state, and any failure. Consult the [API](API.md), [types](types.d.ts), and [mechanism notes](MAKING-OF.md).

## Existing machine-readable contract

The committed [contract fixture](fixtures/contract.json) covers programmatic normalization and reset without fabricating user events. Named field submits selected threshold string only, not reading. reset first connected threshold under current bounds, reading remains unchanged. Fixture 17→15, 9999999 reading→1000000, reset7 leaves reading.

## Interaction cases

| Case | Operation | Expected observable evidence |
| --- | --- | --- |
| Independent values | min3 max18 step4 value7 reading20; set threshold17 and reading-8 | Effective max15, selected15, reading-8, named form15. |
| Compare exact equality | Set reading one below, equal, and one above threshold | Within including equality; above only greater. Numeric readout remains truthful. |
| Out-of-range reading | Set reading9999999 and large negative | Bounded to ±1,000,000, marker clamped geometrically; threshold remains independent. |
| Native input | Use pointer and arrows/Home/End on threshold range | Actual selected lattice, input/change; no drag on read-only reading marker. |
| Reset/fieldset | Disable ancestor fieldset, change app reading then enable and reset | Form omits disabled; initial threshold7 restored and current reading retained. |

## Cross-cutting checks

Native range pointer/Arrow/Home/End; marker clamps to track visually but numeric text retains actual reading. No drag on read-only marker. Status text shows above/within independently of color. Verify actual event count and data shape separately from state assignment: Actual native threshold edit emits bubbling composed input/change {value}; caller reading or threshold assignments silent. Reading equal threshold counts within, strictly greater above. Attach a listener before keyboard/pointer tests. Test two differently initialized instances together to verify isolation. Compare at 320px and larger desktop viewport; focus indicators, labels, actual controls, and status must remain available. Repeat with reduced-motion preference; no loss of functionality. Test native fieldset/reset only when form association is documented; no form submission for display/command/disclosure elements. Inspect console errors and unexpected network activity; verify browser-native behavior with the exact runtime and preserve relevant screenshots using fictional data only.

## Trust and status

Fictional comparison UI, not physical limiter, emergency action or authenticated calibration. Host validates independent data. Store results with exact source revision and real observations. Tests establish the behavior exercised, not universal assistive technology certification, actual equipment functionality, package publication or a security guarantee. Keep static source checks, browser regression, hosted deployment and public registry status separate.
