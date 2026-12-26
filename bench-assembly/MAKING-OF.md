# Making of Bench Assembly

## Mechanism as state, not decoration

Fixed original 500×245 vector fixture, body and platform stationary. Four original groups use data-stage25 feet/base,50 left arm,75 right arm,100 head; each becomes ready at or above threshold, while corresponding lamp changes. Progress bar width =264×value/100. Status strings: zero AWAITING WORK, 1–24 POSITIONING BASE,25–49 ATTACHING LEFT ARM,50–74 ATTACHING RIGHT ARM,75–99 CALIBRATING OPTICS,100 ASSEMBLY COMPLETE. Decreasing value reverses ready states.

The original vector layers and CSS are in the self-contained [runtime](bench-assembly.js). No downloaded artwork or external dependency is needed. Original geometry, materials and artwork are retained unchanged. The [API guide](API.md) explains the real state model: `value` normalized to integer 0–100; missing/invalid attribute yields 0, property setter invalid uses current number as fallback. Only value observed. This element exposes no public disabled property or editable control and does not have native form association. `reset()` always sets zero regardless of initial connected value.

## Choreography and semantic ownership

Native semantic div role=progressbar labelled Sample robot assembly with min0/max100/current aria-valuenow and text. No focusable fake button; host-owned demo buttons have independent semantics. Reduced motion suppresses interpolation but exact threshold state retained.

No input/change or completion event is implemented. Host assigns application-owned progress and may observe its own state; artwork does not manufacture work or announce a successful remote action.

The browser element owns only a fictional local model. Visual transition cannot be treated as evidence that an external action completed. Applying reduced motion changes the tween, never the final model or submitted value. Native interaction and accessible semantics must survive host styling.

## State flow

```mermaid
flowchart LR
  A[Application or native input] --> B[Normalized local value]
  B --> C[Original vector geometry]
  B --> D[Accessible value and text]
  B --> E[Native form where supported]
  B --> F[Actual user events where implemented]
```

The form and events are conditional on the actual runtime contract, not implied merely by the shared drawing style. Display only, no native FormData entry even with name; no native formResetCallback. Use reset() explicitly to set 0. Initial value can be set programmatically or via attribute.

## Maintenance and verification

Preserve exact original script and geometry. Review any future proposed change separately; do not rewrite the component to fit a documentation expectation. The [fixture](fixtures/contract.json) checks normalization and snapshots; the [verification plan](TESTING.md) includes physical drawing, native state and multiple independent instances. This file does not claim a test passed merely because it is described. No actual hardware, physical repair, remote data or device control is involved.
