# Calibration Comparator API

## Register an independent local numeric pair

```html
<script defer src="./calibration-comparator.js"></script>
<rf-calibration-comparator name="samples" min="-20" max="120" step="5" a="35" b="60"></rf-calibration-comparator>
```

| Attribute | Property | Meaning |
| --- | --- | --- |
| min | min: number | Rounded integer −1000..999, default0. |
| max | max: number | Setter requests integer −1000..1000, default100. Getter returns effective last reachable lattice value. |
| step | step: number | Integer 1..1000, default1. |
| a, b | a: number, b: number | Independently normalized numbers on the bounded lattice. |
| — | value: {a:number,b:number} | Getter both values; setter accepts partial pair. |
| — | readonly delta: number | Exact signed b minus a. |
| disabled | disabled: boolean | Host or disabled fieldset blocks actual native input. |
| name | HTML host attribute | Named form field. |

Positive/negative samples and equal samples are legitimate; the implementation does not impose lower≤upper. A malformed/nonfinite value becomes min. Finite values round and snap to the lattice anchored at min. The effective max can differ from requested max; set min/max/step before assigning pair when changing configuration. Assigning only a or only b retains the other normalized sample.

## Events and commands

| Name | Contract |
| --- | --- |
| input | Actual changed native sample edit; CustomEvent detail {value:{a,b},delta}. |
| change | Native commitment with same fields when final pair differs from captured edit start. |
| reset() | Void; silently restores the initial connected pair under current bounds. |
| Native form reset / state restoration | Restore normalized pair, not a new reading. |

Events bubble and are composed. The element never emits a user event for a programmatic assignment. The named form string is JSON containing a and b; delta is derived, not separately submitted. Disabled host/fieldset contributes nothing. All graphical bars and pointer position follow actual retained sample values.

The [consumer example](examples/consumer.html) demonstrates local editing and programmatic swapping; [strict declarations](types.d.ts) describe the global host interface and custom event detail. This API is an abstract fictional numeric comparison only, not access to real calibration or equipment.
