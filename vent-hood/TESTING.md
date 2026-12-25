# Vent Hood verification

The [eleventh suite](../tools/test-eleventh-controls.cjs) verified the original disclosure at all three viewport widths. [Pages run 51834226986](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51834226986) is historical exact evidence, not verification of the new example.

| Scenario | Expected actual state |
| --- | --- |
| Initially closed | input hidden; aria-expanded=false |
| Native Space / click | opens and emits a composed toggle true |
| Edit actual assigned input | original node and typed text remain local |
| Programmatic close from assigned button | enabled trigger receives focus; panel hidden |
| Reopen | same input and exact value remain |
| Disabled while open | trigger unavailable, panel still visible |
| Reset | first connected state restored silently |
| Independent companion | its own initial state and content retained |

The two-hood example proves node identity and text after programmatic closing and reopening. Test accessible region, native focus, disabled behavior and independent initial state. Verify narrow viewport and reduced motion, no overflow or page exceptions. Additional touch and assistive technology review remains valuable.
