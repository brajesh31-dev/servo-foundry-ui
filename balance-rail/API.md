# Balance Rail API

Tag `rf-balance-rail`; registration occurs on loading the one-file runtime.

- `left`, `right`: normalized integer distance on the respective side, 10–100, defaults 45 and 60.
- `left-mass`, `right-mass`: independent virtual integer masses, 1–8, defaults 4 and 3.
- `disabled`: inherited form/attribute behavior suppresses editing and submission.
- `name`: native form-associated field name.

The `value` getter returns a fresh object `{left,right,leftMass,rightMass}`. A partial write retains omitted current values and clamps supplied numbers to the supported integer ranges. An invalid value uses current/default values. `moments` returns a fresh read-only object containing the two products. `balanced` reads exact equality of the moment products; no separate writable status can contradict the data.

User distance drag, arrow-key movement and mass selection update the same state. Drag emits intermediate `input` changes and a final `change` when different from the initial state. Cancellation restores the initial value. Discrete edits emit input and change. Each event contains a fresh object with value, moments and balanced. Programmatic updates and forced reset are silent. The native form submits the current value as JSON; form reset restores the attributes. The visible Restore sample action instead selects the documented sample defaults.

This component uses fictional dimensionless values for a local weighted comparison and is not calibrated equipment.
