# Rack Position API

Select exactly one row and column in a fictional local rack. Coordinates are digital display indices, not machine coordinates.

| API | Contract |
| --- | --- |
| Tag/script | `rf-rack-position`, [rack-position.js](rack-position.js) |
| `rows`, `columns` | Integer 1–6, defaults 3 and 4; finite values rounded/clamped |
| `row`, `column` | Integer 1–current dimension, default1; finite values rounded/clamped |
| `value` | Fresh {row,column}; partial setter merges current effective coordinate |
| `label` attr | Literal trimmed legend, fallback Rack position; no custom label property |
| `disabled` | Boolean attribute with effective fieldset state |
| `reset()` | Restore initial connected coordinate within current shape; does not restore dimensions |

Omitted, empty or nonfinite raw attributes use fallback. Invalid partial member uses previous effective coordinate. Nullish partial member preserves the other values. Direct assignment writes normalized attributes together without user events. Shrinking dimensions clamps effective selection but may preserve the old raw coordinate; expanding can expose it again unless you explicitly commit `value = value` after shrinking. This is a deliberate distinction between effective and raw state; no data is destroyed by rendering.

Native radio selection inside the fieldset is a genuine choice. Directional arrows move by row or column with wrap within that dimension and select the newly focused cell; Home/End go to first/last column within current row. All actions respect disable. Space/native pointer activate radio. Only an actual changed choice emits bubbling composed input followed by change, each with fresh detail `{value:{row,column}}`. Re-selecting same cell emits none. Direct property assignment or reset emits none.

Named form value and restoration state JSON coordinate; effective disabled omits it. Native form reset is first connected baseline bounded to current grid; restoration parses JSON strings and normalizes, invalid ignored. There is no required/custom validation API. [Types](types.d.ts), [consumer](examples/consumer.html), [test plan](TESTING.md) describe exact draft contracts; browser/compiler verification pending.
