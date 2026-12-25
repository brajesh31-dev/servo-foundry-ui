# Job Docket verification notes

The seventh hosted suite at b9560a02acf51f975f9bf20d63e7925b30ad582b passed [Pages run 51826988217](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51826988217), including native checkboxes and real repeated form data at desktop and mobile widths.

## Local checkbox behavior

The gallery begins with inspect selected. Space activates the Review draft checkbox, producing canonical inspect and proof and progress 2. Mark all commits the complete four-item order and disables that bulk action; focus transfers to Clear all. Enter clears actual values and moves focus back to Mark all. Pointer activation of Inspect sample then restores a one-item selection. The test checks the exact sequence of input/change events and completed counts. Programmatic assignment with duplicates and unknown IDs normalizes into canonical order. Disabled state blocks native interaction and reset restores initial values without forging user events.

## Native form semantics

A second regression creates a real local form with a named component initialized to file and inspect plus invalid duplicates. New FormData must contain inspect and file in canonical order, not one comma-separated string. The property update changes the selected list, name update moves the repeated fields under the new field name, and genuine form.reset restores the initial array. A disabled fieldset excludes all entries. No network submission occurs. The separate consumer example includes two independently named dockets and tests that disabling only the first leaves the second enabled.

The actual test source is [test-seventh-controls.cjs](../tools/test-seventh-controls.cjs). These tests do not assert that fictional tasks were truly completed, nor do they certify all keyboards, assistive technologies or devices. Recheck the relevant components and exact hosted source after edits.
