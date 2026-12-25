# Paint Cartridge verification

The first hosted revision containing Paint Cartridge was 8ec23aa9b3c661e4ded2acbd50c0f66907f776a2. [Run 51828565010](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51828565010) passed the eighth component suite at 1280, 390 and 320 CSS pixels.

The actual [browser regression](../tools/test-eighth-controls.cjs) begins at #168b77, fills the native color selector with #d7854b and checks the property, two actual SVG fill attributes and readable uppercase hex. It verifies one input and one change event with the exact lowercase color. A programmatic uppercase value normalizes and an invalid shorthand falls back, without fake events. Disabled toggles the native input. Native form data and reset are validated in an isolated form.

The two-pigment consumer example exercises real separate names and app assignments and reads both fields. The system color picker itself varies by operating system and browser; the browser test changes the native value without certifying the entire native chooser interface. Reduced-motion mode preserves fills and state. No remote paint process or third-party image is used.
