# Reset Coil: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/reset-coil/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](reset-coil.js) · [Test guide](TESTING.md)

## Control model

Momentary native button emitting a request, not fabricating downstream success; coil recoil reflects accepted user activation.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-reset-coil`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="reset-coil.js" defer></script>
<rf-reset-coil label="Reset local sample"></rf-reset-coil>
```

## Public state and normalization

label trimmed up to100 UTF-16 units, default Request reset; disabled blocks action/cancels animation; requestCount read-only per instance; reset() clears count and motion silently.

```js
await customElements.whenDefined('rf-reset-coil');
const el = document.querySelector('rf-reset-coil');
el.addEventListener('reset-request', ({detail}) => { console.log(detail.requestCount, detail.command); });
el.reset();
```

## User events and commitment

Actual native activation dispatches one bubbling composed reset-request {requestCount,command:'reset'}, not input/change. Caller reset, label and disabled changes emit no request.

## Native input, accessible feedback and motion

Native Enter/Space/pointer button; independent spring/plunger movement; repeat activation cancels previous recoil, disable/disconnect stops; reduced motion skips animation while preserving event and count. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Not native form reset/submit; host chooses whether to act. Fixture trims label, blank→Request reset and preserves zero request count across property edits and reset. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Never equate request count with downstream command success or a real device reset. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
