# Module Conveyor API

A local four-item reorder control. The built-in IDs are optics, servo, logic and coupler; every committed order contains each exactly once.

| Surface | Contract |
| --- | --- |
| Tag | `rf-module-conveyor` |
| Script | [module-conveyor.js](module-conveyor.js) |
| `value` attribute | Comma-separated IDs |
| `value` property | Array; getter returns normalized fresh array, setter writes normalized comma-separated attribute |
| `disabled` | Reflects flag; getter also accounts for form-disabled state |
| `name` attribute | Standard form-associated name, not a custom property |
| `reset()` | Restores first connected committed order, cancels draft, no events |

Normalization removes duplicates and unknown IDs, then appends missing IDs in default order. The public TypeScript setter accepts valid ID arrays; defensive runtime normalization tolerates bad or absent input. Values are exact lower-case strings without trimming. Omitting the value attribute yields original optics, servo, logic, coupler.

## Editing and commit

Selecting a module begins a private draft. ArrowLeft/Right, Home/End or move buttons reorder the draft by insertion, rather than swapping selected and target modules. Pointer dragging moves across slot hitboxes. Releasing over a slot after a drag commits; an initial tap picks, and a subsequent tap places. Keyboard Space/Enter selects or places; Escape cancels. Place without changing order silently finishes the draft. Only changed placement dispatches bubbling composed input, then change, each carrying an independent copied detail `{value:[...]}`. Draft movement doesn't change the public getter or form association. Direct assignment cancels an existing draft and emits no input/change.

## Form behavior

The named associated control contributes JSON for the committed array (not comma-separated text). Native form reset restores first connection order via formResetCallback; restoration from stored form state accepts JSON strings and normalizes; invalid JSON ignored. Disabling the element or containing fieldset suppresses participation and cancels interactive draft. Reset callback has no validation requirement; all four valid modules are always represented. The source has no custom validity interface.

Try [consumer](examples/consumer.html) for form serialization before/after placement, next-task default reset observation, and independent local event history. [Types](types.d.ts), [making of](MAKING-OF.md), and [testing](TESTING.md) cover implementation.
