# Inspection Timer: public API and integration

[Live independent demo](https://brajesh31-dev.github.io/servo-foundry-ui/inspection-timer/) · [Developer guide](README.md) · [Types](types.d.ts) · [Source](inspection-timer.js) · [Test guide](TESTING.md)

## Control model

Monotonic local countdown based on performance.now, not frame counts or an external reminder.

## Register and embed

Copy the original independent browser script from a pinned source checkout, serve it over HTTP, and load it once. The custom element is `rf-inspection-timer`; no third-party runtime dependency is required. This example assumes the module is adjacent to the consumer page; the [working example](examples/consumer.html) uses the repository layout.

```html
<script src="inspection-timer.js" defer></script>
<rf-inspection-timer duration="5"></rf-inspection-timer>
```

## Public state and normalization

duration integer seconds1–86400 default60, configuration change silently cancels/resets idle. read-only remainingMs, value ceiling seconds, status idle/running/paused/finished. start/pause/resume/reset return Boolean acceptance; disabled blocks start/pause/resume while running timer honestly continues; reset callable when disabled.

```js
await customElements.whenDefined('rf-inspection-timer');
const el = document.querySelector('rf-inspection-timer');
el.addEventListener('complete', ({detail}) => console.log('Observed deadline', detail.remainingMs));
el.start();
// Pause, resume or reset using the explicit command methods.
```

## User events and commitment

change reports accepted explicit commands or observed completion {action,status,value,remainingMs,duration}; complete once at observed zero deadline. Reset is cancellation, not completion. Config changes silent; no event for each sampling frame.

## Native input, accessible feedback and motion

Native buttons, visible countdown/progress and live state transitions. Callback sampling max250ms, visibility/reconnect reconciles actual elapsed; disconnected removes callbacks/listener, preserves same-realm deadline. Reduced motion not timing. Do not remove native semantic controls, visible focus where applicable, labels or textual feedback when styling the host. The mechanism's original SVG is code-rendered; visual geometry and model state are not independent controls.

## Form, reset and regression contract

Not form-associated. Fixture duration0→1, huge→86400, disabled reset remains idle at5. Timing tests use bounded waits and observed state, not assumed callback rate. See the [actual JSON fixture](fixtures/contract.json) for assertions, not a claim that a new browser run has just passed. See [test guide](TESTING.md) for full regression checks and [making of](MAKING-OF.md) for geometry/lifecycle.

## Application trust boundary

No background persistence or notifications after destroyed document; not trusted operational timeout, safety or actual equipment. Keep host authorization, validation and persistence outside the visual component. Browser state and form data are not authenticated. The private development manifest does not establish a publicly installable version; check exact verified publication separately.
