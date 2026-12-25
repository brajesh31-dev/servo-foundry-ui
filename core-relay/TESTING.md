# Core Relay verification

The existing [third browser suite](../tools/test-third-controls.cjs) checks default idle, app buttons set working/error, literal HTML-like message (no injected image), one acknowledgement event while status stays error, direct status ready, app reset to idle and no page errors/overflow. It runs 1280, 390 and 320 viewports, last with reduced motion.

The [registry](../registry.json) reports historical 43-control preview commit 3157203e72f0fcc4b2d9de672510895f6ce91611 and Pages run 51839056926. This does not constitute hosted testing of these new files.

| Regression | Expected outcome |
| --- | --- |
| unknown or omitted status | idle; no acknowledgement |
| working held indefinitely | Still working; no automatic ready |
| explicit error with literal markup text | Text unchanged except length cap; no DOM injection |
| message greater than 240 UTF-16 units | Getter and rendering bounded |
| acknowledge with empty message | Event payload empty message, visible fallback |
| acknowledge twice | Exactly one event, status still error |
| assign identical raw message after acknowledgement | Still acknowledged, no duplicate |
| change message/status attr then return error | A fresh acknowledgement possible |
| disable error control | Button disabled, application still owns status |
| reset after several status changes | First connected status/message; acknowledgement cleared |
| two separate elements | Status and acknowledgement independent |
| reduced motion | Static pose and text truthful; no repeating pulse |

In [consumer](examples/consumer.html), use the four app buttons, inspect state; acknowledge an error, try reassigning the same message, then set a new error message and acknowledge again. Reset restores first status and clears the example log. Disable and drive app assignments to error; button cannot act. At 320/390/1280 viewport widths inspect output wrapping, live region, focus, no overflow and motion preference. Screen reader quality requires manual verification.

New consumer syntax and link checks run locally; hosted browser and compiler checks pending.
