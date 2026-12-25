# Inspection Timer · RF-28

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/inspection-timer/) · [Catalogue](../README.md)

Inspection Timer is a real local elapsed countdown represented by a marked mechanical dial, shrinking ring and rotating cam. The remaining time comes from a monotonic deadline, not from decrementing a counter when callbacks fire. It does not schedule an external action or operate any equipment.

## Install locally

```sh
npm pack ./inspection-timer --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

Development manifests are private; these are original local code archives.

```html
<script src="inspection-timer/inspection-timer.js" defer></script>
<rf-inspection-timer duration="15"></rf-inspection-timer>
```

| API | Contract |
| --- | --- |
| `duration` | Integer seconds 1–86400, default 60. Changing configuration cancels/resets to idle silently. |
| `remainingMs` | Actual sampled nonnegative milliseconds remaining. |
| `value` | Ceiling seconds remaining. |
| `status` | idle, running, paused, finished. |
| `start()`, `pause()`, `resume()`, `reset()` | Boolean accepted state-transition commands. |
| `disabled` | Blocks native actions and start/pause/resume; running countdown continues honestly. |
| `change` | Accepted explicit command or observed completion snapshot: action, status, value, remainingMs, duration. |
| `complete` | Emitted once at observed actual elapsed deadline with exact zero. |

Reset can cancel the local timer without pretending it finished. A consumer can explicitly reset even when the buttons are disabled. The timer is not a form value. The first successful start sets a monotonic deadline. Pausing captures a single remaining time, cancels scheduling, and retains that duration. Resume establishes a new deadline from the frozen value.

## Elapsed time and browser semantics

The implementation samples performance.now rather than assuming every callback ran on schedule. The callback is only a chance to observe current state. It checks remaining time and schedules the next sample using the remaining interval capped at 250 ms. Visibility changes trigger reconciliation. If a browser throttles or suspends JavaScript, notification may be delayed until work resumes; it does not fabricate more remaining seconds. Disconnection removes scheduled callbacks and the document visibility listener but preserves the same-realm local deadline. Reconnecting reconciles elapsed time without counting missed callbacks. There is no background service, persistent reminder, or external action after a browser or document is destroyed.

The dial, remaining ring, time text and native progress reflect the same sampled remaining time. The live status announces state transitions rather than each fractional frame. Motion preference does not affect timekeeping. Use short local fixture durations for testing, not actual equipment.

## Verification

Test start/pause/resume, actual monotonic elapsed, frozen remaining across wait, exactly one completion at zero, duration change/reset before deadline, disconnected/reconnected elapsed, independent instances, invalid/repeated commands, native keyboard events, 320px and reduced motion. Browser timing tests should wait for observed transitions with reasonable bounds, not depend on exact callback scheduling. See the exact registry/hosted run for evidence.

Original MIT software and original local artwork. No physical control, external schedule, network or audio.

## Detailed developer resources

- [Making of](MAKING-OF.md): original mechanical design, actual geometry, lifecycle, state/event semantics and implementation tradeoffs.
- [Testing](TESTING.md): component-specific regression matrix and exact historical hosted evidence.
- [Standalone consumer example](examples/consumer.html): real local application integration and boundaries.
- [TypeScript declaration](types.d.ts): strict native custom element contract and event data; compiler verification is required for changed source.
