# Privacy Shield verification

The original source passed [Pages run 51835743852](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51835743852) with the [twelfth suite](../tools/test-twelfth-controls.cjs) at the three viewport widths. The new declaration and consumer require their own checks.

| Case | Expected actual behavior |
| --- | --- |
| Initial local invented sample | native password type; literal value remains internally |
| Show and Hide shutter by native input | actual native type and aria-pressed change |
| Shutter toggle | reveal-change only; no text input/change invented |
| Native text edit | normalized value, input and committed change |
| Empty required / max length | true native validity and clipping |
| Disabled | masks immediately, native field disabled, named form omitted |
| Reset | original sample and masked type restored |
| Independent companion | its own reveal and text state remain separate |

The new sample uses first and second invented labels, never actual secrets. Verify output only inclusion and length, separate edit/reveal counters, native visibility and reset, disabled fieldset omission and independent other field. Selection preservation is best-effort native behavior and additional browser-engine testing remains appropriate. No security or authentication claim follows from mask state.
