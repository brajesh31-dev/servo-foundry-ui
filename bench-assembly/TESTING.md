# Bench Assembly verification guide

## Verification entry points

Serve the source checkout under HTTP; open [the original component demo](index.html) and [independent consumer](examples/consumer.html). Check exact [public API](API.md), [typed interface](types.d.ts), [mechanism notes](MAKING-OF.md). The existing repository's `tools/test-controls.cjs` covers the actual first four gallery mechanisms at 1280, 390, and 320 pixel viewports; its latest outcome must be checked in the exact hosted workflow. The [contract fixture](fixtures/contract.json) is consumed by the existing `tools/test-contract-fixtures.cjs` and tests initial/readback state, normalization, relevant native form values and absence of programmatic events at desktop and narrow viewport. A listed case is not a claim it was just run.

## Regression matrix

| Case | Operation | Expected observable result |
| --- | --- | --- |
| Boundary stages | Set 0,24,25,49,50,74,75,99,100 | Ready count0,0,1,1,2,2,3,3,4 and status label follows exact thresholds. |
| Reverse | Set100 then25 then0 | Only first stage ready at25; none at0; actual lamps and bar reverse. |
| Normalization | Set74.6, 999, −10, NaN | 75,100,0,last valid0. |
| No user events | Change properties repeatedly, register input/change handlers | No emitted user events or automatic completion. |
| Form boundary | Embed with name, construct FormData then native form.reset() | No entry; native form reset does not change component; explicit reset() sets0. |
| Accessibility and motion | Inspect progressbar numeric aria, textual percentage, reduced motion and narrow viewport | Actual current value reported and exact stage geometry; no interactive fake focus target. |

## Fixture-specific boundaries

Display only, no native FormData entry even with name; no native formResetCallback. Use reset() explicitly to set 0. Initial value can be set programmatically or via attribute. Read actual properties and event payloads rather than inferring state from animation. No input/change or completion event is implemented. Host assigns application-owned progress and may observe its own state; artwork does not manufacture work or announce a successful remote action. Record browser version, viewport, exact source commit, event counts and observed results; report failures separately from untested cases. Use two independently initialized instances in one consumer and verify neither can accidentally mutate the other. Check focus or read-only semantics, local text and effective disabled state where applicable. The underlying component is fictional, not equipment certification.

## Reduced motion and visual review

Native semantic div role=progressbar labelled Sample robot assembly with min0/max100/current aria-valuenow and text. No focusable fake button; host-owned demo buttons have independent semantics. Reduced motion suppresses interpolation but exact threshold state retained. Fixed original 500×245 vector fixture, body and platform stationary. Four original groups use data-stage25 feet/base,50 left arm,75 right arm,100 head; each becomes ready at or above threshold, while corresponding lamp changes. Progress bar width =264×value/100. Status strings: zero AWAITING WORK, 1–24 POSITIONING BASE,25–49 ATTACHING LEFT ARM,50–74 ATTACHING RIGHT ARM,75–99 CALIBRATING OPTICS,100 ASSEMBLY COMPLETE. Decreasing value reverses ready states. Check 320px with reduced motion emulated as well as desktop. Do not require a particular animation-frame count; inspect final pose and actual numeric or Boolean state. Check console and overflow; do not use real private application data. Actual hosted workflow, not this guide, establishes latest test/deployment outcome.
