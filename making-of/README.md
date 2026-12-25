# Making the first four mechanisms

These are original browser-native vector renderings and physical control experiments. Their purpose is to test the control metaphor, semantic state and actual interaction before expanding the full art direction.

## Coordinate systems

- Iris Coupler uses a 500×245 fixed art viewBox. A stable case contains independently translated side and vertical jaw groups, with a central rotor rotating around its own hub. Contact color and text follow the Boolean state. Reversal is handled by CSS state transitions, not a second artificial event.
- Optic Gantry uses the same stage ratio. Its range value moves a complete carriage by `(value - 50) × 3.36` drawing units. The rail's marked stops correspond to the native range endpoints. A transparent native range hit surface carries pointer/keyboard interaction; the SVG carriage is the visible thumb. The center beam follows the entire moving group.
- Tool Dock has four independently drawn housings, original icons indicating sensor, clamp, probe and brush and individual native checkbox overlays. Checked module translations move in grounded slot coordinates. Each SVG's defs are uniquely scoped within a shadow root.
- Bench Assembly uses a fixed bench and original separate base, left arm, right arm and optic head. The externally supplied number enables stages at 25/50/75/100. It tracks the actual numeric value in real progressbar and visible status, not unverified build work. The sample run simulates local increments only, and exposes pause, step and reset.

## Render and rights

The original rendering is inline SVG and CSS, with procedural gradients, bolts, patterns, geometry, separate moving groups and local responsive styling. No external art or audio was generated, downloaded or copied for these previews. No source or visual identity of the four reference kits was reused. MIT covers the original software only and provenance remains explicit.

## Iteration

Keep the real control and registered moving geometry the source of truth. Later visual refinements should preserve tested behavior, real hit targets and independent focus, add physical depth only where it improves the control, and use separate source/test patches with actual browser verification. Do not declare a visual quality pass from SVG syntax alone.
