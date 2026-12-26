# Twin Tolerances verification matrix

## Scope and setup

Verify the actual reusable script, not a screenshot. Serve the checkout over HTTP and open the [independent demo](index.html), then use [consumer integration](examples/consumer.html) to observe the public state. This is a regression plan; a table entry is not evidence that a test ran in the latest browser deployment. Record browser/version, input modality, viewport, exact source commit, expected and observed state, and any failure. Consult the [API](API.md), [types](types.d.ts), and [mechanism notes](MAKING-OF.md).

## Existing machine-readable contract

The committed [contract fixture](fixtures/contract.json) covers programmatic normalization and reset without fabricating user events. Named form JSON lower/upper; native reset restores initially connected values under current lattice. Fixture lower90→75/75, inverted pair80/15→15/80, reset25/75.

## Interaction cases

| Case | Operation | Expected observable evidence |
| --- | --- | --- |
| Crossing | Start 25/75 then lower90 | lower/upper75/75; zero width band and FormData exact JSON. |
| Inverted pair | Set value {lower:80,upper:15} | 15/80 actual; silent programmatic assignment. |
| Native range operation | Tab each separately, use arrows/Home/End and pointer | Only active endpoint changes within opposite bound; actual input/change. |
| Lattice and reset | Choose a raw max not aligned to step, exercise disabled fieldset and reset | Last reachable detent effective; disabled values omitted; initial endpoints restored within current lattice. |
| Motion | Reduce motion and move each jaw | Same interval, readout and form; no dependence on interpolation. |

## Cross-cutting checks

Tab reaches each native range separately. Arrow, Home and End act within the constrained interval. The width band represents actual endpoint separation and visible labels distinguish both jaws; reduced motion removes tween only. Verify actual event count and data shape separately from state assignment: Native range input/change emits composed bubbling {value:{lower,upper}} only for user changes; programmatic writes silent. Pointer/native range movement and keyboard steps operate identical interval state. Attach a listener before keyboard/pointer tests. Test two differently initialized instances together to verify isolation. Compare at 320px and larger desktop viewport; focus indicators, labels, actual controls, and status must remain available. Repeat with reduced-motion preference; no loss of functionality. Test native fieldset/reset only when form association is documented; no form submission for display/command/disclosure elements. Inspect console errors and unexpected network activity; verify browser-native behavior with the exact runtime and preserve relevant screenshots using fictional data only.

## Trust and status

A local modeled interval is not calibrated dimensional measurement; validate allowed ranges in host. Store results with exact source revision and real observations. Tests establish the behavior exercised, not universal assistive technology certification, actual equipment functionality, package publication or a security guarantee. Keep static source checks, browser regression, hosted deployment and public registry status separate.
