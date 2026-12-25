# Calibration Comparator: two independent fictional integer samples

## Read the actual pair, not a constrained interval

This original illustrated comparison panel has two recessed vertical columns, a central signed pointer, and two separate real native number editors. The orange column represents A; the teal column represents B. The central pointer and text report exact B−A. The samples are not lower/upper endpoints and are not complementary allocations: either may be larger, both may be equal, and changing one never forces a change in the other.

The implementation normalizes both samples onto the same configurable integer lattice. Minimum is an integer between −1000 and 999. The requested maximum is normalized to −1000 through 1000 and constrained not to fall below the minimum. Step is integer 1–1000. The effective maximum is min + floor((requested max − min)/step) × step. For min3, requested max18, step4, the reachable values are 3,7,11,15. Both A and B normalize independently by rounding, snapping to this lattice and clamping. Unsupported input falls back to min. Partial object assignments preserve the other current normalized sample.

Because the model uses integers, B−A is exact without a floating-point rounding policy. A=35, B=60 yields +25; changing A alone to65 yields −5; setting B=65 yields zero. The difference is a derived readonly property and is not independently assigned or parsed from the drawing.

## The drawing faithfully represents the samples

For a nonzero effective range, the height of each colored vertical column is 110 × (sample−min)/(max−min). Its lower edge remains fixed at y=171; the upper y is 171 minus height. Each panel therefore rises independently from the same normalized baseline. The middle pointer rotates by (B−A)/(max−min) × 90 degrees around its fixed center. A negative difference moves left, a positive difference right and equality centers the pointer. A degenerate range yields zero column heights and centered pointer. Geometry is a local mathematical visualization in an original vector panel, not a real calibration diagram or actuator feedback.

The visible signed text remains authoritative regardless of decorative transition. The color contrasts distinguish columns, but actual labels and number inputs communicate A/B without depending on color. Reduced motion removes presentation transitions and does not alter sample arithmetic.

## Native editing and commit behavior

Each native spinbutton has an accessible sample label and the same effective min/max/step. A focus/edit-start map captures the pair at the beginning of a native edit. A nonempty valid native input updates the corresponding sample and emits an input snapshot only if actual state changed. Invalid intermediates buffered by the native editor do not commit immediately. Native change snaps a nonempty number, restores the retained display if appropriate and emits change if final pair differs from captured start. Empty input on blur restores the retained value. The other sample is not a secondary bound or constraint.

Host events bubble and cross the shadow root; detail contains the exact new value pair and derived signed delta. Programmatic assignments are silent, including changes to bounds and step. Named FormData records the two actual numbers as one JSON object; the difference is derived and is not separately submitted. Disabled host/fieldset disables native editors and omits the host. Reset restores the first connected normalized pair under current constraints; serialized form state accepts its JSON pair.

The [consumer example](examples/consumer.html) demonstrates actual independent samples, the signed delta and local JSON form data; reset readout is sampled after the native default reset action. This is intentionally fictional UI, not a real calibration tool, equipment safety instruction or connected control.
