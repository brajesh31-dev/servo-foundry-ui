# Logic Bridge API

Tag `rf-logic-bridge`. Load the single script once.

Boolean attributes `a` and `b` are true by presence. `mode` accepts `and`, `or` or `xor`, default/fallback `and`. `name` is a native form field name. `disabled` reflects native form disable semantics, including a disabled fieldset.

The `value` getter returns a copied object `{a,b,mode}`; partial writes update supplied Boolean values or mode and preserve omitted values. Invalid modes normalize to AND. The `output` property is read-only: AND is true only if both inputs are true, OR is true if either is true, and XOR is true only when the two inputs differ. No separate writable lamp state can contradict the expression.

Both switches are native buttons with ARIA switch semantics; the logic rule uses native radios. Successful user changes emit composed bubbling `input` then `change` CustomEvents with copied `detail.value` and derived `detail.output`. No event is emitted for a redundant state or property assignment. `reset()` and native form reset restore current declared values, while Clear sample chooses false/false/AND. Disabled state blocks user edits and removes the element from form data.

The element submits `JSON.stringify(value)` using ElementInternals. This is a local Boolean expression control and does not represent a real wiring diagram or make hardware operations.
