# Optical Tray verification matrix

## Scope and setup

Verify the actual reusable script, not a screenshot. Serve the checkout over HTTP and open the [independent demo](index.html), then use [consumer integration](examples/consumer.html) to observe the public state. This is a regression plan; a table entry is not evidence that a test ran in the latest browser deployment. Record browser/version, input modality, viewport, exact source commit, expected and observed state, and any failure. Consult the [API](API.md), [types](types.d.ts), and [mechanism notes](MAKING-OF.md).

## Existing machine-readable contract

The committed [contract fixture](fixtures/contract.json) covers programmatic normalization and reset without fabricating user events. Not form-associated; own File reference does not populate native input files on property assignment. reset restores initial file only if constraints allow. Fixture normalizes maxBytes -5→0, 2e9→1e9, maintains empty state.

## Interaction cases

| Case | Operation | Expected observable evidence |
| --- | --- | --- |
| Actual File identity | Assign a harmless generated File with matching .txt and size within cap | Exact reference selected, metadata shown; native input files not populated by caller setter. |
| Real user operation | Use native file chooser with harmless fixture, then one-file DataTransfer drop and remove | Actual identity, source picker/drop/remove, one input/change per successful change; removal restores picker focus. |
| Invalid replacement | Select valid .txt, attempt mismatched type, oversize and multiple-file drop | Previous valid reference preserved; visible explanation, no new commit. |
| Constraints | Lower maxBytes below current file, change accept; normalize -5 and 2e9 | Incompatible current file cleared silently; max clamps0..1e9. |
| Privacy/disabled/reset | Disable interaction, test reset and literal filename | No byte reading, upload, path disclosure or HTML interpretation; restore initial only if allowed. |

## Cross-cutting checks

Use native keyboard-focusable file input or one-file DataTransfer drop; multiple files rejected. Selecting seats carrier and closes clamps, removal restores focus to picker; text reports file metadata. Verify actual event count and data shape separately from state assignment: Successful picker/drop/remove emits composed bubbling input/change detail {file,name,size,type,source}, source picker/drop/remove. No event for invalid replacement or caller assignment. Attach a listener before keyboard/pointer tests. Test two differently initialized instances together to verify isolation. Compare at 320px and larger desktop viewport; focus indicators, labels, actual controls, and status must remain available. Repeat with reduced-motion preference; no loss of functionality. Test native fieldset/reset only when form association is documented; no form submission for display/command/disclosure elements. Inspect console errors and unexpected network activity; verify browser-native behavior with the exact runtime and preserve relevant screenshots using fictional data only.

## Trust and status

File metadata constraints are not malware/content validation. Do not transfer private files in examples; host owns any explicit read/upload. Store results with exact source revision and real observations. Tests establish the behavior exercised, not universal assistive technology certification, actual equipment functionality, package publication or a security guarantee. Keep static source checks, browser regression, hosted deployment and public registry status separate.
