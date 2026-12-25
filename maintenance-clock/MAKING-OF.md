# Maintenance Clock: two discs for one local wall-clock value

## What the mechanism represents

The illustrated machine has two printed dials with separate pointers, hour and minute digits and a small seconds window. One dial completes a full rotation over 24 hours, rather than repeating at 12; the other completes a full rotation over 60 minutes. The orange pointers, local digits and two indicator lights are projections of a single native time value, not independent editors or a ticking clock.

The native `input[type=time]` is the editor; the browser may display seconds or a localized time picker depending on its settings and configured step. The text under the machine preserves the normalized local HH:mm[:ss[.fraction]] string. Seconds are optionally displayed as an integer in the small readout; fractional seconds still affect geometry and the authoritative local value.

The normalization rule requires exactly two hour and minute digits, with optional two-digit seconds and one through three decimal fraction digits. Hours are 00–23, minutes and seconds 00–59. Leading digits are retained; trailing zero fractions are removed, and seconds are omitted if both seconds and fraction are zero. Thus 09:30:00.000 becomes 09:30, 09:30:00.050 becomes 09:30:00.05, and 23:59:59.500 becomes 23:59:59.5. A malformed time such as 24:00 becomes empty. No Date constructor, timezone database, instant conversion, inferred date or background clock participates.

## Geometry matches the actual value

Given hour H, minute M and second S (including decimal fraction), the 24-hour pointer angle is (H + M/60 + S/3600) × 15 degrees. The minute pointer angle is (M + S/60) × 6 degrees. At 09:45 exactly, the first pointer rotates 146.25 degrees and the second 270 degrees. At midnight both rotate zero. Empty input shows placeholder digits, zero pointer transforms and unlit amber indicators. A selected time lights the indicators and displays the exact local string separately.

The implementation updates these SVG transforms directly; there is no timer or animation loop, and reduced motion never changes the selected value. Hour/minute/seconds must remain coherent when an application changes the value or the user edits the native field.

## Native constraints stay native

The component normalizes configured min/max as local times, then delegates range validation to the native input, including browser-owned overnight semantics. Step is stored as a normalized string: any or integer seconds 1–86400, default 60. A fractional numeric step within the supported range rounds to an integer. A formatted time that falls outside bounds or mismatches step remains visible; native validity marks the field invalid instead of silently substituting a neighboring time.

The host mirrors badInput, valueMissing, rangeOverflow, rangeUnderflow and stepMismatch into ElementInternals and shows an accessible warning. A guarded synchronization path preserves native edit behavior; actual native input/change events are re-emitted with detail containing the normalized value and real validity Boolean. Property assignment is silent. Named native form data carries the normalized string (including empty when an enabled field is empty); disabled host or fieldset contributes no value. Validation is separate from serialization.

Reset restores the first connected normalized value without resetting min, max or step. State restore accepts the serialized local string. The [consumer example](examples/consumer.html) deliberately uses a midnight-crossing range and exposes a local step selector so a user can observe native validity without assuming a time zone, date, scheduled event or connected machine.
