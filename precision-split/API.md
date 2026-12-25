# Precision Split API

## Register the linked allocation pair

```html
<script defer src="./precision-split.js"></script>
<rf-precision-split total="100" step="5" a="35" name="allocation"></rf-precision-split>
```

| Attribute | Property | Meaning |
| --- | --- | --- |
| total | total: number | Integer 1..1000, default100. |
| step | step: number | Effective positive integer divisor of total; invalid divisor falls back 1. |
| a | a: number | Stored normalized allocation, clamped 0..total. |
| — | b: number | Complement total−a; setter inversely assigns a. |
| — | value | Getter {a,b}; setter accepts partial object. If both supplied, a wins. |
| disabled | disabled: boolean | Disables both actual range inputs, includes disabled fieldset. |
| name | HTML host attribute | Named native form value. |

All accepted values are integer, and both underlying ranges share the same effective lattice. A missing A uses a half-total fallback before snap; B is never independently stored. Changing total/step can clip or snap the exposed A; raw A remains in the attribute until assigned.

## Events, commands and serialization

Custom input and change events bubble and are composed; detail is `{value:{a:number,b:number},total:number}`. Input reflects actual changed native values and change reflects final committed difference from the recorded native gesture's start. Programmatic changes and no-op interactions are silent.

`reset():void` restores initial connected A under current total/step. Form-associated state restore accepts JSON values, normalizes A and derives B; named FormData contains JSON pair, not total or two separate fields. Disabled host/fieldset contributes no field. Reset is not a user commit.

Read the [consumer example](examples/consumer.html), [source architecture](MAKING-OF.md) and [strict declaration](types.d.ts). The element represents abstract fictional local units only.
