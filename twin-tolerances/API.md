# Twin Tolerances: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/twin-tolerances/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](twin-tolerances.js) · [Test guide](TESTING.md)

## Control model

Native lower/upper interval inputs share a measured-width band. Endpoints may coincide but never cross.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-twin-tolerances`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="twin-tolerances.js" defer></script>
<rf-twin-tolerances name="limits" min="0" max="100" step="5" lower="25" upper="75"></rf-twin-tolerances>
```

## Public state and normalization

min/max/step integers form anchored detent lattice. Effective max is last reachable lattice point. lower/upper setters clamp against the opposite endpoint; value accepts fresh {lower,upper}, and setting both sorts inverted pairs. disabled includes ancestor fieldset.

```js
await customElements.whenDefined('rf-twin-tolerances');
const el = document.querySelector('rf-twin-tolerances');
el.lower = 90; // meets upper at 75
el.value = {lower:80,upper:15};
console.assert(el.value.lower === 15 && el.value.upper === 80);
```

## User events and commitment

Native range input/change emits composed bubbling {value:{lower,upper}} only for user changes; programmatic writes silent. Pointer/native range movement and keyboard steps operate identical interval state.

## Native input, accessible feedback and motion

Tab reaches each native range separately. Arrow, Home and End act within the constrained interval. The width band represents actual endpoint separation and visible labels distinguish both jaws; reduced motion removes tween only. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Named form JSON lower/upper; native reset restores initially connected values under current lattice. Fixture lower90→75/75, inverted pair80/15→15/80, reset25/75. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

A local modeled interval is not calibrated dimensional measurement; validate allowed ranges in host. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
