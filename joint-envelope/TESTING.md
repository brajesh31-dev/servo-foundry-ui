# Joint Envelope verification

## Historical evidence and scope

The registry identifies commit `6dc222816c688dffc14d80db5a5f397376e1f65c` and [Pages run 51834226986](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51834226986) as earlier source-preview evidence for 34 controls at 1280, 390 and 320 pixels. The new declaration, documentation and consumer example are not included in that historical check.

The existing [tenth browser suite](../tools/test-tenth-controls.cjs) verified the initial −45/45 pair, actual native lower ArrowRight, upper Home clamping at lower, empty sector for equality, reversed pair sorted to −135/135 with large-arc flag, reset, and actual radial pointer movement from −45° to −15° using the SVG screen transformation. It observed drag class cleanup, checked both crossing directions, disabled native range and actual form JSON/reset/fieldset exclusion, and asserted zero gallery page errors/overflow across the three widths.

## Regression matrix

| Action | Expected result |
| --- | --- |
| Initial lower −45, upper 45 | Pair exact, both handles at distinct radii, sector spans 90°. |
| Native lower ArrowRight, step5 | Pair −40/45; upper unchanged. |
| Upper Home (below lower) | Pair −40/−40, empty sector path, both accessible ranges remain valid. |
| Pair assigned {lower:135,upper:-135} | Sorted −135/135; 270° arc and large-arc flag. |
| Direct lower handle drag from −45 to −15 | Actual lower −15, upper 45; input changes and one final commit. |
| Crossing angular wrap | Small incremental movement, not an artificial 360° jump. |
| Pointer cancellation or lost capture | Initial pair restored; rollback input if changed; no pointer change commit. |
| Disable during pointer gesture | Cancel silently and disable native ranges; no accidental user change. |
| Unsupported step value 7 | Effective step5; normalized pair still stays on lattice. |
| Programmatic single endpoint / both endpoints | Single clamped against other, reversed pair sorted; no fake user input/change. |
| Native form reset / state restore / fieldset | Initial normalized pair restored, JSON string exact, disabled omitted. |

Open the [consumer example](examples/consumer.html) and use the native keyboard ranges as well as the physical handle. Collapse interval to equality, restore full abstract range via the explicit programmatic button, compare live preview and committed output, then read actual FormData. Test independent instances, reduced motion, visible focus and 320/390px widths. Inspect exact retained pair and derived SVG path, with tolerances for floating-point coordinate values, and avoid assumptions based on one transient animation frame.

This is intentionally a generic fictional angle interval. The tests concern local DOM state and abstract geometry only, never a machine or equipment operation.
