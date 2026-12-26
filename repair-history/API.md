# Repair History: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/repair-history/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](repair-history.js) · [Test guide](TESTING.md)

## Control model

Linear local fictional snapshots; reel movement follows successful undo/redo, not automatically generated records.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-repair-history`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="repair-history.js" defer></script>
<rf-repair-history snapshots='["Draft A","Draft B","Draft C"]' index="2"></rf-repair-history>
```

## Public state and normalization

snapshots fresh 1–32 strings each bounded140, adjacent duplicate/invalid omitted, empty→Inspection opened; snapshots JSON attribute. index clamped integer; value read-only active note. record(note) appends distinct note, truncates redo branch and retains latest32; disabled blocks user navigation.

```js
await customElements.whenDefined('rf-repair-history');
const el = document.querySelector('rf-repair-history');
el.index = 0;
el.record('Edited A');
console.log(el.snapshots); // Draft A, Edited A
```

## User events and commitment

Successful user undo/redo emits input/change with fresh value/index/snapshots/direction; boundary movement emits none. Caller writes, record() and reset() silent.

## Native input, accessible feedback and motion

Native previous/next reel buttons with disabled bounds and focus handoff. Visible exact note and index announced in live output; literal text, no markup interpretation; reduced motion suppresses spinning. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Not form-associated; reset restores first connected array/index. Fixture replacement Other A/B and index99 clamps to1, resets initial history at2. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Not a real repair audit log, durable record or authenticated completion evidence; host owns storage and access. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
