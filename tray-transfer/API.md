# Tray Transfer API

A reversible selection of a bounded local set, where candidate highlighting is not committed selection.

| Surface | Contract |
| --- | --- |
| Tag/script | `rf-tray-transfer`, [tray-transfer.js](tray-transfer.js) |
| `items` attribute | JSON array of {id,label}; omitted uses six built-in fictional items, malformed is empty |
| `items` property | Array, fresh cleaned objects; first 40 entries inspected, strings trimmed, ID max48 and label max64 UTF-16 units, unique ID |
| `value` attr/property | JSON array / committed ordered string IDs; validated unique known IDs, truncated to limit |
| `available` | Read-only fresh IDs of items not retained, in item order |
| `limit` | Rounded/clamped integer 0–items.length, absent/empty/nonfinite defaults count |
| `disabled` | Reflects flag and effective fieldset state |
| `reset()` | Restore initial committed normalized selection within current items/limit, clear candidate highlights and message |

Default items are brush, caliper, marker, plate, spacer, swatch. Missing labels, duplicates, and empty IDs discarded. ID matching in value is exact (no trim). Invalid items JSON yields empty list rather than default. Normalized setter writes JSON; changing items or limit can suppress then expose a previously valid raw value if caller hasn't reassigned normalized value. To discard excluded IDs permanently, assign `control.value = control.value` after reconfiguration. Existing selection order is retained; transfer appends chosen available candidates in native DOM order up to capacity, and returning removes chosen retained IDs without sorting survivors.

## Events and forms

Native multi-select candidate changes are stopped inside the shadow tree: no host events, committed value or form change until explicit Add/Return. A transfer that changes retained set emits input then change, bubbling and composed, with fresh `{value,available}` arrays. Invalid/empty/no-op actions and programmatic setters emit neither. The named form value is JSON committed IDs; disabled effective state omits it. State restoration accepts a JSON string and normalizes; invalid JSON ignored. Form reset restores initial selection within current config, not initial item list or limit. No built-in required constraint or custom validity API.

See [types](types.d.ts), [consumer](examples/consumer.html) for real FormData and native reset, and [testing](TESTING.md).
