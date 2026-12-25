# Tool Rack Gauge verification

## Historical source evidence

The registry records `3157203e72f0fcc4b2d9de672510895f6ce91611` and [Pages run 51839056926](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51839056926) as historical source-preview evidence for 43 controls at 1280, 390 and 320px. The new developer files require independent compiler/browser verification.

The [thirteenth browser suite](../tools/test-thirteenth-controls.cjs) verifies an actual native initial rating3 and three filled flags, selects 5, uses native ArrowLeft to choose 4, then chooses explicit zero. It checks exactly one checked radio, cumulative positive flags and the exact six ordered input/change events. It tests maximum shrink to three (four radios including zero), native disabled/reset behavior, actual FormData including zero and disabled fieldset omission. The gallery test checks no horizontal overflow or page errors at all three widths.

## Regression matrix

| Situation | Assert |
| --- | --- |
| Default/explicit zero | Exactly one zero radio checked; zero positive filled bays; form contributes "0". |
| Value3 with max5 | 6 radios, radio3 checked, exactly 3 data-filled flags, readable 3/5. |
| Pointer/native arrow choice | Actual new integer; one input then change; positive prefix matches. |
| Reselect current radio | No fabricated commit. |
| Set invalid/nonfinite value or beyond max | Invalid→0, finite rounding/clamp. |
| Reduce max from5 to3 with value5 | Value3, four radios; preserve valid focus; no user events. |
| Restore previous maximum without rewriting raw value | Exposure may expand to raw stored rating; explicit current-value assignment prunes if desired. |
| Two simultaneous groups | Each shadow-root radio group remains independent. |
| Disabled host/fieldset | Actual radios disabled, no edit, named field omitted from FormData. |
| Form reset | First connected normalized score under current max; programmatic reset emits no user events. |

Open the new [consumer example](examples/consumer.html) from its served folder. Read initial scores, choose zero for the first group, use arrows to change the second, read real FormData, disable second fieldset and verify omission. Enable and reset. The example reads state in a next task after the native default reset action, rather than reporting pre-reset values.

Test at 320px and 390px with actual focus and reduced motion. Check no overflow, uncaught page errors or external requests. Compare retained numeric value and checked/filled states rather than inferring semantics from color or motion. If checking visual transitions, await settlement or use reduced motion.
