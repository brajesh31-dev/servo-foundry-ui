# Shift Drum · RF-26

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/shift-drum/) · [Catalogue](../README.md)

A genuine native calendar date input drives three mechanical-looking drums for month, day and year. The selected value is a local Gregorian calendar string. It is not converted to UTC, does not infer the current date, and does not schedule a shift, reservation, task or external operation.

## Local use

```sh
npm pack ./shift-drum --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

Use reviewed local source while the development manifest is private.

```html
<script src="shift-drum/shift-drum.js" defer></script>
<rf-shift-drum name="date" value="2028-02-29" min="2028-01-01" max="2028-12-31" required></rf-shift-drum>
```

| API | Contract |
| --- | --- |
| `value`, `min`, `max` | Literal YYYY-MM-DD, valid Gregorian calendar in years 0001–9999. Invalid calendar strings normalize empty. |
| `required` | Empty value treated as missing. |
| `disabled` | Native input disabled, including disabled form fieldset. |
| `name` | Actual native form field name where supported. |
| `validity`, `validationMessage`, `checkValidity()`, `reportValidity()` | Native constraints mirrored via ElementInternals. |
| `reset()` | Restore first connected date silently. |
| `input`, `change` | Actual native date events mirrored as composed bubbling events detail value and valid. |

A formatted valid date outside configured min/max remains visible but native validity reports it invalid. FormData contributes the exact local date, or nothing if disabled. Native form reset and state restoration are supported in browsers that implement ElementInternals. Caller assignments are silent.

## Mechanical presentation and accessibility

Each day/month/year drum is drawn into a separate recessed housing. The actual native calendar input remains the editor, with its native platform-specific picker and keyboard behavior. The visible drum digits and local ISO value mirror the selected date. When a user changes a date segment, that specific drum receives a brief translation and opacity settlement; reduced motion omits the movement while preserving the same value. Invalidity is expressed as readable text and aria-invalid on the native input, independent of color.

The leap-year check validates the Gregorian day before rendering. It does not use Date conversion or assume timezone or locale. Native calendar controls may be localized by the browser, so the selected date's programmatic string is the authoritative portable value.

## Verification

Test valid leap day and invalid nonleap day, year boundaries, invalid strings, native input selection/clear, required and range constraints, actual month/day/year display, FormData/reset/disabled fieldset, independent instances, 320px layout and reduced motion. Verify the actual browser/source revision separately. No external actions, server scheduling, network, sound or hardware are connected.

Original MIT software and code-authored mechanical artwork.

## Detailed developer resources

- [Making of](MAKING-OF.md): original mechanical design, actual geometry, lifecycle, state/event semantics and implementation tradeoffs.
- [Testing](TESTING.md): component-specific regression matrix and exact historical hosted evidence.
- [Standalone consumer example](examples/consumer.html): real local application integration and boundaries.
- [TypeScript declaration](types.d.ts): strict native custom element contract and event data; compiler verification is required for changed source.
