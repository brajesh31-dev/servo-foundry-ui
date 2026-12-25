# Lens Calibration: one split over two registered fictional specimens

## Coordinate registration is what makes comparison real

The illustrated optical window uses two original code-generated SVG specimens within one 500 × 240 viewBox. Both layers depict the same fictional target silhouette, rectangular base, internal trace lines, nested rings and center marker. They share a 440 × 172 visible viewport and coordinate origin. The unaligned drawing sits below the calibrated drawing and is deliberately offset/rotated slightly, with warmer tones and heavier traces. The calibrated layer is the aligned, teal-toned version of the same abstract subject. Neither layer is an external photograph, video, external stock image or real optical calibration procedure.

A separate SVG clip path confines both images to the window. The upper, calibrated drawing is clipped again to a rectangle rooted at x=30. Its width is percentage × 4.4 logical pixels. Thus 0% exposes no calibrated drawing, 50% exposes half of the 440-pixel window, and 100% exposes all of the upper specimen. The unaligned drawing never moves to fake a before/after comparison; both layers stay registered and only the reveal boundary changes. The visible carriage and vertical divider are translated to x=30+width so the direct interaction and split stay aligned.

The native range input overlays that window. Its width and relative positioning account for the native thumb width, corresponding to the physical carriage across the reveal area. A person can drag or use native keyboard commands rather than relying on inaccessible SVG pointer events. The actual source is a single independent classic script with embedded SVG; the graphic contains no external resources or timers.

## Normalize and commit the actual percentage

The public value is a number clamped to 0–100. Missing/non-numeric values default to 50; values snap to the effective step. A requested step is normalized to an integer from 1 through 100 and must divide 100, otherwise the effective step is 1. This ensures both endpoints remain reachable. Form data carries the resulting decimal string, not a color, image or coordinate. Both percentages appear as readable text and as aria-valuetext, so color vision or a hidden SVG does not determine usability.

Native input changes synchronize the clip width, carriage transform, input value, complementary readout and form data. The component stops the native shadow event, emits one composed input event on actual value changes, and emits change on the native commit if any change occurred during editing. Assignments to the host property/attribute are silent. Disabling disables the native range and excludes the form field; native reset restores the first connected percentage under the current effective step. Serialized state restoration accepts the string.

Reduced motion cannot affect what portion of each specimen is visible. Interaction is immediate and no artificial image transitions or intervals are needed. Inspect the actual clipping rectangle and carriage, as the split is functional rather than merely a picture of a slider.

## Local consumer

The [consumer example](examples/consumer.html) puts the actual range in a named form. A user can move the divider, inspect preview and commit events, read the exact form percentage and reset the initial value. A second control is not needed to fake the image comparison; the two layers are already inside the same component. No measurement or real machine calibration is performed.
