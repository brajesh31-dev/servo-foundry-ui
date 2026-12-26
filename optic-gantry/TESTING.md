# Optic Gantry verification guide

## Verification entry points

Serve the source checkout under HTTP; open [the original component demo](index.html) and [independent consumer](examples/consumer.html). Check exact [public API](API.md), [typed interface](types.d.ts), [mechanism notes](MAKING-OF.md). The existing repository's `tools/test-controls.cjs` covers the actual first four gallery mechanisms at 1280, 390, and 320 pixel viewports; its latest outcome must be checked in the exact hosted workflow. The [contract fixture](fixtures/contract.json) is consumed by the existing `tools/test-contract-fixtures.cjs` and tests initial/readback state, normalization, relevant native form values and absence of programmatic events at desktop and narrow viewport. A listed case is not a claim it was just run.

## Regression matrix

| Case | Operation | Expected observable result |
| --- | --- | --- |
| Numeric normalization | Set 64.8, then 999 then negative then NaN | 65,100,0, preserve last valid property reading. |
| Native keyboard | Focus range and use End, Home, ArrowRight | Values 100,0,1; native input/change detail matches current integer. |
| Pointer | Move range at several positions | Actual integer follows native value; carriage final transform matches formula. |
| Native form | Initial32, change to55, FormData, disabled fieldset, reset | 55 string, disabled omitted, reset32. |
| Reconnect | Change value, detach/reinsert, modify and reset | Latest connection snapshot restored. |
| Motion/access | At 0/50/100 and narrow width check range focus and scan | Correct visible readout and x−168/0/+168; reduced motion functional. |

## Fixture-specific boundaries

Named form submits normalized integer decimal string, or omitted when disabled. `reset()` and native reset restore latest connected value. Reconnection establishes a new reset baseline. No dedicated state-restoration callback; do not promise browser history restoration beyond implemented behavior. Read actual properties and event payloads rather than inferring state from animation. Native range input and change are stopped inside shadow and redistributed as bubbling composed CustomEvents with `{value:number}`. Range interaction previews on input and commits on native change; programmatic property/attribute assignments do not emit them. Record browser version, viewport, exact source commit, event counts and observed results; report failures separately from untested cases. Use two independently initialized instances in one consumer and verify neither can accidentally mutate the other. Check focus or read-only semantics, local text and effective disabled state where applicable. The underlying component is fictional, not equipment certification.

## Reduced motion and visual review

Native range labelled Optic calibration; Arrow keys, Home and End work without dragging. Dashed focus-visible outline remains. The scan highlight is ornamental during active native input, not a separate signal. Reduced motion removes decorative interpolation. Original 500×245 SVG uses stationary threaded horizontal guide, stops, dual rails and engraved 0..100 ticks. The moving head transform is translate((value−50)×3.36,0): x−168/0/+168 at 0/50/100; it carries lamp, scan triangle and lens. Native range is absolutely positioned left12%, width76%, top43%, height29%; invisible native thumb and track retain input semantics. Output shows exact integer percent. Check 320px with reduced motion emulated as well as desktop. Do not require a particular animation-frame count; inspect final pose and actual numeric or Boolean state. Check console and overflow; do not use real private application data. Actual hosted workflow, not this guide, establishes latest test/deployment outcome.
