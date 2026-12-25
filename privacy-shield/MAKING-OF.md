# Making Privacy Shield

The fictional shutter is a real native button that changes a local sample input's actual native type between password and text. It illustrates masking as a display choice only. This component is not encryption, authentication, access control or protection for secret values; do not enter real secrets.

## Actual retained text and displayed mask

The one-line sample removes CR and LF and clips to the configured UTF-16 maximum, 1–128 with default48, without retaining a broken trailing surrogate. Required can make empty sample text invalid. The actual host attribute, native input and named FormData still hold the literal sample even when type password masks the visible display. The consumer must never treat mask glyphs or the animated shutter as a security boundary.

## Native button and event separation

The shutter's native button controls actual type and aria-label/pressed state. Its original mechanical panels move in opposite directions according to the real revealed state. On an accepted user toggle it emits reveal-change with a Boolean, never a fake text edit. Native user text edits emit input and commitment change; programmatic assignment is silent. The implementation attempts to preserve selection across native type changes. Disabled state forces masked display and prevents direct editing; reset and state restoration also mask again.

## Local sample integration

ElementInternals reports actual required validity and named value; disabled fieldset data is omitted. The [consumer example](examples/consumer.html) uses invented sample labels and only reports whether a field was included and its lengths plus local event counts. Never duplicate sample text in the example output. Reduced motion changes decorative shutter animation only, not mask state, native accessibility or validation. There is no external storage, transmission, authentication, actual hardware or sound.
