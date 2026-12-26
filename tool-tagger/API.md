# Tool Tagger: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/tool-tagger/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](tool-tagger.js) · [Test guide](TESTING.md)

## Control model

Real committed ordered label collection; draft input and rack tiles are separate states.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-tool-tagger`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="tool-tagger.js" defer></script>
<rf-tool-tagger name="labels" value='["Caliper","Brush"]'></rf-tool-tagger>
```

## Public state and normalization

value array or JSON attribute; NFC labels trim and collapse whitespace, case-insensitive uniqueness, limit1–20 default8, maxLength1–48 default24 UTF-16 without dangling surrogate. required means nonempty committed set; disabled blocks draft/mutation.

```js
await customElements.whenDefined('rf-tool-tagger');
const el = document.querySelector('rf-tool-tagger');
el.value = [' Étalon ', 'étalon', 'Another'];
console.log(el.value); // ['Étalon','Another']
```

## User events and commitment

Actual successful add/remove emits one pair input/change with fresh detail.value, not draft typing, duplicate/full failure or programmatic changes.

## Native input, accessible feedback and motion

Native text field and add button, Enter adds; removal buttons and Backspace support keyboard. Status identifies duplicate/full rack; focus returns to field or surviving removal button. TextContent preserves punctuation literally. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Repeats name for each committed label; use getAll. Empty/unnamed/disabled omits. Required validity via ElementInternals, restoration JSON. reset clears draft/returns first connected tags. Fixture normalizes Étalon duplicate and resets Caliper/Brush. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

A local tag does not authorize actions or print actual labels; host validates IDs and data policy. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
