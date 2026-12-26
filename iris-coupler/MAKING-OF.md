# Making of Iris Coupler

## Mechanism as state, not decoration

A 500×245 original SVG plate frames the rotor at (250,123). Checked selects the `.on` button state; horizontal jaws translate 21px inward, vertical jaws 18px inward, rotor rotates45°, contact lights and pin shifts −4px. Distinct metal gradients and screws remain stationary; the whole native switch hit target operates the actual setting.

The original vector layers and CSS are in the self-contained [runtime](iris-coupler.js). No downloaded artwork or external dependency is needed. Original geometry, materials and artwork are retained unchanged. The [API guide](API.md) explains the real state model: `checked` is an HTML Boolean attribute: presence means engaged, including checked="false". `checked` and `value` properties are Boolean aliases; either setter uses Boolean coercion and reflects checked. `disabled` reflects attribute or inherited form-disabled state. Setting disabled false removes the host attribute, but an ancestor fieldset may still disable it.

## Choreography and semantic ownership

Native button role=switch, aria-label Coupler engagement, aria-checked mirrors Boolean, focus-visible outline and textual ON/OFF/readout. Check the label alone without color or artwork. Reduced motion disables interpolation and keeps the final state.

Native switch button click, Space or Enter toggles each actual activation. The runtime dispatches bubbling, composed `input` followed by `change`, both detail `{value:boolean}`. Caller property changes, disabled changes and resets are silent.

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

The form and events are conditional on the actual runtime contract, not implied merely by the shared drawing style. A named enabled engaged control contributes `on`; released contributes no value, not false or off. Native reset and reset() restore the value captured on the most recent connectedCallback. Removing and reconnecting can change that baseline. No dedicated formStateRestoreCallback is implemented. Keep native fieldset behavior rather than simulating disabled styling.

## Maintenance and verification

Preserve exact original script and geometry. Review any future proposed change separately; do not rewrite the component to fit a documentation expectation. The [fixture](fixtures/contract.json) checks normalization and snapshots; the [verification plan](TESTING.md) includes physical drawing, native state and multiple independent instances. This file does not claim a test passed merely because it is described. No actual hardware, physical repair, remote data or device control is involved.
