# Calibration Comparator verification

## Historical source evidence

Registry source evidence is `3157203e72f0fcc4b2d9de672510895f6ce91611` and [Pages run 51839056926](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51839056926), earlier hosted 43-control preview at 1280, 390 and 320px. It does not cover the new supplemental declaration, docs or consumer example.

The [thirteenth browser suite](../tools/test-thirteenth-controls.cjs) checked actual default pair35/60, difference25 and both SVG column heights under range −20..120. It filled native A=65 then Tab (B unchanged, delta−5), filled native B=65 then Tab (delta0 and centered pointer). It compared the exact event sequence, tested min3/max18/step4 producing effective max15 and normalized A15/B3, native disabled/reset and actual FormData with fieldset omission, and verified gallery overflow/page errors at all three widths.

## Regression matrix

| Interaction or configuration | Assert |
| --- | --- |
| Default min−20/max120, A35/B60 | Actual pair, +25 delta; column heights 110×55/140 and 110×80/140; derived positive pointer. |
| Native A edit 65 | B remains60; delta−5; one changed input then commit. |
| Native B edit 65 | A remains65; delta0; pointer centered. |
| Change A below/above B | Independent values, sign follows exact arithmetic, no enforced ordering. |
| Native invalid intermediate/blank | Invalid intermediate not committed; nonempty native change snaps, blank blur restores retained number. |
| min3/max18/step4 | Effective max15; any A/B input snaps/clamps onto 3,7,11,15. |
| Degenerate bounds | Both samples normalize to one value; exact zero delta and no divide-by-zero geometry. |
| Programmatic pair partial / full assignment | One endpoint preserved when omitted; no synthetic user events. |
| Disabled host/fieldset | Native inputs disabled; named value omitted. |
| Native reset/state restore | Initial pair normalized under current constraints, delta derived from restored pair. |
| Multiple instances | Independent pair, event and form state. |

Open the [consumer example](examples/consumer.html), use the actual native number inputs and commit with Tab. Observe independent A/B and signed delta, then read real FormData. Invoke the explicit “Swap samples” application button; since this is a property assignment the consumer explicitly refreshes the readout instead of expecting a change event. Reset uses a next task after native default, not a premature read.

Test keyboard, pointer/numeric entry, 320/390 widths and reduced motion. Compare computed SVG bar heights using small numerical tolerances and actual final pointer transform; avoid brittle tests of intermediate transition frames. Assert no page errors, overflow, real equipment action or external request.
