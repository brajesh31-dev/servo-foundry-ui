# Control Tray: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/control-tray/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](control-tray.js) · [Test guide](TESTING.md)

## Control model

Native accessible command menu in a physical cassette; selected command event does not perform an action.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-control-tray`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="control-tray.js" defer></script>
<rf-control-tray commands='[{"id":"draft","label":"Draft"},{"id":"off","label":"Off","disabled":true}]'></rf-control-tray>
```

## Public state and normalization

commands array or JSON attribute up to12 unique {id,label,disabled?}; literal trimmed bounded strings, invalid/duplicates filtered. open reflects available enabled commands; changing commands closes old menu. disabled blocks opening.

```js
await customElements.whenDefined('rf-control-tray');
const el = document.querySelector('rf-control-tray');
el.addEventListener('command', ({detail}) => console.log('Selected', detail.id));
el.open = true;
el.commands = []; // closes drawer
```

## User events and commitment

One composed command {id,label} on actual enabled selection. Opening/closing, focus and programmatic changes emit no command; host handles any command explicitly.

## Native input, accessible feedback and motion

Enter/Space opens first enabled, ArrowUp opens last, arrows wrap skipping disabled, Home/End jump, Escape/selection restores trigger, outside click and Tab departure close without grabbing focus. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

No form submission. reset returns initial open behavior under current commands; fixture empty closes, new x enabled opens, reset false. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Menu cannot authorize or execute actual commands; host validates selected ID and confirms actions. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
