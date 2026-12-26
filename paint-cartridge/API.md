# Paint Cartridge: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/paint-cartridge/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](paint-cartridge.js) · [Test guide](TESTING.md)

## Control model

Actual native color selection; cartridge and separate swatch reflect exact same six-digit state.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-paint-cartridge`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="paint-cartridge.js" defer></script>
<rf-paint-cartridge name="paint" value="#168b77"></rf-paint-cartridge>
```

## Public state and normalization

value accepts #RRGGBB, normalizes lowercase; invalid→#168b77, no alpha. label optional accessible name; disabled includes fieldset.

```js
await customElements.whenDefined('rf-paint-cartridge');
const el = document.querySelector('rf-paint-cartridge');
el.value = '#AABBCC';
console.assert(el.value === '#aabbcc');
el.value = '#bad'; // fallback
```

## User events and commitment

Genuine native color input/change mirrored with bubbling composed {value}; caller property assignment silent.

## Native input, accessible feedback and motion

Native color input overlays drum; chooser is platform/browser-specific and keyboard focus retained. Hex readout identifies exact hue without relying on color; both SVG fill values exact even with reduced motion. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Named form string #rrggbb; reset first connected color; native restore serialized color. Fixture uppercase→lowercase, short invalid fallback, disabled omission, reset. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Color preference only, not a real paint dispenser or calibrated color measurement. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
