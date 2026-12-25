# Control Tray verification

The original command chooser passed [Pages run 51834226986](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51834226986), including the [eleventh suite](../tools/test-eleventh-controls.cjs) at 1280, 390 and 320 CSS pixels. New developer files require their own gate.

| Case | Expected actual observation |
| --- | --- |
| ArrowDown on native trigger | actual menu opens, first enabled receives focus |
| Disabled middle choice | visible but skipped by enabled-only navigation |
| ArrowDown from first | next enabled item receives focus, not execution |
| Enter | exact command detail once, closes and restores trigger |
| ArrowUp open / Escape | last enabled focused, Escape closes |
| Outside pointer | closes and outside target retains focus |
| Literal label resembling markup | plain native text, no image node |
| Duplicated IDs, disabled and empty | normalized set, unavailable trigger, no event |
| Programmatic reset/change | closes without executing a command |

For the new example, interact with both trays, verify independent counters, and confirm removing A's commands disables only A. A consumer should recognize known IDs instead of treating arbitrary label text as code. Verify native keyboard focus and pointer, menu hiding, aria-expanded, reduced motion and narrow width. No external command authorization or completion is claimed.
