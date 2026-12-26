# Gear Ratio: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/gear-ratio/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](gear-ratio.js) · [Test guide](TESTING.md)

## Control model

Choose a fixed meshing gear pair; visual selector and gear counterrotation follow the real selected radio ID, rather than a motor speed.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-gear-ratio`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="gear-ratio.js" defer></script>
<rf-gear-ratio name="ratio" value="low"></rf-gear-ratio>
```

## Public state and normalization

value accepts low (2:1 Reduction), direct (1:1 Direct), high (1:2 Overdrive); absent or unknown resolves to direct. disabled uses Boolean presence including disabled fieldset; name is native form field.

```js
await customElements.whenDefined('rf-gear-ratio');
const el = document.querySelector('rf-gear-ratio');
el.value = 'high';
console.assert(el.value === 'high');
el.value = 'invalid'; // normalizes to direct
```

## User events and commitment

Native radio change commits a different checked ID only; it dispatches one input and one change with fresh {value}. Merely focusing a radio or reselecting current ID has no committed event.

## Native input, accessible feedback and motion

Tab reaches the selected radio group; Arrow keys navigate native radio options and Space activates. Each scene is a real native label. Focus and displayed ratio text communicate the choice independently of artwork. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Named form data is the committed ID string; reset restores first connected value, while session restoration accepts string. Fixture verifies high, invalid→direct, disabled omission and reset low. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Use the ID as a preference, not a physical transmission ratio or gearbox command. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
