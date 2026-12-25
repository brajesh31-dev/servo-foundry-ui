# Sensor Wake verification

The existing [fifteenth source browser suite](../tools/test-fifteenth-controls.cjs) verifies idle has progress hidden and rotor animation none; explicit busy sets progress visible semantically without a value, exact BUSY · DURATION UNKNOWN text and appropriate rotor animation; explicit idle hides progress and stops motion; no input/change events. The same suite includes a named sensor in a real form, confirming its absence in FormData and native form reset doesn't alter app-owned state. At 320 reduced motion suppresses CSS sweep.

Historical registry evidence: [registry](../registry.json) records 46-control commit d8b4c8389fa0f2f505ef6389e27b334d00b1a348, Pages 51840808686, at 1280/390/320 widths. New example and docs have not yet passed hosted verification.

| Targeted regression | Expect |
| --- | --- |
| omitted busy, direct busy attribute or boolean property | false initially; presence true, false removes |
| remain busy indefinitely | No auto transition or percentage |
| label whitespace / literal markup | fallback / displayed literal text |
| reset after changing label and busy | First connected busy, new label retained |
| native form reset | No change to app-owned busy |
| disconnect then reconnect | Initial snapshot stays first connection |
| two instances with different flags | Independent state and progress |
| reduced motion busy | sweep animation none; progress not hidden semantically |
| idle after busy | no ongoing sweep, progress hidden |

Open [consumer](examples/consumer.html), use busy/idle/reset and revise label, confirm output reports the app assignments; the activity can remain busy while no task is running, because it is a fictional display sample. At 320/390/1280 test both motion preferences, wrapping and actual accessibility tree. Automated role checks alone cannot establish screen-reader quality. New consumer inline script and links are locally checked; hosted browser and type compilation pending.
