# Tool Rack Gauge: a cumulative reading from one native radio choice

The original tool-rack mechanism presents one recessed bay for each possible integer choice, including a distinct zero bay. The shape inside zero is a crossed empty plate; positive positions use a code-authored tool silhouette. The metal housing, socket outlines, seated tool and lamp create a meaningful visual distinction between a filled prefix and the single committed rating.

The rating is not a multiselect checklist. Each physical bay contains one actual native radio in a shadow-root-local group. Exactly one is checked at any time. If the rating is three, bays one through three are seated and lit, but only radio three is checked; radio one and two are not separately selected. At zero no positive bay is filled, yet the zero radio is checked and the named form value is the decimal string 0. The explicit zero avoids treating a legitimate score as missing data.

## Geometry and normalization

Maximum rating is an integer one through ten, default five. The value is normalized to an integer zero through that current maximum. The shared helper rounds finite numeric input before clamping; invalid/missing input falls back zero. A maximum change rebuilds the exact max+1 native controls (including zero). The getter exposes the clamped rating immediately even if the raw value attribute was higher. If a higher maximum is later restored without overwriting that raw value, its original higher rating can become exposed again; application code may explicitly assign the normalized current value after narrowing to retain the clamp.

Each bay embeds an original SVG with a recessed rectangle and lamp; CSS derives the seated tool and indicator from the explicit data-filled flag. The component recomputes the flags using i>0 and i≤current rating. The checked radio independently controls the actual selected bay. Tool motion and lamp color are decorative consequences, not the source of truth. The label beneath each bay and separate rating readout remain visible. Auto-fit columns wrap when the rack grows or the viewport narrows. Reduced motion removes the transitions while preserving the exact flags and radio selection.

## Native interaction and form state

The fieldset legend describes the local rating group. Native input overlays each illustrated bay and handles Tab, directional radio navigation, Space and pointer click. Each option has an explicit accessible name: “No rating” for zero, “Rating N of max” otherwise. The native shadow input event is stopped; the native change handler commits only a genuinely new checked value and emits exactly one composed input then one change containing the normalized numeric rating.

Programmatic assignments synchronize checked state, flags and form data without fabricating user events. A dimensions rebuild preserves focus where possible; disabling actual native radios prevents mutation. Host name determines the outer FormData field; internal radio name only groups this shadow root. Native fieldset disabling excludes the host. Reset restores the first connected normalized rating under the current maximum, not the original maximum attribute. Serialized state restores the decimal value.

The [consumer example](examples/consumer.html) places two actual named ratings in one form. This demonstrates explicit zero, independent checked groups and real FormData without interpreting the drawn sockets. The example remains wholly local, with no tool or machine integration.
