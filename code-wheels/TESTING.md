# Code Wheels verification

The original source passed [Pages run 51835743852](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51835743852) and [the twelfth browser suite](../tools/test-twelfth-controls.cjs). New developer files are separately verified.

| Case | Actual expected behavior |
| --- | --- |
| Initial 0127 | leading zero retained in property and display |
| Previous first digit | 9127; next returns 0127, no carry |
| Native second digit select | changes actual second position, exact input/change pair |
| Length6 / length8 | correct count and right padding |
| Unsupported characters | all zeros, no authentication or verification |
| Disabled / reset | native controls blocked, named form omitted, initial normalized value restored |
| Two component instances | one label can change and resize without changing the other |

Check the new consumer with actual native selects and buttons. Verify repeated selection is silent, separate counters and outputs, local FormData preserves leading zero, first fieldset can be disabled independently, and reset restores initial label under current lengths. Run on 320px and desktop, review visible focus and reduced motion. Do not use actual credentials or authentication codes.
