# Inspection Timer: a monotonic deadline drives the dial

## A local countdown, not a decorative ticking clock

A marked circular dial, visible shrinking ring, rotating cam, state lamp, readout and native progress share one elapsed-time model. Start establishes a deadline by adding configured duration in milliseconds to performance.now. A callback samples the deadline; it does not decrement a counter and assume that every 250 ms callback occurred. Remaining milliseconds are max(0, deadline minus current monotonic sample). Displayed seconds are the ceiling to avoid claiming zero before the sampled remaining time actually reaches zero.

The normalized duration is whole seconds from 1 through 86400. Missing, empty or nonnumeric input defaults to 60; finite smaller values clamp to 1 and larger to 86400, with fractions floored. A genuine duration attribute change cancels the previous deadline and returns to idle at the new duration, without emitting a completion or command event. Assigning the same normalized attribute string does not reset a running timer.

The ring uses a normalized path length of 1. Its stroke dash offset is one minus the nonnegative remaining fraction; the cam advances 360 degrees times that same elapsed fraction. The native progress value is remaining milliseconds expressed in seconds, and its max is configured duration. The readout shows minutes/seconds or hours when relevant. Motion preference never changes the deadline or remaining time.

## State transitions and scheduling

The four states are idle, running, paused and finished. Start accepts only idle or finished, creates a new deadline, returns true and emits a change snapshot. Pause accepts only running with time remaining: it freezes one sample, clears deadline and scheduling, updates the visual state and emits pause. Resume accepts a positive paused remainder and derives a new deadline from that exact frozen value, rather than starting again from configured duration. Repeated or illegal commands return false. If pause encounters an already elapsed running deadline it observes completion and returns false.

The next callback interval is clamped to at least 1 ms and at most 250 ms or the sampled remaining time, whichever is less. Visibility changes reconcile elapsed time. Disconnection removes the document visibility listener and timeout, but preserves the same-realm deadline. Reconnection runs reconciliation. If the browser suspends JavaScript, completion notification may be delayed until it resumes; the actual remaining getter may already be zero while status is still running. The first observed expired deadline clears scheduling, sets finished/zero and emits exactly one complete followed by one change with identical snapshot fields. No callbacks are promised after document destruction.

Reset is explicit cancellation rather than completion. It clears timeout/deadline and returns to the configured idle duration, emitting reset only if state or remainder genuinely changes. Reset is callable even when disabled. Disabled prevents Start/Pause/Resume and native controls, but an already-running timer keeps its honest deadline and may still complete. No hidden background service, audible alarm or physical action is triggered.

## Events and integration

The public snapshot includes action, status, value (ceiling seconds), remainingMs and duration. Start/resume snapshots are running; pause is paused; reset idle; complete finished and exact zero. A component never emits an input event and is not a form-associated numeric field. Consumers should observe accepted commands or completion instead of treating every visual sample as a new value. The [consumer example](examples/consumer.html) starts nothing automatically; the user can operate two independent timers and read a bounded local event log, emphasizing the distinction between their individual elapsed states.

This is a fictional local countdown widget, not a production shift alarm, deadline service or equipment controller.
