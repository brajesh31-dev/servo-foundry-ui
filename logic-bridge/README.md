# Logic Bridge · RF-054

A fictional two-input Boolean expression editor. Each physical-looking lever activates its actual independent Boolean state. Select AND, OR or XOR. The network traces light only according to actual input values; the output trace and lamp reflect the computed truth function rather than a timer or decorative pulse.

[Standalone demo](index.html) · [API](API.md) · [Making-of](MAKING-OF.md) · [Testing](TESTING.md)

## Embed one file

```html
<script type="module" src="./logic-bridge.js"></script>
<form>
  <rf-logic-bridge name="expression" a mode="xor"></rf-logic-bridge>
</form>
```

The single script contains all markup, original procedural graphics and CSS, and registers its native form-associated element. It can also load as a classic deferred script. No external images, dependencies, sound or network requests are used.

The `value` stores two Boolean inputs and the rule. The read-only `output` is derived exactly. All three operating modes and four combinations are testable. Native switches and radios support keyboard equivalent operations; the state and expression are expressed in text regardless of color or animated signal path.

Native form submission accepts the JSON expression state, not an unverifiable external status. Reset restores the declared input/rule values. It is a local interface model, not actual electrical circuitry or device control. Original software is MIT licensed, and the development manifest remains private.
