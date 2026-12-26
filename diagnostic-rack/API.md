# Diagnostic Rack: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/diagnostic-rack/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](diagnostic-rack.js) · [Test guide](TESTING.md)

## Control model

Local searchable finite-record combobox. Query filtering previews removable plates; a separate committed plate retains the selected ID until a successful choice.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-diagnostic-rack`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="diagnostic-rack.js" defer></script>
<rf-diagnostic-rack name="plate" value="alpha"></rf-diagnostic-rack>
```

## Public state and normalization

options array or JSON attribute, first100 entries considered; trim unique string IDs capped100 and label/detail capped160. Invalid JSON yields empty list. value string accepted only if present; unknown→empty. disabled closes suggestion list, including native disabled fieldset.

```js
await customElements.whenDefined('rf-diagnostic-rack');
const el = document.querySelector('rf-diagnostic-rack');
el.options = [{id:'alpha',label:'Alpha sample'},{id:'beta',label:'Béta sample'}];
el.value = 'beta';
console.assert(el.value === 'beta');
```

## User events and commitment

Typing/query and active descendant navigation do not commit. Enter or pointer choice changes ID and emits input/change {value}; choosing same ID does not manufacture a commit. Escape/Tab/blur dismiss.

## Native input, accessible feedback and motion

Combobox has expanded state, listbox and active descendant. Case/accent insensitive matching across id, label, detail; ArrowUp/Down cycles results, Enter commits and Escape dismisses. Zero results announced visibly without invented data. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Named form value is selected ID or omitted when empty; query not submitted. Reset to initial ID if still available. Fixture beta, invalid unknown omitted, reset alpha. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Caller labels rendered with textContent, but app still validates IDs and access. No actual scanner diagnostics, remote requests or authentication. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
