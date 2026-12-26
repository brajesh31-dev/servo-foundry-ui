# Optic Gantry: native public API

[Live independent preview](https://brajesh31-dev.github.io/servo-foundry-ui/optic-gantry/) · [Original source](optic-gantry.js) · [Component demo](index.html)

## Embed a named instance

The actual original classic script registers `rf-optic` once and contains its scoped stylesheet and vector geometry. It needs browser custom elements, not a framework or runtime dependency. Copy the module into a served app; the source demo and `examples/consumer.html` are development examples, not required runtime assets.

```html
<script src="optic-gantry.js" defer></script>
<rf-optic name="position" value="32"></rf-optic>
```

## State and normalization

`value` reads numeric integer 0–100 via Number, Math.round and clamp; missing attribute reads 0, invalid attribute reads 0. Property setter uses current value as fallback for nonnumeric or nonfinite assignment, and reflects normalized numeric string. Native range has fixed min0/max100/step1; no configurable min/max/step public properties. `disabled` reflects own attribute or form-disabled state.

```js
await customElements.whenDefined('rf-optic');
const el = document.querySelector('rf-optic');
el.value = 64.8;
console.assert(el.value === 65);
el.value = 999;
console.assert(el.value === 100);
```

## Event contract

Native range input and change are stopped inside shadow and redistributed as bubbling composed CustomEvents with `{value:number}`. Range interaction previews on input and commits on native change; programmatic property/attribute assignments do not emit them.

## Native form and lifecycle

Named form submits normalized integer decimal string, or omitted when disabled. `reset()` and native reset restore latest connected value. Reconnection establishes a new reset baseline. No dedicated state-restoration callback; do not promise browser history restoration beyond implemented behavior.

## Accessible mechanism

Native range labelled Optic calibration; Arrow keys, Home and End work without dragging. Dashed focus-visible outline remains. The scan highlight is ornamental during active native input, not a separate signal. Reduced motion removes decorative interpolation. Original 500×245 SVG uses stationary threaded horizontal guide, stops, dual rails and engraved 0..100 ticks. The moving head transform is translate((value−50)×3.36,0): x−168/0/+168 at 0/50/100; it carries lamp, scan triangle and lens. Native range is absolutely positioned left12%, width76%, top43%, height29%; invisible native thumb and track retain input semantics. Output shows exact integer percent.

## Consumer boundary

The original browser-local mechanism represents sample state only. Never infer equipment motion, repair, authorization or authenticated measurement from a UI value. Host code owns actual validation, persistence and actions. Do not insert private application data into demos. The private original development manifest is not a public registry claim; published scope/version/contents must be verified independently. See [collection security policy](../SECURITY.md) for reporting and [component README](README.md) for local source use.
