# Mode Memory API

A local preset ID selector with one independent memory slot. No persistent file storage, equipment settings, or remote mode control.

| API | Contract |
| --- | --- |
| Tag/script | `rf-mode-memory`, [mode-memory.js](mode-memory.js) |
| `presets` attribute/property | JSON / array of {id,label}; omitted default outline,paper,detail |
| `value` | Active valid ID, fallback first preset or empty |
| `remembered` | Saved valid ID or empty; independent of active |
| `disabled` | Boolean presence or form-disabled state |
| `remember()` | Copy differing active ID to memory, emit memory-change, true; disabled/empty/same false |
| `recall()` | Select saved ID, emit input/change if changed, true; disabled/empty/same false |
| `reset()` | First connected active/remembered pair normalized against current preset catalog |

First six items inspected; strings trimmed; IDs max48 and labels max64 UTF-16 units; duplicate normalized ID discarded. Direct invalid catalog JSON is empty. ID matching exact; unchanged active assignment is silent. Raw IDs excluded by a changed catalog can surface again when restored, unless caller reassigns normalized value/remembered to persist fallback.

Buttons use aria-pressed for active. ArrowLeft/Right circular and Home/End move focus only, while Space/Enter or pointer activate focused preset. Active change emits bubbling composed input then change, each detail `{value,remembered}`. Remember emits memory-change only. Recall changes active not memory. Direct setters, reset and form restore emit none. Return value distinguishes effective changes.

Named form submission is active ID string only, not JSON pair; restoration state JSON holds both. Empty value or disabled omitted. Native reset restores initial pair within current presets; does not restore catalog. No custom validation interface. [Types](types.d.ts), [consumer](examples/consumer.html) and [test plan](TESTING.md); hosted checks pending.
