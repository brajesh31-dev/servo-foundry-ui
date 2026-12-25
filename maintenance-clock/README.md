# Maintenance Clock · RF-27

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/maintenance-clock/) · [Catalogue](../README.md)

Maintenance Clock is a native local wall-clock time input. The chosen value independently drives a 24-hour disc and minute hand, with readout for seconds. It is not a live clock, timezone conversion, timer, real-device scheduler or connected maintenance system.

## Local use

```sh
npm pack ./maintenance-clock --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

These are private development local package commands.

```html
<script src="maintenance-clock/maintenance-clock.js" defer></script>
<rf-maintenance-clock name="time" value="09:30" min="08:00" max="18:00" step="900" required></rf-maintenance-clock>
```

| API | Meaning |
| --- | --- |
| `value`, `min`, `max` | HH:mm with optional seconds and 1–3 fraction digits; leading hour/minute digits required; invalid strings normalize empty. |
| `step` | Integer seconds 1–86400 or any, default 60. |
| `required`, `disabled` | Native time input required/disabled and fieldset handling. |
| `validity`, `validationMessage`, `checkValidity()`, `reportValidity()` | Actual native constraints exposed through native form association. |
| `reset()` | Restore first connected value silently. |
| `input`, `change` | Actual native input and change events mirrored with detail value and valid. |

Time values normalize trailing zero seconds/fractions without changing actual wall-clock meaning. Native min/max, overnight range semantics and step constraints are browser-owned. A formatted value that is out of range or mismatches step remains visible but invalid. The named form contributes the actual normalized string, disabled contributes none. Native reset and serialized state restore supported where ElementInternals is available.

## Mechanical state

Two circular plates show the active hour using a full 24-hour rotation and the minute using a full 60-minute rotation. Hour angle includes fractional time from minutes/seconds, and the minute angle includes seconds. The native input retains visible focus and system-specific time chooser. The separate local string and seconds readout remain authoritative. Mechanical geometry does not advance automatically and isn't connected to a real clock. No timezone conversion, sound or schedule is inferred.

## Verify

Exercise midnight, latest valid time with seconds, malformed 24:00, optional fractions, native step mismatch and min/max bounds, required, disabled fieldset/reset and actual native FormData. Test picker values through the documented native input, exact dial transforms, independent instances, 320px layout and reduced motion. The exact source/host run is recorded in the registry; this is local time selection, not a real schedule.

Original MIT software, silent local code-rendered mechanism.

## Detailed developer resources

- [Making of](MAKING-OF.md): original mechanical design, actual geometry, lifecycle, state/event semantics and implementation tradeoffs.
- [Testing](TESTING.md): component-specific regression matrix and exact historical hosted evidence.
- [Standalone consumer example](examples/consumer.html): real local application integration and boundaries.
- [TypeScript declaration](types.d.ts): strict native custom element contract and event data; compiler verification is required for changed source.
