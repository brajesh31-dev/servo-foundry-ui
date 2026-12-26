# Iris Coupler verification guide

## Verification entry points

Serve the source checkout under HTTP; open [the original component demo](index.html) and [independent consumer](examples/consumer.html). Check exact [public API](API.md), [typed interface](types.d.ts), [mechanism notes](MAKING-OF.md). The existing repository's `tools/test-controls.cjs` covers the actual first four gallery mechanisms at 1280, 390, and 320 pixel viewports; its latest outcome must be checked in the exact hosted workflow. The [contract fixture](fixtures/contract.json) is consumed by the existing `tools/test-contract-fixtures.cjs` and tests initial/readback state, normalization, relevant native form values and absence of programmatic events at desktop and narrow viewport. A listed case is not a claim it was just run.

## Regression matrix

| Case | Operation | Expected observable result |
| --- | --- | --- |
| Native action | Click switch then Tab/Space/Enter | Toggle overall state each accepted activation; input then change each with correct boolean. |
| Form and reset | Start checked, set false and read named FormData; reset | Unchecked omitted; reset restores on; no caller events. |
| Boolean presence | Use checked="false" attribute then set checked=false | Attribute presence true; property false removes attribute. |
| Disabled fieldset | Disable ancestor fieldset and attempt activation | Native switch disabled, FormData omitted; prior state retained. |
| Reconnect | Change value, detach/reinsert, then change and reset | Reset restores most recent connected baseline, not original first connection. |
| Original geometry | Inspect checked state and final jaw/rotor pose, reduced motion | Visual pose corresponds to actual aria-checked and text; no extra state. |

## Fixture-specific boundaries

A named enabled engaged control contributes `on`; released contributes no value, not false or off. Native reset and reset() restore the value captured on the most recent connectedCallback. Removing and reconnecting can change that baseline. No dedicated formStateRestoreCallback is implemented. Keep native fieldset behavior rather than simulating disabled styling. Read actual properties and event payloads rather than inferring state from animation. Native switch button click, Space or Enter toggles each actual activation. The runtime dispatches bubbling, composed `input` followed by `change`, both detail `{value:boolean}`. Caller property changes, disabled changes and resets are silent. Record browser version, viewport, exact source commit, event counts and observed results; report failures separately from untested cases. Use two independently initialized instances in one consumer and verify neither can accidentally mutate the other. Check focus or read-only semantics, local text and effective disabled state where applicable. The underlying component is fictional, not equipment certification.

## Reduced motion and visual review

Native button role=switch, aria-label Coupler engagement, aria-checked mirrors Boolean, focus-visible outline and textual ON/OFF/readout. Check the label alone without color or artwork. Reduced motion disables interpolation and keeps the final state. A 500×245 original SVG plate frames the rotor at (250,123). Checked selects the `.on` button state; horizontal jaws translate 21px inward, vertical jaws 18px inward, rotor rotates45°, contact lights and pin shifts −4px. Distinct metal gradients and screws remain stationary; the whole native switch hit target operates the actual setting. Check 320px with reduced motion emulated as well as desktop. Do not require a particular animation-frame count; inspect final pose and actual numeric or Boolean state. Check console and overflow; do not use real private application data. Actual hosted workflow, not this guide, establishes latest test/deployment outcome.

## Native reset reporting order

The reset event is dispatched before the form's default reset action and associated custom-element reset callbacks finish. A consumer that reads FormData synchronously inside that event, or in a microtask queued by a browser-generated event, can display the pre-reset selection even when the mechanism correctly resets. Defer the read to a later task, as the [independent consumer](examples/consumer.html) does. The same distinction applies to [Optic Gantry](../optic-gantry/examples/consumer.html) and [Tool Dock](../tool-dock/examples/consumer.html).

The original-consumer browser regression first asserts both actual element properties and the form's native post-reset entries, then independently checks the displayed report. An outdated report is a consumer bug, not grounds to change an otherwise correct runtime or to skip a state assertion. Check the actual hosted workflow after a correction; do not claim that a source-only change has deployed.

