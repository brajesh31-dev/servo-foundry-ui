# Routing Matrix: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/routing-matrix/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](routing-matrix.js) · [Test guide](TESTING.md)

## Control model

Actual generic local graph editor: source arming is reversible draft, edge list is committed bipartite graph, SVG renders corresponding cables.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-routing-matrix`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="routing-matrix.js" defer></script>
<rf-routing-matrix name="routes" value='[{"from":"blue","to":"tray-a"}]'></rf-routing-matrix>
```

## Public state and normalization

sources/destinations arrays {id,label} max8 per rail, unique valid trimmed IDs and JSON attrs; value array {from,to}, valid unique pairs only max64. armedSource read-only transient ID or empty. disabled blocks interaction.

```js
await customElements.whenDefined('rf-routing-matrix');
const el = document.querySelector('rf-routing-matrix');
el.value = [{from:'mint',to:'tray-b'},{from:'mint',to:'tray-b'},{from:'missing',to:'tray-a'}];
console.log(el.value); // one valid edge
```

## User events and commitment

Source arm/disarm emits no user value events; destination toggles armed edge, list remove disconnects; successful actual change emits input then change {value}, app writes silent.

## Native input, accessible feedback and motion

Native port/remove buttons, Up/Down/Home/End navigate each rail, Enter/Space activate. Path count follows real committed edges; labels via textContent. No network route or hardware wiring. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Named JSON array even empty; reset first connected edges under current valid ports, clears arming; restore JSON. Fixture duplicate and unknown edge dropped, empty array submitted, reset blue/tray-a. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Local fictional mapping only; no network, hardware or security permissions. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
