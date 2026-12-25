# Core Relay API

An application-owned display of four fictional local statuses, not an AI agent, progress service or hardware connection.

| Surface | Contract |
| --- | --- |
| Tag and script | `rf-core-relay`, [core-relay.js](core-relay.js) |
| `status` attribute/property | idle, working, error, ready; invalid values fall back to idle |
| `value` property | Alias for status |
| `message` attribute/property | Literal string, sliced to 240 UTF-16 code units, empty uses default state description |
| `disabled` | Boolean presence, only prevents acknowledge interaction |
| `reset()` | Restore first connected status and message; clear acknowledgement; retain disabled |

Status and message are application provided; neither automatically changes with elapsed time. Set status to working explicitly when your own work starts and ready when the app's real work ends. This example uses local buttons instead of fake asynchronous progression. The default text is used when message is empty; message getter remains empty in this case. Nullish runtime assignments become empty string (typed API accepts strings). Literal HTML-like messages remain text.

## Acknowledgement

In error state a native Acknowledge message button is shown. Activation once emits bubbling composed `acknowledge` detail `{status:'error',message:<literal message>}`. It disables the button and changes the visible heading but leaves status error; acknowledgement is not resolution. If message is empty, emitted message remains empty even though a fallback is displayed. No repeated event until actual attribute status/message changes or reset. Assigning same existing attribute value does not clear acknowledgement. Setting disabled neither clears acknowledgement nor blocks application status assignment. No form association, input/change, implicit acknowledgement or public acknowledged getter.

See [types](types.d.ts), [consumer](examples/consumer.html) and [test plan](TESTING.md). Integrate the event only as local acknowledgement evidence; keep application state transitions under your own control.
