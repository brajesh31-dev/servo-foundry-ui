# Torque Trace: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/torque-trace/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](torque-trace.js) · [Test guide](TESTING.md)

## Control model

Actual caller-supplied bounded local samples with independent sample index and optical inspection cursor; no real telemetry.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-torque-trace`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="torque-trace.js" defer></script>
<rf-torque-trace samples='[0,10,20]' index="1"></rf-torque-trace>
```

## Public state and normalization

samples copied finite numeric array up to64 entries, clamped ±1,000,000; empty/invalid fallback original defaults. JSON samples attr; index integer clamps range; value read-only selected number. optional label and disabled native range.

```js
await customElements.whenDefined('rf-torque-trace');
const el = document.querySelector('rf-torque-trace');
el.samples = [-8,5,12,-4];
el.index = 99;
console.assert(el.index === 3 && el.value === -4);
```

## User events and commitment

Actual native input/change dispatch composed detail {index,value,samples} (copied samples). Programmatic writes/reset silent.

## Native input, accessible feedback and motion

Native range keyboard/pointer, actual SVG polyline/probe. Single sample horizontally centered, constant series middle ordinate. Text and numeric reading are actual caller data, not decorative clock. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

No native form association; reset initial index clamped to current data, does not revert samples. Fixture index99→3 reading-4, single7 index0, restore data/reset index1. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Fictional local data graph; not trusted sensor reading, telemetry or hardware force analysis. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
