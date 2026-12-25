# Fault Flag · RF-14

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/fault-flag/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html)

Fault Flag is a local application-supplied dismissible notification, represented by an original hinged pennant and optical indicator. A notice may be raised when the application changes its state. Dismissing the display retracts the physical flag but never indicates that an underlying problem is resolved. It is not a connected machine alarm.

## Local installation

```sh
npm pack ./fault-flag --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

The development manifest is private; the package name is not a published registry claim. Load the local browser entry once.

```html
<script src="fault-flag/fault-flag.js" defer></script>
<rf-fault-flag open severity="warning" message="Local sample needs review."></rf-fault-flag>
```

## API

| API | Meaning |
| --- | --- |
| `open` | Boolean attribute/property; the supplied notice is visibly raised. |
| `severity` | notice, warning or error; unknown values normalize to notice. |
| `message` | Literal application-supplied string bounded to 500 UTF-16 units. |
| `disabled` | Blocks the native dismissal action without clearing the notice. |
| `reset()` | Restores first connected open, severity and message; does not change disabled. |
| `dismiss` | One bubbling composed event after a user's actual dismissal, detail `{open:false,severity,message}`. |

Caller property changes are silent with respect to dismissal. The app is responsible for reopening and independently verifying any underlying problem. A blank message shows a generic active-notice description. The raised indicator does not expire or self-resolve.

## Choreography and accessibility

The flag pivots around a fixed physical hinge and the miniature plunger moves with open state. The face and lens both use the computed severity color, while the flag label and visible status identify severity in text. The decorative mechanism is hidden from assistive technology; the native Dismiss button and visible status provide the actual action and state. On a user dismissal, focus is restored to the visible status. A polite live region announces notice and warning; an assertive region announces error. Announcements are not an assurance that every assistive technology will behave identically. Reduced motion removes decorative interpolations without changing the actual state or event.

The app-controlled preview buttons are not part of the reusable flag. They demonstrate raising one local sample and changing its supplied severity. Dismissal is never an actual repair.

## Verification approach

Check initial open and closed state, valid and invalid severity, literal markup-like text, bounded messages, native keyboard dismissal, the exact event and focus restoration, external close without dismissal, reopening, disabled, reset and two independent instances. Check all desktop and mobile widths and reduced motion. The registry's exact revision and hosted test records provide evidence; documentation alone is not a release.

Original MIT software, silent and entirely local.
