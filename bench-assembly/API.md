# Bench Assembly: native public API

[Live independent preview](https://brajesh31-dev.github.io/servo-foundry-ui/bench-assembly/) · [Original source](bench-assembly.js) · [Component demo](index.html)

## Embed a named instance

The actual original classic script registers `rf-assembly` once and contains its scoped stylesheet and vector geometry. It needs browser custom elements, not a framework or runtime dependency. Copy the module into a served app; the source demo and `examples/consumer.html` are development examples, not required runtime assets.

```html
<script src="bench-assembly.js" defer></script>
<rf-assembly value="25"></rf-assembly>
```

## State and normalization

`value` normalized to integer 0–100; missing/invalid attribute yields 0, property setter invalid uses current number as fallback. Only value observed. This element exposes no public disabled property or editable control and does not have native form association. `reset()` always sets zero regardless of initial connected value.

```js
await customElements.whenDefined('rf-assembly');
const el = document.querySelector('rf-assembly');
el.value = 74.6;
console.assert(el.value === 75);
el.reset(); // 0
```

## Event contract

No input/change or completion event is implemented. Host assigns application-owned progress and may observe its own state; artwork does not manufacture work or announce a successful remote action.

## Native form and lifecycle

Display only, no native FormData entry even with name; no native formResetCallback. Use reset() explicitly to set 0. Initial value can be set programmatically or via attribute.

## Accessible mechanism

Native semantic div role=progressbar labelled Sample robot assembly with min0/max100/current aria-valuenow and text. No focusable fake button; host-owned demo buttons have independent semantics. Reduced motion suppresses interpolation but exact threshold state retained. Fixed original 500×245 vector fixture, body and platform stationary. Four original groups use data-stage25 feet/base,50 left arm,75 right arm,100 head; each becomes ready at or above threshold, while corresponding lamp changes. Progress bar width =264×value/100. Status strings: zero AWAITING WORK, 1–24 POSITIONING BASE,25–49 ATTACHING LEFT ARM,50–74 ATTACHING RIGHT ARM,75–99 CALIBRATING OPTICS,100 ASSEMBLY COMPLETE. Decreasing value reverses ready states.

## Consumer boundary

The original browser-local mechanism represents sample state only. Never infer equipment motion, repair, authorization or authenticated measurement from a UI value. Host code owns actual validation, persistence and actions. Do not insert private application data into demos. The private original development manifest is not a public registry claim; published scope/version/contents must be verified independently. See [collection security policy](../SECURITY.md) for reporting and [component README](README.md) for local source use.
