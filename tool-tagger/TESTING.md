# Tool Tagger verification

The initial 25-control hosted gate [51828565010](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51828565010) at source 8ec23aa9b3c661e4ded2acbd50c0f66907f776a2 passed all three viewport sizes.

The [native interaction test](../tools/test-eighth-controls.cjs) starts with Caliper and Brush, adds a whitespace-normalized tag, rejects a case-insensitive duplicate, then adds literal markup-looking text. No image element is rendered. Removing Brush restores focus to the text field, and Backspace on empty draft removes the last literal tag. Reducing the limit to the existing count disables Add; pressing Enter with additional draft text keeps the exact committed list and reports full. The event array contains only successful add/remove pairs with actual lengths.

The test also checks normalized Unicode duplicates, required-empty validity, disabled textbox, reset and actual repeated native form values. The consumer example reads form validity and repeated fields, toggles a disabled fieldset and restores initial tags through actual form reset. It uses no printer, inventory server or external service. Retest keyboard focus, form association and overflow when changing the rack structure.
