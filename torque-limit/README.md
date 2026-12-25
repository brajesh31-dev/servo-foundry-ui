# Torque Limit · RF-19

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/torque-limit/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html)

Torque Limit is a fictional browser-local threshold input with a visible knurled stop. It is not a physical safety limiter, actuator controller, hardware calibration or measurement tool. The component compares a numeric application reading against a selected sample threshold and shows the result honestly.

## Local use

```sh
npm pack ./torque-limit --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

These commands use local reviewed source and npm archives; the development manifest is private.

```html
<script src="torque-limit/torque-limit.js" defer></script>
<rf-torque-limit name="limit" min="0" max="100" step="5" value="60" reading="42"></rf-torque-limit>
```

| API | Contract |
| --- | --- |
| `min`, `max`, `step` | Bounded integer range; max is the last reachable detent. |
| `value` | Actual selected threshold snapped to the step grid and clamped. |
| `reading` | Independent application-supplied bounded integer, not changed by threshold edits. |
| `disabled` | Native range disabled, including disabled fieldset. |
| `reset()` | Restores initial threshold inside current bounds; does not change reading. |
| `input`, `change` | Actual user threshold edits, bubbling composed detail.value. |

A named form submits the numeric threshold only. The app reading is not user input or form submission. Reading equality counts as within limit; values strictly above are indicated above the limit. The marker clamps visually to the track, but numerical text continues to report the actual supplied reading rather than silently altering it. Programmatic changes remain silent.

## Geometry and user action

The copper stop slides on an etched fictional threaded rail in response to the native range. The separate green reading indicator shares the numerical scale but is not draggable. The threshold band's width is proportional to the selected value from the minimum endpoint. Rectangle and indicator positions are computed independently. Native keyboard arrow keys, Home and End work as expected within the current detents. The focus ring shows the real input region; pointer gestures reach the actual range overlay rather than decorative art. The state is readable without color through the above/within text and exact values. Reduced motion removes ornamental interpolation.

The demonstration buttons change fictional app readings independently. No motor force, true torque units, live device commands or automatic emergency actions are represented.

## Verification

Test below/equal/above readings, independently changed threshold, out-of-range marker with truthful numeric readout, invalid range and detents, native pointer/keyboard, event count, programmatic silent updates, FormData/reset/disabled fieldset, independent instances, small widths and reduced motion. Exact test and deployment evidence is in the registry; no real equipment or safety claim.

Original MIT software, silent and local.
