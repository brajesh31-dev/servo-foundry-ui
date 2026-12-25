# Service Guard verification

The existing [third browser suite](../tools/test-third-controls.cjs) exercises closed/armed/confirmed transitions in Chromium at widths 1280, 390, and 320; 320 has reduced motion. It sets a 500 ms hold, proves a short Space release and Escape produce zero confirms, exercises explicit review and compares the emitted detail, resets, holds a key continuously until confirmed, then checks event count and hold method. It also disables an armed instance and asserts the actuator is unavailable. The suite checks no page errors and horizontal overflow at each width.

The [registry](../registry.json) records a historical 43-control preview commit 3157203e72f0fcc4b2d9de672510895f6ce91611 and Pages run 51839056926, with these three widths. It is historical evidence, not a claim that these new documents or consumer have been hosted-tested.

## Additional targeted regression cases

| Setup/action | Assertion |
| --- | --- |
| omitted duration, invalid string, empty string, 42, 9000 | Effective holdMs 1300, 1300, 500, 500, 5000 |
| pointer down then outside, cancellation, lost capture or release before hold | No confirm and fraction resets |
| hide page or blur actuator during hold | No confirm, no stale active animation |
| change holdMs while holding | Cancel old session; armed guard remains open |
| finish hold then key/network-independent late release | One confirm total; value remains true |
| review then Cancel or Escape | Closed unconfirmed, no event |
| reset after completion | false value and armed; no confirm |
| disable before completion | armed closes, press disabled, no confirm |
| two separate controls | Reset/duration/confirmation isolated |
| confirmed then disable/reconnect | Completed value retained until explicit reset |

Open [consumer](examples/consumer.html) under the local static server. At 320/390/1280 and both motion preferences, use the review route and sustained keyboard route separately; check counts and literal event detail; reset the guard, then disable/enable and verify no event from assignment. The output should wrap, and Tab/Enter should allow all visible native actions. No network or hardware is involved. Verify a screen reader announces the phase text; do not equate automated role checks with comprehensive assistive technology testing.

New consumer syntax and links are checked locally; host compilation, pointer edge cases and new example browser verification remain pending.
