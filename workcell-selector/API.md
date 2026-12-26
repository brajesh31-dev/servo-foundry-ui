# Workcell Selector: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/workcell-selector/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](workcell-selector.js) · [Test guide](TESTING.md)

## Control model

Manual-activation tabs linked to actual slotted panels, with shortest indexed rotation of decorative workbench plate.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-workcell-selector`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="workcell-selector.js" defer></script>
<rf-workcell-selector value="assembly"><div slot="assembly">Receiving</div><div slot="inspection">Inspect sample</div><div slot="dispatch">Dispatch sample</div></rf-workcell-selector>
```

## Public state and normalization

value assembly/inspection/dispatch; invalid→assembly. matching slots and assembly-label, inspection-label, dispatch-label optional literal text. disabled prevents navigation/action.

```js
await customElements.whenDefined('rf-workcell-selector');
const el = document.querySelector('rf-workcell-selector');
el.value = 'dispatch';
el.value = 'unavailable';
console.assert(el.value === 'assembly');
```

## User events and commitment

Only actual new selection emits input/change {value}. Keyboard focus movement by itself does not activate or emit. Programmatic changes are silent.

## Native input, accessible feedback and motion

Roving tabindex role=tab; Left/Right/Home/End move focus; Enter/Space/click manually activate. Only selected panel visible, slotted values persist; hiding focused panel moves focus to selected tab when enabled. Reduced motion removes rotary interpolation. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

No form association; reset first connected station only, not consumer data. Fixture dispatch→unavailable normalizes assembly→reset inspection. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

No route, equipment or backend workflow transition. Consumer owns panel content and any explicit authorization. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
