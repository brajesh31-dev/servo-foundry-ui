# Shift Drum: from literal calendar date to three drums

## The object is the readout, not a second calendar implementation

The three recessed rollers are drawn as a single responsive SVG. Each roller has its own upper highlight, darker lower strip, central digit window and label, so the observer can immediately identify month, day and year. The width of the year roller accommodates four digits. The native `input[type=date]` beneath the mechanism is the actual editor. It retains the calendar chooser, day/month/year segment interaction and keyboard behavior supplied by the browser. The illustrated roller does not introduce a competing date picker or invisible click target.

The stored value is an ISO-shaped local calendar string. The source first checks exactly four year digits and two month/day digits, then validates the month and Gregorian day using a month-length table and the leap-century rule. Thus 2028-02-29 is accepted, 2027-02-29 is empty, 1900-02-29 is empty and 2000-02-29 is accepted. Year zero is rejected; four digits bound the supported year range to 0001 through 9999. This normalization is distinct from native validity: a genuinely valid calendar date outside min/max remains stored and displayed, but the native input reports a range constraint.

No Date constructor, UTC conversion, midnight assumption, current-date inference or scheduling system participates. The user sees FEB / 29 / 2028, but form data and events carry exactly 2028-02-29. The month abbreviation is fixed presentation text and is not a parsing dependency; a localized browser chooser is free to present the same date differently.

## Synchronization, motion and constraints

An observed attribute or property assignment synchronizes the native editor and all three SVG text nodes. During a native edit, the component guards synchronization so an incomplete or invalid editing sequence is not unnecessarily rewritten mid-gesture. It mirrors the native input and change events as bubbling, composed custom events containing the normalized value and the actual native validity Boolean. Programmatic assignments do not emit these user events.

Only changed calendar segments receive a short Web Animations translation and opacity settlement: the month roller can spin without moving the year. A new user change cancels the earlier motion. Disabling, reset and disconnection also cancel the stored animations; reduced motion skips animation creation entirely. The digits must still be correct if no animation is available.

Native badInput, valueMissing, rangeOverflow, rangeUnderflow and stepMismatch flags are copied into ElementInternals when invalid. The native input shows aria-invalid and references its warning when necessary. The warning and the explicit local date remain readable without color. The host exposes actual validity, checkValidity and reportValidity; a required empty value stays empty, never silently becomes today's date.

## Integration boundaries

The named host contributes the exact calendar string to native FormData when enabled (including an empty string for an enabled empty field); disabled contributes no value. This is serialization, not a successful submission: a consumer must separately validate before acting. Native fieldset disabling is honored. Reset restores the first connected normalized value, while leaving current bounds and required configuration in place. State restoration sets the stored normalized string; no service or persistent schedule is connected.

The [consumer example](examples/consumer.html) intentionally validates an actual form before reading its data. Try an empty required date, an out-of-range date and the initial leap day. The result is a local text message only.
