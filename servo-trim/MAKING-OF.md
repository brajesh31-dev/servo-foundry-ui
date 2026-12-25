# Servo Trim: one logical vector, direct gimbal travel and native axis control

## Geometry is a projection of the actual vector

The gimbal uses an original square travel zone inside a circular recessed housing. Four alignment screws, ring divisions, crosshairs, a copper-edged knob and visible linkage establish a physically recognizable local vector control. No external artwork, generic result card or actual machine is involved. The permitted SVG travel square is 120 × 120 logical pixels centered at (160,160). The knob center moves by x/limit × 60 horizontally and −y/limit × 60 vertically, accounting for the screen's downward-positive y axis. The linkage path begins at the same center and ends at the exact projected coordinates.

The visual plate has a transparent focusable pointer travel area positioned over that square. Pointer coordinates relative to its actual responsive bounding rectangle normalize from −limit to +limit on x and the reverse on y. Coordinates outside the square during pointer capture clamp to the valid model. The two signed axes remain independent; there is no artificial radial clamp, so opposite corners are genuinely reachable while still fitting the circular housing.

The public value is a fresh object with x and y. The limit is an integer 1–1000, default 100. The requested positive integer step must divide the limit; otherwise the effective step is 1. This preserves the signed endpoints and center on the same native range lattice. Invalid axes normalize to zero; finite values round, snap and clamp. Assigning only x or only y leaves the other current coordinate unchanged. Both attributes are updated within a synchronization guard so a single logical vector assignment is reflected coherently.

## One commit model shared by three interaction routes

The direct travel pad captures a pointer and remembers the complete pre-gesture vector. Down, move and the final pointer-up coordinate update actual state and emit input on genuine value changes. Change occurs only once on release if the final vector differs from the start. Pointer cancel, unexpected lost capture or Escape restores the start value and emits a rollback input if necessary, without a change commit. Disabling, disconnecting or explicit reset cancels stored drag state silently rather than manufacturing a user interaction.

The pad has a visible focus outline and accessible group name. Arrow keys move one effective step, Shift multiplies by ten, and Home centers both axes. Each accepted keyboard command emits input/change. The two native range controls separately expose X axis calibration and Y axis calibration. The native range start map records the original vector across input events; a native change commits only if final state differs from that start. The center button is another intentional command to the same vector, not a different reset mechanism.

The SVG knob CSS translation and connector line use the same projected coordinates. Transition is omitted during direct dragging; reduced motion disables decorative transitions while keeping the exact value. Range inputs, signed text and visible focus are available independently of SVG color.

## Form integration

The named host serializes the actual vector as JSON, such as {"x":25,"y":-10}, including normalized signs and endpoint values. Fieldset disabling prevents native actions and excludes the host from FormData. Native form reset restores the first connected normalized point under the current limit/step, not necessarily an old configuration. Serialized state restore accepts JSON; invalid state is ignored. Programmatic changes are silent.

The [consumer example](examples/consumer.html) distinguishes the transient preview from committed values by displaying input and change snapshots and reading actual local FormData. Try pointer movement followed by Escape, then an intentionally committed keyboard change. Nothing is sent to any actuator or external service.
