# Repair History verification notes

The seventh source batch was deployed at b9560a02acf51f975f9bf20d63e7925b30ad582b. [Pages run 51826988217](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51826988217) passed the three viewport suites including the actual ordered history.

## Native interaction regression

The gallery begins with the three notes Inspection opened, Panel label drafted, and Record filed, at the final index. The browser test asserts redo is initially disabled, clicks Undo to the middle note and presses Space to reach the first. At that boundary Undo disables and focus moves to the usable Redo control. Enter advances to the middle record. The test then records New local branch and asserts the exact array, not an arbitrary current string: the old future Record filed has been removed and Redo is disabled. It captures actual input/change detail direction and active note in sequence.

Additional tests mutate a copied snapshots array and prove the mutation does not enter component state, append a literal markup-looking string without producing markup, add 40 local sample notes and verify the retained history is capped at 32 with the actual latest record visible. Disabling blocks both buttons and reset restores the original sequence. The test checks browser page errors and overall horizontal overflow.

## Read the actual state

The separate consumer example displays selected note and full branch together. It intentionally records an alternative only after rewind, then resets to the original sequence. Test trace expectations are exact and meaningful: a disabled redo or visual spin alone would not prove branch deletion. The root suite is [test-seventh-controls.cjs](../tools/test-seventh-controls.cjs).

Only actual local history navigation is covered. No equipment service record is verified; no remote undo or saved record is implied. Repeat relevant browser and form-independent state tests after source changes.
