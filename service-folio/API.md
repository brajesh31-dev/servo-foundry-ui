# Service Folio: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/service-folio/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](service-folio.js) · [Test guide](TESTING.md)

## Control model

Single-open native disclosure with actual independently slotted application content that remains mounted on close.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-service-folio`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="service-folio.js" defer></script>
<rf-service-folio value="inspection"><label slot="inspection"><input type="checkbox">Reviewed</label><p slot="notes">Sample notes</p></rf-service-folio>
```

## Public state and normalization

value inspection/parts/notes or empty; unknown→empty. inspection-label, parts-label, notes-label literal replacement titles; matching named slots. disabled blocks header actions without erasing content.

```js
await customElements.whenDefined('rf-service-folio');
const el = document.querySelector('rf-service-folio');
el.value = 'parts';
el.value = 'unknown'; // close all
el.reset();
```

## User events and commitment

Actual user toggle emits bubbling composed input/change {value}; property writes silent. Selection is presentation state, not implicit content submit.

## Native input, accessible feedback and motion

Up/Down/Home/End move focus among headers, Enter/Space activate. Native expanded button/region relation, hidden closed content and focus return to header when hiding focused content. Slotted input nodes persist. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Folio itself not form-associated; child light DOM controls follow host native form. reset restores first connected panel, not content data. Fixture parts, unknown→empty, disabled then reset inspection. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Do not assume opening a panel confirms inspection or saves notes; host owns validation and storage. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
