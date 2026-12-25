# Mode Memory verification plan

Exact draft [mode-memory.js](mode-memory.js) inspected. These are proposed source-specific regression checks; hosted/browser/compiler pending for source and new consumer.

| Action | Expected |
| --- | --- |
| omitted presets/value/memory | outline, no memory, three choices |
| malformed catalog, duplicates, long labels | empty or cleaned first6, correct fallback |
| Arrow/Home/End | focus only, no event, active unchanged |
| activate different preset | one input then change, actual active and memory |
| remember active when memory differs | true, exactly memory-change, active unchanged |
| remember twice | false second, no new event |
| choose other active then recall | recall true, saved ID chosen, memory unchanged, input/change pair |
| recall when already active | false, no event |
| external assignments or reset | no user events |
| remove preset then restore catalog | effective raw-suppressed ID may reappear unless normalized setter called |
| fieldset disabled | both actions false, buttons disabled, form field omitted |
| native reset | original pair, current catalog |
| form state restoration JSON | restores valid active and saved independently |
| empty choices | no active FormData |
| independent instances | no shared memory |

In [consumer](examples/consumer.html), remember Paper, select Detail, recall Paper; confirm exact event history and actual named string FormData, not JSON memory. Set memory and active directly through buttons, then native reset read after default action in next task. Toggle fieldset while saved selection exists. Test normal/reduced motion and 1280/390/320 focus/overflow/labels. Screen-reader announcements require manual checks. Local inline script syntax and eventual links checked, not hosted.
