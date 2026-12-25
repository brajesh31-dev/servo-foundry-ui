# Inspection Timer verification

## Existing source evidence

The source registry records commit `f21494aad3a3b8c9495285d85534925b30ab8e26` and [Pages run 51830418413](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51830418413) as historical hosted evidence for the 28-control preview at widths 1280, 390 and 320. These new declarations, documentation and consumer example are not part of that historical run.

The [ninth browser suite](../tools/test-ninth-controls.cjs) exercised a two-second timer: real button start, pause after a short elapsed interval, a paused wait longer than the original duration, exact frozen remainingMs and zero completion events while paused. Native Space resumed, a bounded condition waited for finished, and completion payload was checked exactly. The suite also reset before expiry, changed duration while running without falsely completing, blocked a disabled start and reconnected a detached one-second timer after its deadline, obtaining finished, exact zero and one completion. Preserve those checks rather than weakening elapsed assertions into a purely visual test.

## State and deadline test matrix

| Situation | Assert |
| --- | --- |
| Newly configured 2 s | Idle, remainingMs 2000, value 2, full progress and no completion. |
| Start accepted | Running, true, change action start; sample is nonnegative and near/below 2000 ms. |
| Repeated start while running | False, no duplicate change/deadline. |
| Pause before expiry | True, paused, stable exact remainingMs across a wait exceeding original duration; no complete. |
| Resume | True, new deadline from frozen amount, change action resume; eventually exact zero. |
| Observed expiry | Finished, remainingMs/value 0; one complete followed by one change action complete; no repeated completion on later samples. |
| Reset before deadline | Idle configured duration, no complete; one reset change if state changed. |
| Reset already idle | False, no event. |
| Genuine duration change while running | Idle with new duration; no completion or command event. |
| Disabled while running | Native controls disabled, start/pause/resume false, monotonic elapsed remains honest; expiry may still emit completion. |
| Disconnect / reconnect | Detached schedule removed; same-realm deadline preserved; reconnect reconciles and emits once if expired. |
| Multiple independent timers | Separate deadlines, state and events. Reset one does not reset the other. |

Use bounded conditions such as waiting for status === finished instead of asserting an exact timeout scheduling instant. Paused remaining is the exception: it should be exactly stable. Read remainingMs and value with the understanding that separate samples can differ slightly while running. Test reduced motion and widths 390/320, assert no horizontal overflow or page errors.

The new [consumer example](examples/consumer.html) contains independent 4 s and 7 s local timers. Start only one and check the other remains idle; start the second, pause/resume the first and inspect the event log; reset before completion and confirm no complete event for the cancelled run. Disable the first timer during an active countdown to verify it continues sampling and that explicit external reset remains available. No network request or physical equipment action is part of this test.
