# Job Docket: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/job-docket/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](job-docket.js) · [Test guide](TESTING.md)

## Control model

Actual finite checklist; stamp angle, textual done/open and progress derive from native checked state.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-job-docket`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="job-docket.js" defer></script>
<rf-job-docket name="task" value="inspect,file"></rf-job-docket>
```

## Public state and normalization

value canonical fresh array inspect,label,proof,file; attribute comma-separated; unknown/duplicates omitted. name repeat key; disabled includes ancestor fieldset. reset() restores first connection selection.

```js
await customElements.whenDefined('rf-job-docket');
const el = document.querySelector('rf-job-docket');
el.value = ['file','label','label','invalid'];
console.log(el.value); // ['label','file']
```

## User events and commitment

Real user toggle/all/clear emits composed input/change detail value,completed,total,action,id (null for bulk). Unchanged bulk and property write silent. Returned arrays are fresh.

## Native input, accessible feedback and motion

Native checkbox Tab/Space; Mark all/Clear all act on actual set, unavailable bulk button disabled, focus handoff preserves keyboard path. Progress and text communicate count, not color alone. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Each ID contributes one repeated named entry; getAll rather than get. Empty, disabled, unnamed contribute none. Reset initial IDs, restoration parses JSON. Fixture label/file, empty, reset inspect/file. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Checklist does not prove inspection, authorization or safety completion; host verifies real-world tasks independently. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
