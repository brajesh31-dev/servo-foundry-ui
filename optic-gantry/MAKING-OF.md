# Making of Optic Gantry

## Mechanism as state, not decoration

Original 500×245 SVG uses stationary threaded horizontal guide, stops, dual rails and engraved 0..100 ticks. The moving head transform is translate((value−50)×3.36,0): x−168/0/+168 at 0/50/100; it carries lamp, scan triangle and lens. Native range is absolutely positioned left12%, width76%, top43%, height29%; invisible native thumb and track retain input semantics. Output shows exact integer percent.

The original vector layers and CSS are in the self-contained [runtime](optic-gantry.js). No downloaded artwork or external dependency is needed. Original geometry, materials and artwork are retained unchanged. The [API guide](API.md) explains the real state model: `value` reads numeric integer 0–100 via Number, Math.round and clamp; missing attribute reads 0, invalid attribute reads 0. Property setter uses current value as fallback for nonnumeric or nonfinite assignment, and reflects normalized numeric string. Native range has fixed min0/max100/step1; no configurable min/max/step public properties. `disabled` reflects own attribute or form-disabled state.

## Choreography and semantic ownership

Native range labelled Optic calibration; Arrow keys, Home and End work without dragging. Dashed focus-visible outline remains. The scan highlight is ornamental during active native input, not a separate signal. Reduced motion removes decorative interpolation.

Native range input and change are stopped inside shadow and redistributed as bubbling composed CustomEvents with `{value:number}`. Range interaction previews on input and commits on native change; programmatic property/attribute assignments do not emit them.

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

The form and events are conditional on the actual runtime contract, not implied merely by the shared drawing style. Named form submits normalized integer decimal string, or omitted when disabled. `reset()` and native reset restore latest connected value. Reconnection establishes a new reset baseline. No dedicated state-restoration callback; do not promise browser history restoration beyond implemented behavior.

## Maintenance and verification

Preserve exact original script and geometry. Review any future proposed change separately; do not rewrite the component to fit a documentation expectation. The [fixture](fixtures/contract.json) checks normalization and snapshots; the [verification plan](TESTING.md) includes physical drawing, native state and multiple independent instances. This file does not claim a test passed merely because it is described. No actual hardware, physical repair, remote data or device control is involved.
