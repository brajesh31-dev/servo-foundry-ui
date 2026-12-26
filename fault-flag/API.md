# Fault Flag: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/fault-flag/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](fault-flag.js) · [Test guide](TESTING.md)

## Control model

App-supplied dismissible notice; a flag and indicator retract on actual dismissal, never on a claim of underlying repair.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-fault-flag`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="fault-flag.js" defer></script>
<rf-fault-flag open severity="warning" message="Sample requires review"></rf-fault-flag>
```

## Public state and normalization

open Boolean presence/property; severity notice/warning/error or normalize to notice; message literal text capped 500 UTF-16 units, blank uses generic active description. disabled blocks dismissal but retains notice.

```js
await customElements.whenDefined('rf-fault-flag');
const el = document.querySelector('rf-fault-flag');
el.severity = 'error';
el.message = '<img src=x>'; // displayed literally
el.open = false;
```

## User events and commitment

Only actual enabled Dismiss emits bubbling composed dismiss {open:false,severity,message}. Caller close or severity/message updates do not emit dismiss. No implicit expiry, repair or timeout.

## Native input, accessible feedback and motion

Native Dismiss supports Enter/Space; status receives focus after dismissal. Visible severity and message convey state beyond color, notice/warning polite and error assertive announcements. Mechanism itself hidden from AT. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Not form-associated. reset restores first connected open, severity, message but not disabled. Fixture verifies markup-like literal text, unknown severity→notice, reset open warning. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

Never treat dismissed display as repaired hardware. Host independently verifies source problem and deciding to reopen. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
