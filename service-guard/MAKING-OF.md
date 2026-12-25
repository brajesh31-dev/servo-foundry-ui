# Making Service Guard

The arrangement is a hatch above a recessed orange actuator in a steel pocket. Diagonal orange cover stripes indicate the closed stage before the circular control becomes usable. The actuator is an ordinary native button, not an SVG with improvised keyboard handling. Its ring uses pathLength 1 and stroke-dashoffset from 1 to 0. The cover translates upward only when armed or confirmed; a pressed scale effect distinguishes sustained input from merely opening the guard. At confirmation the ring and lamp switch to the completed palette, while a separate status string says what occurred.

## State architecture

Private fields preserve armed, review, done, elapsed fraction and the single active pointer or key session. The start timestamp comes from performance.now and updates with requestAnimationFrame; duration is real input elapsed, not a manufactured application progress estimate. The guard cannot begin holding if closed, reviewing, confirmed, disabled or already holding. Each newly started animation sets fraction to zero; frame work only updates the ring and compares the fraction to one. Confirmation is separately guarded and sets done before stopping the gesture, preventing duplicate emission from a late release.

A pointer session is captured by the actuator button, and coordinates are checked against its current rect to cancel outside movement; capture release clears identifiers before browser lost-capture notification. The Space/Enter path ignores repeated keydowns, cancels on matching keyup, and blur stops any gesture. A visibilitychange listener stops when hidden; disconnectedCallback removes its own listener and cancels transient interaction. Reset is independent of the browser form system, because this control is not a form-associated element.

## Review versus hold

Opening shifts focus to the native hold button. Pressing Review alternative intentionally changes the visible stage, disables the hold button and focuses the explicit confirmation button. Cancel and Escape return to the closed state. This alternate route supports people who cannot sustain a press; it does not pretend to enforce human identity or guard permissions. The host application should still independently decide what a local confirmation means.

The final lamp color is reinforcement, not the sole state channel; the native buttons carry disabled state and expanded state, and role=status reports plain text. The review, confirmation and reset controls are hidden only outside their relevant phase. Reduced-motion settings remove decorative transitions while leaving actual hold timing intact. At mobile width the SVG scales with the slot and action buttons wrap. A narrow parent should permit intrinsic wrapping rather than offsetting the SVG with transforms from the outside.

## Boundaries

All fields are per instance; there is no saved session or machine connection. Hold completion is not a security or safety guarantee. Do not rely on browser timing or event payload as trusted proof of authorization. The art is original inline SVG and CSS; no external asset or audio is loaded. See [API](API.md) for the exact public surface and [testing](TESTING.md) for regression checks.
