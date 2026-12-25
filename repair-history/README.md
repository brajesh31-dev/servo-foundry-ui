# Repair History · RF-21

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/repair-history/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html) · [Verification notes](TESTING.md)

Two original spool wheels rewind or advance a real linear sequence of fictional local record snapshots. The selected tape note and position markers show the exact current value. Recording a new note after an undo discards the old redo branch. This is a reusable local history data control, not an equipment log or real repair action.

## Install locally

```sh
npm pack ./repair-history --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

Development-private package names do not imply public availability.

```html
<script src="repair-history/repair-history.js" defer></script>
<rf-repair-history snapshots='["Draft","Review","Filed"]' index="2"></rf-repair-history>
```

| API | Contract |
| --- | --- |
| `snapshots` | Fresh normalized array of 1–32 nonempty strings, each bounded to 140 UTF-16 units; corresponding JSON attribute. |
| `index` | Integer clamped to the available records. |
| `value` | Read-only actual active record string. |
| `record(note)` | Append a distinct note, truncate snapshots after the active index, retain newest 32 and return whether added. |
| `disabled` | Disable user history movement, not the app's state setters. |
| `reset()` | Restore initial records and index. |
| `input`, `change` | Actual user undo/redo only, each with fresh value, index, snapshots and direction. |

Adjacent duplicated records and invalid strings are omitted; an empty history falls back to Inspection opened. Caller property updates, record and reset are silent. This is intentional because the app owns and synchronizes its data. No events are emitted for invalid or boundary history navigation.

## Visual interaction

The two reel buttons rotate in the direction of successful local movement. Boundary buttons use native disabled semantics and focus moves to the opposite available button when necessary. The central tape window renders the selected snapshot literally with line breaks, while position markers identify the actual active index. The live output announces the record and its position. The tape and spinning mechanism are synchronized to the actual index; the wheels never move to imply a change that did not occur. Reduced motion omits the reel animation and preserves the same selected note.

## Verification plan

Exercise exact previous and next notes, keyboard and pointer bounds, event copies, app record after undo and redo truncation, twenty-plus entries and the 32-record cap, malformed attributes and literal markup-like strings, reset and independent companion instances, narrow viewport and reduced motion. The registry records independently observed verification. No automatic record generation or device connection is used.

Original MIT software; all illustration and behavior are local.
