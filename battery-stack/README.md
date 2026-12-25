# Battery Stack · RF-11

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/battery-stack/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html)

Battery Stack is a browser-native, application-driven capacity meter. Ten mechanical cells in an original vector workbench bank represent the exact numeric reading fractionally. At 65 of 100, six cells fill completely, the seventh fills halfway, and the remaining three remain empty. This is not a charger or real battery monitor. The integrating application owns the measurement.

## Install and use

From a local checkout:

```sh
npm pack ./battery-stack --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

This manifest is development-private. These commands pack and install reviewed original local code, not a public registry version. Load the standalone JS once and create a meter for each reading:

```html
<script src="battery-stack/battery-stack.js" defer></script>
<rf-battery-stack value="65" max="100" label="Available capacity"></rf-battery-stack>
```

| API | Meaning |
| --- | --- |
| `value` | Finite reading clamped between 0 and max. Missing or invalid becomes 0. |
| `max` | Maximum capacity, clamped from 1 to 1,000,000, default 100. |
| `low` | Fraction 0–1 marking the lower reading band, default .2. |
| `label` attribute | Meaningful accessible name, default Capacity. |
| `disabled` | Marks display muted; external readings still update. |
| `reset()` | Restores the first connected reading within the current maximum. |

The element is a display, so it does not emit value-change events, participate in form submission, or expose fake input interactions. Update properties from application state.

## Interaction and choreography

The service bank uses independently authored SVG cells with an inset powder-coated enclosure and narrow connection terminals. The value determines each fill rectangle's height and base-aligned origin. A threshold changes the visible band and text but never shifts the numerical value. The fill transition interpolates towards the authoritative reading. With reduced motion, the cell geometry updates immediately to the same actual values. The demonstration buttons update real application sample data rather than running a charging animation.

## Accessibility and boundaries

The meter exposes a labelled meter role with min, max, current value and accessible numeric text. Its visible status text and numeric readout make the three visual bands understandable without depending on ornament or color. There are no focusable decorative SVG pieces. The sample controls are native buttons separate from the meter. Use an appropriate accessible name for the consumer's measured quantity; do not pretend this is equipment health or safety validation. Two instances maintain independent rendering and initial readings.

## Verification plan

Regression checks cover exact zero, partial and full fill heights, max changes, clamping, disabled reading updates, reset and multiple instances. The gallery is evaluated at desktop and two mobile widths. Source and local npm archive installs are checked before any public release. Refer to the registry's exact commit and hosted test record for verification, rather than treating this guide as a claim of conformance. No external services, sounds, telemetry or dependencies are used.

Original MIT software; the scene is original code-rendered artwork.
