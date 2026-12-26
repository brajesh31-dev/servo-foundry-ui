# Vent Hood: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/vent-hood/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](vent-hood.js) · [Test guide](TESTING.md)

## Control model

Native disclosure of actual slotted light DOM content; hinged cover reflects real open state and node identity is preserved.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-vent-hood`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="vent-hood.js" defer></script>
<rf-vent-hood label="Local note" open><label>Example <input value="Draft"></label></rf-vent-hood>
```

## Public state and normalization

open Boolean attr/property; label literal bounded text; disabled blocks trigger without hiding currently open panel. default slot hosts actual caller nodes; reset initial connected open state.

```js
await customElements.whenDefined('rf-vent-hood');
const el = document.querySelector('rf-vent-hood');
el.addEventListener('toggle', ({detail}) => console.log(detail.open));
el.open = false; // silent
el.reset();
```

## User events and commitment

Actual native enabled click/Enter/Space emits bubbling composed toggle {open}; programmatic assignment/reset silent.

## Native input, accessible feedback and motion

Native expanded button and labelled panel; hidden content omitted from focus traversal. Closing while assigned child focused restores enabled trigger; actual slotted field values preserved. Reduced motion removes cover movement. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

No form association for disclosure; light DOM controls use host form. Fixture disabled retains open, caller close/re-enable, reset initial true. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

No ventilation equipment or real control action; host owns content and security. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
