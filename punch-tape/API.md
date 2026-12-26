# Punch Tape API

Tag: `rf-punch-tape`. The single runtime registers the element once.

## Attributes

| Attribute | Contract |
| --- | --- |
| `value` | Comma-separated tokens from `inspect`, `clean`, `label`; default empty. Unsupported tokens are discarded. Duplicates and order are preserved. |
| `maxlength` | Integer 1–16, default 12. Values outside the bounds clamp. Shrinking truncates the current value and clamps the cursor. |
| `name` | Native form submission name, optional. |
| `disabled` | Presence disables insertion, deletion and transport; native form submission omits the element. Inherited disabled fieldsets are also respected. |

## Properties

The `value` getter returns a fresh array; writing it filters unknown IDs and bounds length without firing user events. `cursor` is the read-only insertion point in the closed interval [0, value.length]. Programmatic assignment of the value moves the cursor to the end. `maxLength` and `disabled` reflect compatible attributes. `form` returns the associated form; `name` exposes the declarative name.

## Methods

- `insert(token)`: insert at the cursor and advance one point, or return false for disabled, invalid or full state.
- `removePrevious()`: delete the previous item and move left; return false if blocked or at the beginning.
- `moveCursor(index)`: integer-clamp the insertion point; do not mutate the ordered value.
- `reset()`: restore declared attribute defaults; move to the end.

## Events

Successful edits emit bubbling, composed custom `input` then `change` events with fresh `detail.value` arrays and a `detail.cursor` integer. Pointer or keyboard activation follows the same method. Cursor-only moves emit `cursor-change` with a `detail.cursor` field; they never emit a false value change. Declarative attribute and programmatic value writes do not emit user-facing events.

The element submits a JSON array using ElementInternals. Native reset restores the declared value, and form state restoration accepts stored JSON. No persistent state or external transmission is performed.
