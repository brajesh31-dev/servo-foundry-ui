# Optical Tray: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/optical-tray/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](optical-tray.js) · [Test guide](TESTING.md)

## Control model

Native single File picker/drop zone moving an actual selected File reference to an illustrated carrier; it never reads, uploads or parses bytes.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-optical-tray`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="optical-tray.js" defer></script>
<rf-optical-tray accept=".txt,text/plain" max-bytes="300"></rf-optical-tray>
```

## Public state and normalization

file/value actual File or null; accept comma-separated MIME/extension/wildcard metadata filters; maxBytes/max-bytes default10,000,000 clamped0..1,000,000,000; invalid replacement retains valid prior file, constraint change can clear incompatible file silently.

```js
await customElements.whenDefined('rf-optical-tray');
const el = document.querySelector('rf-optical-tray');
const sample = new File(['fictional'], 'sample.txt', {type:'text/plain'});
el.file = sample;
console.assert(el.value === sample);
el.maxBytes = 0; // clears incompatible file
```

## User events and commitment

Successful picker/drop/remove emits composed bubbling input/change detail {file,name,size,type,source}, source picker/drop/remove. No event for invalid replacement or caller assignment.

## Native input, accessible feedback and motion

Use native keyboard-focusable file input or one-file DataTransfer drop; multiple files rejected. Selecting seats carrier and closes clamps, removal restores focus to picker; text reports file metadata. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Not form-associated; own File reference does not populate native input files on property assignment. reset restores initial file only if constraints allow. Fixture normalizes maxBytes -5→0, 2e9→1e9, maintains empty state. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

File metadata constraints are not malware/content validation. Do not transfer private files in examples; host owns any explicit read/upload. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
