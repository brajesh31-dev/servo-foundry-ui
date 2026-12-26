# Pivot Encoder: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/pivot-encoder/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](pivot-encoder.js) · [Test guide](TESTING.md)

## Control model

A bounded rotary detent selector with native number input and previous/next buttons, not a continuous physical sensor.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-pivot-encoder`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="pivot-encoder.js" defer></script>
<rf-pivot-encoder name="index" min="3" max="18" step="4" value="7"></rf-pivot-encoder>
```

## Public state and normalization

min integer clamped −1000..999 default 0; raw max capped −1000..1000 default 24, never below min. step integer 1..1000 default 1. Effective max = min + floor((max-min)/step)*step. value rounds and snaps to anchored lattice.

```js
await customElements.whenDefined('rf-pivot-encoder');
const el = document.querySelector('rf-pivot-encoder');
console.assert(el.max === 15);
el.value = 17; // 15
el.value = -99; // 3
```

## User events and commitment

Detent movement emits input when value changes; release commits change once if changed. Cancellation or Escape restores previous index without committed change. Native number and step controls operate actual bounded value.

## Native input, accessible feedback and motion

Rotate the wheel away from its unstable center; angular deltas are wrapped across ±180°. Arrow keys, PageUp/PageDown, Home/End, native number entry and previous/next buttons work without dragging. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Named form value is decimal integer text; reset to first connected value within current lattice. Fixture min 3/max raw18/step4 gives 3,7,11,15; 17→15, -99→3, reset7. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

The wheel is a model control; do not interpret it as physical position feedback. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
