# Serial Stamp verification

The original hosted 25-control gate [51828565010](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51828565010) at 8ec23aa9b3c661e4ded2acbd50c0f66907f776a2 passed actual form and browser tests across three viewport widths.

The [eighth interaction suite](../tools/test-eighth-controls.cjs) enters a literal markup-looking string and then changes focus to trigger the actual committed event. The test checks the exact property and displayed text, confirms there is no image element in the engraving, and verifies the one input/change event pair. Required missing and nonempty too-short values are checked through actual ElementInternals flags, and the native field's aria-invalid is inspected. Shrinking the maximum and assigning a string that would split a surrogate pair leaves only complete retained characters. Native disabled state and reset are verified. The separate form test reads actual FormData, verifies invalid constraint state and resets.

The consumer example provides actual valid/invalid form checking before reading local FormData. This is a fictional sample text field, not a secure serial number generator or machine command. Browser behavior and literal string handling should be retested after changes.
