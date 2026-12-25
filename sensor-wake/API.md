# Sensor Wake API

Application-owned indeterminate local activity display. It has no actual sensor, network, discovery, autonomous task, or estimated completion.

| Surface | Behavior |
| --- | --- |
| Tag | `rf-sensor-wake` |
| Script | [sensor-wake.js](sensor-wake.js) |
| `busy` attribute/property | Boolean presence, default false; assigning boolean toggles attribute |
| `label` attribute | Trimmed literal caption; omitted/empty/whitespace yields APP ACTIVITY; no custom label property |
| `reset()` | Restore first connected busy flag, without modifying label |

Set `busy` true when your own application has indeterminate work to report; clear it when that work ends. The state never advances over time. Native progress is visible semantically while busy, with no value attribute; the text reports BUSY · DURATION UNKNOWN. Idle hides progress and stops rotor animation. Reduced motion suppresses the visible native progress animation via clipping, retaining its semantics and the static busy caption.

No input/change/custom events are emitted. There is no form association, disabled/required property, native name submission or form reset callback. If included in a form, its state remains application-owned. Reset explicitly restores the initial busy flag captured once on connection; before connection defaults false. Updating label does not reset busy. Assigning a string to busy is outside the typed Boolean contract, and runtime truthiness means the string "false" enables it.

The [consumer](examples/consumer.html) explicitly changes a fictional activity flag, snapshots state, and calls reset. It does not manufacture task progress or infer sensor availability. See [types](types.d.ts) and [testing](TESTING.md).
