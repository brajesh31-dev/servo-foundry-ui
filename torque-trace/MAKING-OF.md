# Making Torque Trace

The mechanism is an original fictional bench instrument. Its probe traverses an actual chart of caller-supplied finite numeric samples. It is not a generated waveform, random animation, telemetry feed or calibration method. The green trace, orange probe, guide line and selected value synchronize with one state.

## Coordinate model

The original SVG has a 400×234 view box. The plot starts at x44 and ends at x356, y48 through y174. With N samples, x(i)=44+312i/(N−1); a single sample uses x200. For distinct min/max values, y(v)=174−126(v−min)/(max−min). A constant set uses y111; this prevents division by zero. The polyline, cursor translation and selected dot use three-decimal coordinates. The min/max labels show actual extreme numeric values.

The native range's integer position is the canonical index. Its accessible value text names both position and value. An array [0,10,20] at index1 therefore has the probe at x200 and dot y111, with actual value10. Programmatic replacement recomputes coordinates and clamps the exposed index rather than leaving the visual probe invalid.

## Data normalization

Input arrays accept finite JavaScript numbers only. The implementation retains at most the first 64 valid samples and bounds them to ±1,000,000. Invalid or empty normalized data uses the original seven-number default. Getters return a newly parsed or copied array, so mutation of a returned array does not secretly edit the instance.

An index is floored and clamped to an available position. One sample disables the range because there is no meaningful alternative. The optional label attribute customizes the native range name. There is no label property on this component.

## Event and lifecycle

The native range belongs to the shadow root. Native input/change are stopped at the internal control and re-emitted as separate composed events containing a fresh index, selected value and normalized sample array. Programmatic setters and reset do not emit user interactions. Reset restores the first connected index subject to the current dataset, not a previous dataset.

The SVG is aria-hidden. Keyboard navigation uses the actual range and focus styling, not an added overlay. Reduced-motion mode suppresses decoration while preserving the actual coordinate and accessible state. The [consumer example](examples/consumer.html) demonstrates two independent arrays. No external chart dependency, equipment connection, network or sound exists.
