# Pivot Encoder verification

## Historical evidence and scope

The historical source checkpoint recorded commit `f21494aad3a3b8c9495285d85534925b30ab8e26` and [Pages run 51830418413](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51830418413) as earlier hosted 28-control preview evidence at 1280, 390 and 320 pixels. This historical run predates the additional declarations, consumer example and documentation.

The [next-control browser suite](../tools/test-next-controls.cjs) used an actual increment click, keyboard End and Home, confirmed endpoint buttons disabled and executed a real quarter-turn pointer path from an initial value 12. It asserted that the quarter turn advances to 19–20 (seven/eight detents, allowing sampling), and separately checked non-divisible maximum normalization (min 3, max 18, step 4, value 17 becomes 15). It also checks FormData, native reset, disabled fieldset, programmatic event silence, viewport widths and page errors.

## Regression matrix

| Situation | Expected retained state |
| --- | --- |
| Default 0..24, step1, value12 | Centered pointer, index12, 25 tick positions. |
| Next click, End, Home | 13, 24, 0; endpoint button specific disable, accessible values equal actual. |
| min3/max18/step4, value17 | Effective max15, value15, four tick positions, number input max15. |
| Degenerate min=max or step larger than span | One detent; both step buttons disabled and no rotary gesture. |
| Pointer quarter turn | Genuine bounded movement; default 12 begins near 19–20 after quarter turn, no overshoot beyond max. |
| Crossing ±180°, or moving near center | No spurious full turn; center unstable samples ignored. |
| Escape, pointercancel, lost capture | Restore pre-gesture index; no change commit, rollback input only if appropriate. |
| Native number typed then committed | Normalize/snap actual value; one committed change if final differs from edit start. |
| Clear number and blur | Restore current retained value, no false new commit. |
| Programmatic min/max/step/value | Model updates and visuals/ARIA synchronize silently; no synthetic input/change. |
| Form reset and disabled fieldset | First connected index normalized under current constraints; omitted when disabled. |
| Dense range | Numeric exact, tick positions capped at 73 and explicit sampled label. |

Open the [consumer example](examples/consumer.html) from the served component folder. Its requested maximum 18 has effective maximum 15. Test buttons until either end, type 17 and commit through the native number field, and read FormData. Reset should restore 7. Use rotary focus and PageUp/PageDown, Home/End, and pointer cancellation. Assert actual value, last reachable maximum, correct pointer transform and native field bounds, not only the drawing.

Test independent instances and the 320px/390px layout, keyboard focus and reduced motion. When asserting final visual transforms, wait for transition settlement or prefer reduced motion; avoid checking exact intermediate animation timing. No page errors, overflow or external connection should be introduced.
