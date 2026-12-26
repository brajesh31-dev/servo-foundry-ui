# Torque Limit: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/torque-limit/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](torque-limit.js) · [Test guide](TESTING.md)

## Control model

Local threshold input and separate application-provided reading. Stop position reflects the chosen threshold; comparison marker represents reading without changing it.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-torque-limit`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="torque-limit.js" defer></script>
<rf-torque-limit name="target" min="3" max="18" step="4" value="7" reading="20"></rf-torque-limit>
```

## Public state and normalization

min,max,step integer anchored lattice; effective max last reachable detent. value snaps/clamps threshold. reading separately bounded integer ±1,000,000 independent of range. disabled includes disabled fieldset.

```js
await customElements.whenDefined('rf-torque-limit');
const el = document.querySelector('rf-torque-limit');
el.value = 17; // 15
el.reading = -8;
console.assert(el.value === 15 && el.reading === -8);
```

## User events and commitment

Actual native threshold edit emits bubbling composed input/change {value}; caller reading or threshold assignments silent. Reading equal threshold counts within, strictly greater above.

## Native input, accessible feedback and motion

Native range pointer/Arrow/Home/End; marker clamps to track visually but numeric text retains actual reading. No drag on read-only marker. Status text shows above/within independently of color. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Named field submits selected threshold string only, not reading. reset first connected threshold under current bounds, reading remains unchanged. Fixture 17→15, 9999999 reading→1000000, reset7 leaves reading. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Fictional comparison UI, not physical limiter, emergency action or authenticated calibration. Host validates independent data. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
