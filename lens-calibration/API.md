# Lens Calibration: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/lens-calibration/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](lens-calibration.js) · [Test guide](TESTING.md)

## Control model

Original same-coordinate SVG split comparison: clip left aligned vs right offset specimen. The numeric value is actual split position, not calibrated optic.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-lens-calibration`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="lens-calibration.js" defer></script>
<rf-lens-calibration name="split" value="40" step="5"></rf-lens-calibration>
```

## Public state and normalization

value 0–100 calibrated-left percentage; step positive integer divisor of100 otherwise1, optional label; disabled includes fieldset. Snap to step and clamp.

```js
await customElements.whenDefined('rf-lens-calibration');
const el = document.querySelector('rf-lens-calibration');
el.value = 43; // 45
el.step = 7; // effective step 1
el.value = 42;
```

## User events and commitment

Native range input/change with composed detail {value}; caller writes silent.

## Native input, accessible feedback and motion

Native range pointer/keyboard; 0/50/100 map clip widths 0/220/440 and complementary text. Actual visible compare handle follows value; reduced motion removes visual interpolation. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Named decimal string, native reset+restore; fixture 43→45, step7→1, reset40. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Original fictional specimens, not physical optical calibration or actual machine adjustment. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
