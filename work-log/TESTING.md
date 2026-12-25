# Work Log verification

[Pages run 51835743852](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51835743852) and the [twelfth browser suite](../tools/test-twelfth-controls.cjs) verified the original control at 1280, 390 and 320 CSS pixels. The new developer example and type file need their own hosted gate.

| Case | Actual expected state |
| --- | --- |
| Multiline and literal markup-looking text | exact normalized value; no injected markup node |
| Required empty, short nonempty | native validity flags and readable hint |
| Unicode clipping | no broken trailing surrogate |
| CRLF and CR | LF in actual retained text |
| User edit, then native commit | one meaningful input/change according to edit state |
| Programmatic edit and reset | silent, initial text restored under current limits |
| Disabled fieldset | actual named FormData omitted |
| Two instances | independent text, validity and event counts |

The new consumer supplies two genuine textareas. Edit one, verify the other retains separate data; read the local form; disable one fieldset and confirm omission rather than merely a visual change; restore and reset. Check literal newlines, focus, reduced motion, visible constraints and 320px output wrapping. Sample notes are fictional; no external persistence is expected.
