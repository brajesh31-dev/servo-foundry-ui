# Making Vent Hood

The original mechanical access cover is a real slotted disclosure. The physical hood is the native button, not a decorative animation beside unrelated content. The real panel changes hidden state and the trigger updates aria-expanded. Its default slot keeps the application-owned nodes in the document without cloning or regeneration.

## Mechanical metaphor

The original SVG uses a 400×164 view box with a vent bed, lifted slatted cover, small latch and indicator. When aria-expanded is true the cover moves upward 47 units, scales vertically to .62 and becomes .72 opaque; the latch rotates 27 degrees. The textual OPEN/CLOSE marker and actual expanded state remain visible signals even without color or motion.

The panel has the --hood-panel CSS custom property for its background. Native button and content width shrink inside cards; caller-owned slot content remains responsible for its own layout and semantics. Reduced motion disables transition timing without changing selected state.

## Content and focus

Closing does not replace assigned nodes, so an edited input retains identity and value. Reopening displays that same content. The component does not store or persist user input externally.

When an enabled component closes programmatically, the source checks whether the current document active element is inside assigned content. If so it restores focus to the native cover button before hiding. Disabled state prevents direct activation but preserves visible content; a programmatic close while disabled does not promise to focus a disabled trigger.

## State and lifecycle

The open attribute and property represent actual disclosure, disabled controls trigger availability, and label normalizes literal text to 100 characters with a readable fallback. First connection captures the initial open state for reset. Native click including keyboard activation toggles once and emits a composed toggle event containing open as a Boolean; programmatic assignment and reset do not invent user toggles.

The [consumer example](examples/consumer.html) contains two independent hoods and an actual editable local field. Close from the assigned content, then reopen and verify retained value and identity. No ventilation equipment, sensor, network, sound or machine operation is connected.
