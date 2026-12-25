# Joint Envelope: an ordered abstract angle pair

## The graphic represents a local mathematical interval

The original circular face is a fictional angle display. It uses a marked arc and two direct manipulator handles in the same SVG coordinate frame. The abstract domain is −135° through +135°. The lower handle and upper handle have different radial distances (74 and 92 logical pixels); hence equal angles can still be distinguished and selected. The highlighted interval is an actual sector between the bounds, not a fixed visual decoration.

The drawing maps each endpoint a to x=160+sin(a)×r and y=142−cos(a)×r, using the logical center (160,142). The interval path uses radius83 and the SVG large-arc flag only when upper−lower exceeds 180°. Equal endpoints produce an empty path; the state remains a genuine zero-length interval. The full ordered abstract domain results in a 270° visible arc. The endpoint arms and signed numeric readout follow the retained numbers.

These are generic display geometry and interval interaction, not equipment motion limits, real physical calibration, hardware control or weapon functionality. No input is transmitted beyond the local element.

## Normalize an invariant, not two separate conflicting states

The public value is a fresh object containing lower and upper. Both stay in the fixed domain. Step is a normalized positive integer 1–30 and must divide the domain's 270-degree span, otherwise effective step is 5. Each endpoint snaps on the lattice anchored at −135. Pair assignment sorts reversed bounds; assignment to a single endpoint clamps against the other rather than crossing it. In malformed direct attributes, the lower getter is constrained to the normalized upper, so the exposed pair never has lower greater than upper.

Two independent native range controls make keyboard access and actual numbers available without the picture. They use the same full domain and effective step; the host enforces the pair invariant when one moves. The text readout displays signed lower, upper and interval magnitude. The radial SVG is aria-hidden and the native range inputs have separate meaningful labels.

## Pointer, cancellation and event commitment

A pointer starts on a particular radial handle and captures the pointer on the SVG. The current screen coordinate is transformed back to SVG logical coordinates using the screen transformation matrix. Very near-center points are ignored because their angular direction is unreliable. The direct gesture accumulates signed wrapped changes in angle instead of introducing a discontinuity when angle crosses ±180°. Raw accumulated angle is clamped to the fixed domain, then uses the same snapped single-endpoint setter as native input.

Genuine value changes emit composed input snapshots. On pointer release one change is emitted if the final pair differs from the initial pair. Pointercancel or unexpected lost capture restores the initial pair and, when different, emits an input rollback without a change. Disabled state cancels the active gesture silently. Separate native ranges retain their own dirty marker and emit change on native commitment after actual input. Assignments are silent.

The handle transform, arm geometry, arc and text all come from the same pair. A direct drag disables decorative settling transitions; reduced motion removes them as well. The actual ordering and angular values never depend on CSS animation.

Named FormData contains one JSON string, such as {"lower":-30,"upper":30}. Reset restores first connected endpoints normalized under current step. Serialized state restore accepts the JSON pair. Disabled host or outer fieldset excludes the form field. The [consumer example](examples/consumer.html) lets a user compare actual endpoint editing, zero-length intervals and form values using only the fictional local model.
