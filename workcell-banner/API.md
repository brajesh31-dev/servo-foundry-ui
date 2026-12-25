# Workcell Banner API

A nonmodal, app-controlled fictional local notice. Not a machine warning system or emergency indicator.

| API | Contract |
| --- | --- |
| Tag/script | `rf-workcell-banner`, [workcell-banner.js](workcell-banner.js) |
| `open` | Boolean attribute presence, initially false |
| `kind` | info/success/warning, invalid fallback info |
| `message` | Literal string attribute, default empty; nullish runtime setter -> empty; no length bound |
| `persistent` attr | Presence prevents dismissal |
| `dismissible` | Boolean inverse of persistent, default true |
| `dismiss()` | If open and dismissible, closes and emits dismiss, true; otherwise false |
| `reset()` | Restore first connected open/kind/message/dismissible quadruple |

The open/kind/message/dismissible values are app configuration, no automatic timeout or role=alert. Three tones present NOTICE, READY, CAUTION text, distinct colors not sole indicators. Message uses textContent and preserves literal whitespace in the visible pre-wrap region. A persistent banner remains programmatically closable by app assigning open=false; it simply removes the user's dismiss option.

Dismissal is a native button, or explicit method call. It emits bubbling composed `dismiss` carrying `{kind,message}` snapshot after the banner closes. Direct open=false and reset close silently. Reopen an app notice by open=true explicitly. No form association, input/change, disabled property, native form reset, automatic focus management, or persistence. If the app needs focus restoration after dismissal, listen to dismiss and focus an appropriate nearby trigger; [consumer](examples/consumer.html) demonstrates it. [Types](types.d.ts), [testing](TESTING.md); source and hosted verification pending.
