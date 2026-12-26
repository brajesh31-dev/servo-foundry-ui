# Joint Envelope: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/joint-envelope/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](joint-envelope.js) · [Test guide](TESTING.md)

## Control model

Abstract ordered angle interval visualized as a real sector and two independent radial handles, not a physical joint restriction.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-joint-envelope`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="joint-envelope.js" defer></script>
<rf-joint-envelope name="angles" lower="-30" upper="30" step="5"></rf-joint-envelope>
```

## Public state and normalization

lower/upper and partial value object in −135..135, step integer1..30 divisor270 otherwise5. Single endpoint clamps against opposite; pair sorts inverted values, values snap to lattice. disabled includes fieldset.

```js
await customElements.whenDefined('rf-joint-envelope');
const el = document.querySelector('rf-joint-envelope');
el.lower = 90; // 30
el.value = {lower:90,upper:-90};
console.log(el.value); // {-90,90} endpoints
```

## User events and commitment

Actual changed drag or native range emits composed input {value}; successful release emits change once. Cancel restores prior interval, no committed change; caller writes silent.

## Native input, accessible feedback and motion

Independent radial handles at different radii allow equal endpoints, angular wrap and pointer capture; separate native range controls support keyboard and accessible text. Zero-width sector meaningfully represents equal endpoints. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Named JSON lower/upper, restore/reset to initial normalized under current step. Fixture crossing clamps equality30, reverse pair→-90/90, reset-30/30. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Generic fictional angles only, not a safety envelope, real equipment calibration or physical control. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
