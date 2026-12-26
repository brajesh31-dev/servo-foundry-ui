# Iris Coupler: native public API

[Live independent preview](https://brajesh31-dev.github.io/servo-foundry-ui/iris-coupler/) · [Original source](iris-coupler.js) · [Component demo](index.html)

## Embed a named instance

The actual original classic script registers `rf-coupler` once and contains its scoped stylesheet and vector geometry. It needs browser custom elements, not a framework or runtime dependency. Copy the module into a served app; the source demo and `examples/consumer.html` are development examples, not required runtime assets.

```html
<script src="iris-coupler.js" defer></script>
<rf-coupler name="coupler" checked></rf-coupler>
```

## State and normalization

`checked` is an HTML Boolean attribute: presence means engaged, including checked="false". `checked` and `value` properties are Boolean aliases; either setter uses Boolean coercion and reflects checked. `disabled` reflects attribute or inherited form-disabled state. Setting disabled false removes the host attribute, but an ancestor fieldset may still disable it.

```js
await customElements.whenDefined('rf-coupler');
const el = document.querySelector('rf-coupler');
el.checked = false;
console.assert(el.value === false);
el.value = true;
console.assert(el.hasAttribute('checked'));
```

## Event contract

Native switch button click, Space or Enter toggles each actual activation. The runtime dispatches bubbling, composed `input` followed by `change`, both detail `{value:boolean}`. Caller property changes, disabled changes and resets are silent.

## Native form and lifecycle

A named enabled engaged control contributes `on`; released contributes no value, not false or off. Native reset and reset() restore the value captured on the most recent connectedCallback. Removing and reconnecting can change that baseline. No dedicated formStateRestoreCallback is implemented. Keep native fieldset behavior rather than simulating disabled styling.

## Accessible mechanism

Native button role=switch, aria-label Coupler engagement, aria-checked mirrors Boolean, focus-visible outline and textual ON/OFF/readout. Check the label alone without color or artwork. Reduced motion disables interpolation and keeps the final state. A 500×245 original SVG plate frames the rotor at (250,123). Checked selects the `.on` button state; horizontal jaws translate 21px inward, vertical jaws 18px inward, rotor rotates45°, contact lights and pin shifts −4px. Distinct metal gradients and screws remain stationary; the whole native switch hit target operates the actual setting.

## Consumer boundary

The original browser-local mechanism represents sample state only. Never infer equipment motion, repair, authorization or authenticated measurement from a UI value. Host code owns actual validation, persistence and actions. Do not insert private application data into demos. The private original development manifest is not a public registry claim; published scope/version/contents must be verified independently. See [collection security policy](../SECURITY.md) for reporting and [component README](README.md) for local source use.
