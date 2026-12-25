# Service Guard API

The component handles a reversible, fictional local sample confirmation. It is not an authorization mechanism, an industrial interlock, or a substitute for a real safety control.

| Surface | Contract |
| --- | --- |
| Tag and script | `rf-service-guard`, [service-guard.js](service-guard.js) |
| `hold-ms` / `holdMs` | Milliseconds, finite rounded and clamped 500–5000, default 1300 for omitted/nonfinite input |
| `disabled` | Boolean attribute presence, reflected by property |
| `value` | Read-only confirmed boolean, initially false |
| `armed` | Read-only guard-open boolean, false after confirmation |
| `reset()` | Cancels gesture, closes cover, resets confirmation and meter; retains configuration |

Attribute presence matters: an empty hold-ms parses to zero and is clamped to 500. Setting disabled to false removes its attribute. The property reflects disabled state; the element is not form-associated, has no name/value submission or native form reset, and does not inherit fieldset disabled. Use the explicit reset method.

## Transition and event

Closed → armed → holding → confirmed, or armed → review → confirmed. A completed hold or explicit review confirmation emits precisely one bubbling, composed `confirm` with `{value:true,method:'hold'|'review',action:'digital-sample'}`. A short release, cancel, Escape, blur, hidden page, disconnect, or disabled change before completion does not confirm. A changed hold duration cancels the active hold without automatically closing the armed cover. A confirmed element retains its completed value when disabled or disconnected until reset. Reset and property changes do not emit confirm.

The review alternative is a genuine button sequence, useful where sustained input is inconvenient. It deliberately confirms the same fictional sample by explicit action, not by a timer. Opening the guard does not itself confirm. Keyboard focus transfers to the hold button on opening, the confirmation button on entering review, the reset button after completion and the open button after user cancellation.

## Integration

Load the classic script once and listen on the element or an ancestor. Keep the application action entirely separate from the control; the event reports only the local sample state. Do not route this signal into equipment, permissions, payments or irreversible operations. [Consumer example](examples/consumer.html) records confirmation method and counts independently, and explicitly resets the component. [Types](types.d.ts) define the event detail. [Testing](TESTING.md) lists boundaries.
