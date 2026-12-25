# Making Core Relay

The original compact robot illustration displays supplied state with its body rather than a separate dashboard badge. Head and arm transform origins coincide with the depicted neck and shoulder joints. The idle pose has a resting arm, working tilts head and raises one arm, error slumps and substitutes a clear exclamation mark for normal eyes, ready raises both arms and substitutes a check shape. Chest and antenna lamps reinforce distinct visual states. The working state moves a rectangle inside the side display in a 1.5-second repeating animation; it is intentionally not a percentage, process timer or sensor reading.

## Rendering and state

The valid function checks the four keys using own-property lookup, so unexpected strings do not become object-prototype keys. Each attribute update rerenders the robot class, heading, message and optional error-only acknowledgement button. The message setter normalizes nullish values to an empty string and slices to 240 UTF-16 code units; a direct attribute is bounded on read. The rendering path uses textContent, so strings representing HTML remain visible literal text. The decorative SVG is aria-hidden; the heading and text within role=status are the actual semantic state.

Only the acknowledge interaction maintains private state. Native button activation checks actual error, disabled and private acknowledgement state before committing; it updates feedback before emitting one acknowledge event. Subsequent clicks are ignored. A change of raw status or message attribute clears prior acknowledgement; assigning the identical attribute is not a fresh error. Reset explicitly clears acknowledgment, then writes stored initial status/message. First connection captures this baseline once and reconnect doesn't overwrite it.

## Accessibility and motion

The live region uses polite and atomic announcements to present heading/message together. The native button inherits keyboard activation; focus-visible outline has contrasting orange. The button is hidden in all non-error states. The disabled attribute controls interaction but does not freeze robot or status text; application updates may continue. Status has a textual label, literal message and pose/symbol, avoiding sole color dependence. Reduced motion stops the repeating working display animation and transitions; static pose still reflects the true state. It is important not to invent percentages or accessible progressbar semantics for a status display that has no measurable progression.

SVG viewBox scales with the available space, the message wraps anywhere and the parent layout can use ordinary text flow. The application should avoid excessively frequent updates that overload live announcements, and should deliberately move focus if its own action hides an acknowledged error button.

## Boundaries

There is no network, AI model, polling, actuator, persistent acknowledgement storage or automatic status lifecycle. The illustrated bot's working pose is a presentation of input from the app. Error acknowledgement is neither a permission grant nor recovery; only owning app may assign ready. All artwork is code-authored inline SVG. [API](API.md) lists actual contracts; [testing](TESTING.md) distinguishes historical source evidence from new consumer verification.
