# Pin Matrix API

Tag `rf-pin-matrix`. Load its one-file script once.

`rows` and `cols` specify bounded integer counts from 2–8 (defaults 5 and 6). The `value` attribute is a JSON two-dimensional Boolean matrix; absent or invalid data becomes an all-false mask. A dimension change retains overlapping current cells and fills new cells false. The `name` attribute is the native form field name and `disabled` reflects normal form disabling, including inherited fieldset state.

The `value` property returns a deep, independent copy. A supplied matrix is normalized to the current dimensions; only literal `true` entries are selected. `selectedCount` is derived and read-only. `rows`, `cols`, and `disabled` reflect configurable attributes. `reset()` restores declared initial matrix values within the current dimensions, choosing the first focus position.

Pointer drag painting uses the first cell's opposite Boolean. Every newly visited pin adopts that state. Revisiting the same pin in a single gesture is a no-op. Pointer release commits one change event; pointer cancellation restores the matrix from the gesture start. Every successful intermediate edit emits copied composed `input` details. Discrete keyboard and bulk actions emit input then change. Value details include `value`, `selectedCount`, `rows`, and `cols`. Programmatic writes are silent.

The accessible grid uses roving tabindex, directional movement and native button activation. The gridcell selected state reflects exact Booleans. No hardware operation, network communication, or external data persistence is implied. Native form data is the JSON matrix.
