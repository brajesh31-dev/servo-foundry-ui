# Inspection Queue verification

## Historical evidence and scope

Registry source evidence is `3157203e72f0fcc4b2d9de672510895f6ce91611` and [Pages run 51839056926](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51839056926), earlier hosted 43-control preview at 1280, 390 and 320 pixels. New declaration, guides and expanded consumer example are not covered by that historical run.

The [thirteenth browser suite](../tools/test-thirteenth-controls.cjs) verified real gallery record content at page1, clicked Next to page2, chose page4 and confirmed a single final record and aria-current, then used Home to return to first. It asserts the three exact input/change event pairs and total pages. It verifies 12-page window 5–9 at page7, shrinking to one page, endpoint disables, and inclusion of other form controls while pagination remains absent. It checks actual gallery content rather than only the carriage.

## Regression matrix

| Situation | Assert |
| --- | --- |
| One page | Index1, one aria-current plate, all first/prev/next/last disabled. |
| First/last of many pages | Correct endpoint disabled group, real carriage x44/416. |
| Page7 of12 | Actual five plates 5..9, page7 current. |
| Previous/Next and direct plate | Exact index and one ordered input/change pair; no duplicate on current page. |
| Home/End, ArrowLeft/Right on focused button | Select intended bound/neighbor, focus current visible plate. |
| Total shrinks below current | Exposed page clamps immediately; no user event; application may persist clamped value. |
| Programmatic value alias / reset | Native plate/current state and carriage synchronize silently. |
| Disabled | Every native button disabled, no user commit. |
| Two instances | Independent page index/window/focus. |
| Native form with host name | No form entry; navigation isn't a form value. |

Open the new [consumer example](examples/consumer.html) with eleven fictitious records, initially three items per page. Verify page1 first three, page4 final two, change page size to two and inspect new total and correct slice. Changing page size assigns both total and retained page explicitly, then redraws because programmatic component changes are silent. An application Reset button calls reset and redraws. Add this example to actual hosted verification without replacing the existing gallery suite.

Test keyboard and pointer, 320/390 widths, reduced motion, no horizontal overflow or uncaught page errors. The carriage CSS transition can be omitted in reduced motion; compare exact retained page, actual plate labels and actual displayed local list, not one animation frame. No network is required.
