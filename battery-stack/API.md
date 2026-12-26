# Battery Stack: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/battery-stack/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](battery-stack.js) · [Test guide](TESTING.md)

## Control model

Application-owned read-only capacity meter with ten real fractional cell fills. Neither clicking a cell nor the display itself changes the supplied reading.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-battery-stack`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="battery-stack.js" defer></script>
<rf-battery-stack value="65" max="100" low="0.2" label="Sample capacity"></rf-battery-stack>
```

## Public state and normalization

value finite numeric clamped 0..max, default0; max finite 1..1,000,000 default100; low fraction0..1 default .2; label attribute gives accessible name (Capacity default). disabled mutes presentation, but external value remains authoritative.

```js
await customElements.whenDefined('rf-battery-stack');
const el = document.querySelector('rf-battery-stack');
el.value = 150;
console.assert(el.value === 100);
el.max = 40;
console.assert(el.value === 40);
```

## User events and commitment

No user input/change, form submission, or fake interaction. Host updates properties and may render a separate status based on its own data.

## Native input, accessible feedback and motion

Ten segments encode capacity proportion; at 65/100 six full, seventh half, remaining empty. Meter role with aria-valuemin/max/now/text and accessible label. No focusable decorative SVG; reduced motion jumps to final fill. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Not form-associated; no form data. reset() restores first connected reading within current max. Fixture tests clamping 150→100, max40 and threshold2→1, then restore65. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

This is not a charger or actual battery monitor; do not infer safety or state of charge from an illustrated meter. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
