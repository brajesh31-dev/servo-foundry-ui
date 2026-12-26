# Verification plan

A standalone fixture is exercised by `tools/test-punch-tape.cjs` at 1280, 390 and 320 CSS pixels. Reduced motion is enabled at the narrowest width. The actual runtime should render a sequence of independently derived hole patterns and permit insertion at the current cursor position rather than only appending.

The test checks:
- native form submission and reset;
- actual button clicks and keyboard input;
- movement without value changes;
- insertion at an interior index and removal of the previous token;
- event detail and mutation isolation;
- capacity limits and disabled form submission;
- independent instances and narrow overflow behavior.

No browser pass is asserted before the hosted workflow succeeds.
