# Sample Purge API

Reversible clear and undo of a fictional list inside this element only. No files, accounts, remote records or equipment are affected.

| API | Contract |
| --- | --- |
| Tag/script | `rf-sample-purge`, [sample-purge.js](sample-purge.js) |
| `value` attribute/property | JSON / array of {id,label}, default three fictional samples when omitted; malformed JSON empty |
| `pending` | Read-only explicit confirmation state |
| `canUndo` | Read-only true when previous snapshot exists and current list empty (may remain true while disabled) |
| `disabled` | Attribute or fieldset-disabled state |
| `requestClear()` | Enter pending iff enabled, nonempty and not pending; true when changed |
| `cancelClear()` | Cancel pending, no data change; true when pending |
| `confirmClear()` | Only enabled, pending, nonempty; save previous snapshot and clear, true |
| `undo()` | Only enabled and canUndo; restore snapshot once, true |
| `reset()` | Restore first connected list and drop pending/undo silently |

First50 candidate entries inspected, ID trimmed max48, label trimmed max80, unique nonempty normalized IDs. Fresh object arrays; unknown entries discarded. The property setter writes cleaned JSON; any external value attribute change invalidates pending and undo, even if resulting normalized list matches. Native reset, direct setter and state restore never fabricate a clear or undo event. Disabling cancels pending, but retained undo snapshot remains accessible after reenable; canUndo indicates data availability, not permission to execute undo.

Actual changed clear or undo emits input then change, bubbling/composed, detail `{action:'clear'|'undo',value:[...],canUndo:boolean}`. Request/Cancel do not emit. Public methods return false for no-op/invalid transitions. User confirm focus moves to undo; cancel/Escape focus request; undo restores request focus. Method calls alone do not relocate focus.

Named form value and restoration state JSON actual list, omitted when disabled. Native form reset restores initial list and invalidates undo. State restoration restores list only, not historical pending or undo. [Consumer](examples/consumer.html), [types](types.d.ts), [testing](TESTING.md); hosted/browser/compiler pending.
