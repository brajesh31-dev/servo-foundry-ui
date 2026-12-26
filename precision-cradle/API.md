# Precision Cradle: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/precision-cradle/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](precision-cradle.js) · [Test guide](TESTING.md)

## Control model

Matching finite part transfer, with separately committed seated IDs and temporary draft selected source. A mismatched socket never commits.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-precision-cradle`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="precision-cradle.js" defer></script>
<rf-precision-cradle value="hex"></rf-precision-cradle>
```

## Public state and normalization

value fresh sorted canonical ring,hex,pin array, reflected comma-separated attribute; duplicates/unknowns ignored. selected read-only draft ID/null; value assignment cancels stale draft. disabled cancels draft and blocks interaction.

```js
await customElements.whenDefined('rf-precision-cradle');
const el = document.querySelector('rf-precision-cradle');
el.value = ['pin','ring','ring','unknown'];
console.log(el.value); // ['ring','pin']
console.assert(el.selected === null);
```

## User events and commitment

Only genuine successful matching seat/return emits input/change {value,id,action}, action seat or return. Selecting source, mismatch, cancel/outside drop do not change committed set.

## Native input, accessible feedback and motion

Native source/target buttons support Tab, Enter/Space and Escape. Pointer capture supports real drag to matching socket. Occupied part return moves focus to source; text status and actual clamps reinforce occupancy. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Not form-associated, host reads array. reset restores first connected placements. Fixture duplicates/unknowns normalize to ring,pin then empty, reset hex. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

This local matching model is not a real inspection or device operation. Consumer validates selections independently. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
