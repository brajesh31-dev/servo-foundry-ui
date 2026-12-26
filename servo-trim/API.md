# Servo Trim: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/servo-trim/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](servo-trim.js) · [Test guide](TESTING.md)

## Control model

Signed two-axis local vector; gimbal knob and linkage follow the same normalized coordinates as the keyboard and range alternatives.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-servo-trim`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="servo-trim.js" defer></script>
<rf-servo-trim name="trim" x="15" y="-10" limit="100" step="5"></rf-servo-trim>
```

## Public state and normalization

x/y attributes and value property {x,y}; partial property assignment preserves omitted axis. limit integer 1–1000 default 100; step integer 1..limit, effective step falls back to 1 if not dividing limit. Values round to integer, snap on zero-centered grid and clamp independently.

```js
await customElements.whenDefined('rf-servo-trim');
const el = document.querySelector('rf-servo-trim');
el.value = {x:22};
console.assert(el.value.x === 20 && el.value.y === -10);
el.limit = 20;
el.value = {x:999,y:-999};
```

## User events and commitment

Custom input previews changed coordinates; change commits on successful release or discrete keyboard/range interaction. Escape/cancel restores the gesture's prior value without change. Assigning properties while idle is silent.

## Native input, accessible feedback and motion

Drag in the travel square with pointer capture, or focus pad and use Arrows, Shift for ten-step movement, Home to center; each of the two native axis ranges is separately keyboard-operable. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

JSON {x,y}; reset to first connected pair normalized within current limit/step. Fixture starts (15,-10), snaps 22→20, clamps to (20,-20) at limit 20, returns to (15,-10). See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

The vector is fictional local state; it is not a command to actual robotics or calibration evidence. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
