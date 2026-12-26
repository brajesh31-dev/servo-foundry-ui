# Shift Drum: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/shift-drum/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](shift-drum.js) · [Test guide](TESTING.md)

## Control model

Native Gregorian date picker with independently rendered day/month/year drums; actual local date not generated schedule.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-shift-drum`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="shift-drum.js" defer></script>
<rf-shift-drum name="date" value="2028-02-29" min="2028-01-01" max="2028-12-31"></rf-shift-drum>
```

## Public state and normalization

value/min/max valid YYYY-MM-DD 0001–9999; invalid Gregorian strings→empty. required and disabled/fieldset. Native validity, validationMessage, checkValidity, reportValidity; valid syntax outside bounds remains invalid, not rewritten.

```js
await customElements.whenDefined('rf-shift-drum');
const el = document.querySelector('rf-shift-drum');
el.value = '2027-02-29'; // empty
el.value = '2029-01-01'; // valid date text but out of bounds
console.log(el.checkValidity());
```

## User events and commitment

Actual native date input/change mirror composed detail {value,valid}; caller property writes silent.

## Native input, accessible feedback and motion

Native platform calendar and keyboard retain focus; drum digits mirror Gregorian date and change appropriate segment. Accessible invalid text and aria-invalid, reduced motion skips slide. No timezone conversion. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Named normalized date string (including empty if enabled), disabled omitted. reset first connected date; fixture invalid leap date clears, out-of-range valid date retained, reset2028-02-29. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Local calendar selection, not automatic appointment scheduling or timezone-aware timestamp. Host verifies policy. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
