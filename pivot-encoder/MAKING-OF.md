# Pivot Encoder: a rotary wheel over an actual integer lattice

## Detents are a value model, not arbitrary rotation

A recessed ring, individual marked detents, knurled wheel, visible pointer and copper increment/decrement tabs give the control the shape of an old rotary encoder. The centered number input provides a direct, native numeric route to the same value. The rotary pad is a focusable slider with accessible min, maximum, current value and readable index. No motor, controller or remote connection exists.

The configurable minimum is a normalized integer from −1000 through 999; requested maximum is normalized from −1000 through 1000, never less than the minimum in the effective model. Step is a positive integer from 1 through 1000. There are floor((requested maximum − minimum) / step) intervals. The effective maximum is minimum plus that interval count multiplied by step. For minimum 3, requested max 18 and step 4, actual detents are 3, 7, 11 and 15. Programmatically entering 17 snaps to 15; it does not create an impossible detent at 18.

The state is integer, and normalizing input first rounds a finite number then snaps onto the anchored lattice. A collapsed range has one reachable value and no rotary gesture. Invalid values normalize to the minimum. The visual pointer maps the lattice's normalized index across a 270° sweep from −135° to +135°. For the default 0–24 range, value 12 is centered. The ring draws at most 72 intervals (73 tick positions); denser configurations are clearly labeled as sampled detents, even though the numeric value remains exact. Tick density is not a limit on the model.

## Rotary pointer movement

The pointer target records its initial retained integer, angular position and fractional carry. Angle is obtained relative to the visible pad center, and motion too close to the center is ignored because angular direction is unstable. If the gesture begins near center, the first reliable later angle becomes its starting reference rather than a jump. Successive signed angle differences are wrapped into the shortest interval, including crossing −180°/+180°, so a small clockwise movement does not become a full inverse turn.

Each detent consumes 270 divided by the interval count degrees of carry. The truncated number of complete detents changes the actual bounded value; unused angular carry remains. At the default 24 intervals a quarter turn advances eight if the pointer trajectory provides a complete 90°, subject to rounding and the exact sampled movement. Pointer release commits once only if the final retained value differs from the initial one. Escape, pointer cancellation or lost capture restores the initial value with a rollback input if needed and no committed change. Reset, disconnection and disabling cancel drag state silently.

The physical wheel turns with the value; direct dragging suppresses decorative transition. Reduced motion removes animation and transition without changing the detent arithmetic.

## Other input routes and local form state

Arrow keys step the focusable rotary slider, Shift increases movement tenfold, PageUp/PageDown move ten steps, Home/End go to effective endpoints. Native plus/minus buttons are disabled at their corresponding endpoint. The native number field accepts direct entry. Valid intermediate numeric edits can emit input; the native committed change is compared with the original value at the start of editing. An empty field on blur returns to the retained value. No user event is fabricated for a programmatic assignment.

Named FormData contains the precise integer decimal string. Disabled fieldset or host prevents input and outer form contribution; native form reset restores the first connected index normalized against current constraints. State restoration accepts the serialized string. The [consumer example](examples/consumer.html) compares a non-divisible requested upper bound with the effective reachable maximum. It reads genuine local FormData, not a visual angle.
