# Sample Purge verification plan

Exact source [sample-purge.js](sample-purge.js) inspected. Hosted source/example/browser/compiler checks remain pending; assertions below are planned.

| Action | Expected |
| --- | --- |
| omitted/invalid JSON value | three default fictional items/empty |
| malformed or duplicate entries | normalized first50 unique valid bounded items |
| requestClear, no confirm | pending true, current list and form unchanged, no event |
| cancel or Escape | pending false, unchanged list, no events |
| confirm without request | false, no mutation |
| confirm with nonempty pending list | empty []; canUndo true; input then change with clear |
| second confirm | false |
| undo | original list exactly restored; canUndo false; input then change with undo |
| repeat undo | false |
| external value assignment during pending or undo | invalidates both transient states, no event |
| disable during pending | cancel pending; no clear; form omitted |
| disable after clear | undo false while disabled; reenable allows surviving undo |
| native reset after clear | original list, no pending/undo and no event |
| native FormData while enabled empty | named value JSON [] |
| two instances | independent snapshot/state |

Try [consumer](examples/consumer.html), compare real FormData before request, during pending, after Cancel, after explicit Confirm, after Undo. Use preset button during pending and verify invalidation, then reset after default native action on next task. At 1280/390/320 check focus transitions, labels, text wrapping and reduced motion; no page errors/overflow and actual screen-reader checks. No real deletion involved. Local syntax/link checks only, no hosted or release claim.
