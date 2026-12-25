# Precision Split verification

## Earlier source evidence

The registry identifies commit `3157203e72f0fcc4b2d9de672510895f6ce91611` and [Pages run 51839056926](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51839056926) as historical 43-control preview evidence at 1280, 390 and 320px. These new declaration, API, making-of, testing guide and consumer example require independent compiler/browser checks.

The [fourteenth browser suite](../tools/test-fourteenth-controls.cjs) verified the actual initial 35/65 pair and widthA140. A native A ArrowRight moved 40/60, then B ArrowRight returned 35/65. A End set 100/0, widthA400 and divider x450. It compares six exact input/change payloads including total. It also checks total101/step7 fallback1, A-authoritative conflicting pair and B=0 inverse assignment, disabled sliders, reset, exact FormData/fieldset exclusion and gallery overflow/page errors.

## Regression matrix

| Case | Assert |
| --- | --- |
| total100 step5 A35 | Exact retained 35/65, widthA140, widthB260, divider190. |
| A native ArrowRight | Pair 40/60, complementary B and its actual native value follow A. |
| B native ArrowRight | B rises and A decreases by same step; sum unchanged. |
| End/Home on either axis | Full/empty complementary pair, divider bounded at x50 or x450. |
| total101 step7 | Effective step1; both allocations still sum101. |
| Assign {a:23,b:90} | A authoritative; B derived from total, not raw 90. |
| Assign {b:0} | A equals total. |
| Assign invalid/nonfinite/in-range fractional | Normalize allocation fallback/round/snap and preserve total. |
| Total shrink and later expansion | Current values always valid; raw A can reappear after expansion unless normalized A explicitly reassigned. |
| Native form reset/state restore/fieldset disable | First connected A normalized under current config; actual JSON pair; disabled omission. |
| Programmatic writes or unchanged commitment | No fabricated input/change; independent instances unaffected. |

Open the new [consumer example](examples/consumer.html). Use both native sliders, inspect input/commit and actual FormData, choose the local half-allocation command (silent property assignment), then reset. Reset output is sampled in a next task after native default. Compare exact numeric sum and SVG widths, allowing a tiny floating-point tolerance for non-divisible geometric lengths.

Test keyboard, pointer gestures, focus-visible, disabled state, two instances, 320/390px widths, wrapping and reduced motion. Assert no external request, actual resource activity, overflow or uncaught page errors.
