# Reset Coil · RF-20

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/reset-coil/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html) · [Verification notes](TESTING.md)

A native momentary button presents an original coiled spring and a moving plunger. Activation compresses and releases the spring as a tactile visual metaphor while emitting an actual local reset request. The consuming application decides whether and what to reset. The component does not claim that a remote reset succeeded or control hardware.

## Local use

```sh
npm pack ./reset-coil --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

The manifest remains development-private. These commands pack reviewed original local code.

```html
<script src="reset-coil/reset-coil.js" defer></script>
<rf-reset-coil label="Reset local sample"></rf-reset-coil>
```

Listen for the composed, bubbling `reset-request` event. The actual application may restore a local preference, clear draft state or decide not to act. The standalone demo changes a native range input to a known sample value of 25 only when the application's event handler runs. Nothing is silently persisted.

| API | Meaning |
| --- | --- |
| `label` | Literal text, trimmed and bounded to 100 UTF-16 units; default Request reset. |
| `disabled` | Blocks native activation and cancels in-flight recoil. |
| `requestCount` | Read-only accepted request count for this instance. |
| `reset()` | Clears local request count and stops its animation silently. |
| `reset-request` | One event after a genuine activation, detail `{requestCount,command:'reset'}`. |

This is not a form submit/reset button. Programmatic local counter reset does not emit a user request.

## Choreography and accessibility

The SVG contains a stationary housing, copper spring and separate sliding actuator. A genuine button activation triggers coordinated Web Animations: the spring compresses, the plunger moves, both settle at their original rest state. Repeat activation cancels the previous motion and begins a fresh recoil; disconnection and disabled state stop it. Reduced-motion preference suppresses decorative motion without changing the event, accessible label or count. No motion starts before activation. The visible output reports the requested command count, not its downstream result. Use a meaningful button label and a clear application status if your consumer handles the command.

## Verification

Test actual native pointer and Space/Enter activation, one event per accepted request, genuine app slider restoration, independent instance counts, disabled/reset behavior, malformed label text rendered literally, repeated activation, small viewports and reduced motion. Hosted history and registry provide exact verification evidence. No hardware control, sound, remote action or network is used.

Original MIT software and original code-authored mechanical artwork.
