# Maintenance Clock: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/maintenance-clock/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](maintenance-clock.js) · [Test guide](TESTING.md)

## Control model

Actual wall-clock time selector with illustrated hour/minute plates. It does not advance as a clock.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-maintenance-clock`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="maintenance-clock.js" defer></script>
<rf-maintenance-clock name="time" value="09:30" step="60"></rf-maintenance-clock>
```

## Public state and normalization

value,min,max HH:mm with optional seconds and 1–3 fractions, invalid clears, trailing zero seconds/fraction normalized. step integer seconds1–86400 or 'any', default60. required/disabled/fieldset and browser-native validity/checkValidity/reportValidity.

```js
await customElements.whenDefined('rf-maintenance-clock');
const el = document.querySelector('rf-maintenance-clock');
el.value = '09:30:00'; // 09:30
el.value = '25:00'; // empty
el.step = 'any';
```

## User events and commitment

Actual native time input/change mirror detail {value,valid}; caller changes silent. Native min/max overnight and step semantics apply without rewriting valid formatted out-of-range value.

## Native input, accessible feedback and motion

Native platform time editing with visible focus; 24-hour hour plate and 60-minute plate reflect value including subordinate minutes/seconds. Text remains authoritative, no automatic clock advancement. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Named normalized local string; disabled omitted; reset restores first connected value but preserves current step. Fixture trailing zero normalized, invalid time clears, step any remains after reset. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

No timezone conversion, actual schedule or real equipment; consumer controls date/time interpretation. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
