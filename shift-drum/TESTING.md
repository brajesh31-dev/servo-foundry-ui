# Shift Drum verification

## Historical evidence and scope

The existing registry identifies commit `f21494aad3a3b8c9495285d85534925b30ab8e26` and [Pages run 51830418413](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51830418413) as historical evidence for the original 28-control preview at 1280, 390 and 320 pixels. That evidence predates these supplemental documentation, declarations and consumer example. Those additions require a separate check.

The existing [ninth browser suite](../tools/test-ninth-controls.cjs) drove the real native date input, checked the March 1 value and all roller text, and verified the actual native input/change event pair and valid Boolean. It exercises invalid leap dates, native range overflow, year 0001, disabled input, reset, genuine FormData and disabled fieldset exclusion. It also checks gallery overflow and page errors. Keep these checks intact.

## Component-specific regression matrix

| Situation | Assert |
| --- | --- |
| 2028-02-29, 2000-02-29 | Accepted literal strings; FEB, 29, four-digit year rendered. |
| 2027-02-29, 1900-02-29, 0000-01-01, malformed string | Normalized empty; empty drum placeholders; required validity if configured. |
| Valid date before min or after max | Date remains displayed; native underflow/overflow, not a substitution or a different day. |
| Clear native field | Host receives actual native event snapshot; required field reports missing with warning. |
| Native edit from 2028-02-29 to 2028-03-01 | Exact input/change payloads, correct independently changed digits; no timestamp or inferred shift record. |
| Programmatic value/min/max/required changes | Native editor, warning and form state synchronize; no fabricated user input/change. |
| Reset in a form | The first connected value returns; current constraint attributes persist. |
| Disabled host/fieldset | Native editor disabled; FormData excludes its name; no user mutation. |
| Multiple instances | Editing one must not alter another's value, digits, validity or motion. |

For the added [consumer example](examples/consumer.html), open it directly from its served component folder. Check initial valid data, clear date then check the invalid result, enter an out-of-range date, temporarily disable the fieldset and ensure the readout reports omission, then re-enable and reset. Keyboard-focus the native date field. Test the same sample at 390 and 320 pixels and with reduced motion. Assert no horizontal document overflow, no uncaught page errors and no network action beyond the local page and its resources.

For motion, inspect changed roller nodes after a native edit with no motion preference, then with reduced motion confirm no new animation is created while the selected date and text remain identical. Do not depend on one exact animation frame or a native picker's platform-specific visual appearance.
