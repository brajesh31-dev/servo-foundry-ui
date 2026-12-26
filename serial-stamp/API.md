# Serial Stamp: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/serial-stamp/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](serial-stamp.js) · [Test guide](TESTING.md)

## Control model

Native text field with literal engraved preview and actual constraint validation, not a device stamping remote serials.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-serial-stamp`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="serial-stamp.js" defer></script>
<rf-serial-stamp name="serial" value="SF-101" maxlength="8" minlength="3" required></rf-serial-stamp>
```

## Public state and normalization

value single-line string, line breaks removed, maxLength 1–64 UTF-16 units default24, avoids dangling high surrogate; minLength 0..effective max, required marks empty invalid. label optional, disabled fieldset supported. validity, validationMessage, willValidate, checkValidity()/reportValidity() native internals where supported.

```js
await customElements.whenDefined('rf-serial-stamp');
const el = document.querySelector('rf-serial-stamp');
el.maxLength = 3;
el.value = 'ab😀'; // ab, without split surrogate
console.assert(el.value === 'ab');
console.log(el.checkValidity());
```

## User events and commitment

Real native input/change mirror normalized current value; programmatic assignments silent. A syntactically valid value can still be too short or required-empty.

## Native input, accessible feedback and motion

Labelled native text editor supports standard keyboard and cursor behavior. Literal textContent preview, count, aria-invalid and description reflect actual constraints; focus-motion is decorative. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Named string submitted even if invalid when FormData explicitly constructed; use checkValidity before normal submission. Reset first connected value clipped to current bounds. Fixture Unicode cap, <x> literal, reset SF-101. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Use fictional text; do not put private credentials in demonstration. Pattern/length checks do not validate serial ownership or authorization. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
