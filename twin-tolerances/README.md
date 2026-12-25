# Twin Tolerances · RF-12

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/twin-tolerances/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html)

Two native range controls become the handles of a fictional mechanical caliper. The lower and upper positions share an engraved central interval band. The interval is a real ordered pair, not a decorative illustration or two unrelated sliders. Either handle may reach the other, but neither can cross it. The application owns what the interval means; this is not an actual measuring instrument.

## Install and use

```sh
npm pack ./twin-tolerances --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

The local development manifest is private. Use the reviewed source or isolated archives until GitHub Packages publication is confirmed.

```html
<script src="twin-tolerances/twin-tolerances.js" defer></script>
<rf-twin-tolerances name="interval" min="0" max="100" step="5" lower="25" upper="75"></rf-twin-tolerances>
```

| API | Contract |
| --- | --- |
| `min`, `max`, `step` | Bounded integers. The effective maximum is the last reachable detent. |
| `lower`, `upper` | Individually normalized to the step grid and constrained by the opposite endpoint. |
| `value` | Fresh object with lower and upper; assigning both sorts inverted endpoints. |
| `disabled` | Disables both native controls, including when inside a disabled fieldset. |
| `reset()` | Returns to the initial interval, normalized within current bounds. |
| `input`, `change` | Composed bubbling events with detail.value; only actual user edits emit. |

If a maximum is not divisible by the step from the minimum, the reachable maximum is used. Malformed initial attributes are normalized rather than rendered as bad transforms. For a named form element the submitted value is a JSON representation of the interval, such as `{"lower":25,"upper":75}`. Native form reset and restoration use the actual component lifecycle.

## Mechanical behavior

The two jaws ride independent horizontal rails. Their respective native range overlays are aligned with the source SVG travel endpoints and their thumb dimensions. Both operate in the same coordinate scale. The central filled measurement band represents the interval width, reaching zero when the handles meet. Visual transitions settle a keyboard step; pointer changes drive the current geometry directly. The visible numerical interval and delta do not depend on interpreting color. With reduced motion, only the interpolation is removed.

## Keyboard, pointer and accessibility

Tab reaches each named range input separately. Arrow keys use native step behavior, Home and End move within the allowable interval subject to the opposite jaw constraint. Native pointer and touch range behavior is retained. The accessible value text provides the opposite endpoint for context and the focus outline identifies the chosen rail. Do not crop or overlay the focusable region. The component has no implicit remote save.

## Verification

Tests cover moving either endpoint, crossing clamped to equality, minimum and maximum, steps, separate instances, form data, reset/disabled behavior, pointer hit regions, visible value and viewport overflow. Programmatic assignments are silent and must be observed by the app as app-owned state. See the exact revision's registry evidence and hosted workflow; this guide does not imply a real instrument or exhaustive assistive technology certification.

Original MIT software, silent and dependency-free browser runtime.
