# Tool Rack Gauge API

## Element and loading

`rf-tool-rack-gauge` registers when the independent classic script is loaded. Use host attributes, rather than querying decorative shadow SVG.

```html
<script defer src="./tool-rack-gauge.js"></script>
<rf-tool-rack-gauge name="rating" max="5" value="0" label="Sample quality"></rf-tool-rack-gauge>
```

| Attribute | Property | Semantics |
| --- | --- | --- |
| value | value: number | Integer 0..max, initial fallback 0. Zero is a valid selected option. |
| max | max: number | Integer 1..10, fallback 5. |
| label | Attribute only | Fieldset legend; blank fallback Tool rack rating. |
| disabled | disabled: boolean | Blocks native choice, includes inherited disabled fieldset. |
| name | HTML host attribute | Named form field; no custom name property. |

Set value and max with numbers. Fractional finite values round, then clamp. Unsupported numeric data is normalized rather than thrown. Max changes rebuild the local radio set; a value clipped by the new maximum is exposed as clipped, with the raw attribute retained unless reassigned.

## Events and commands

| Name | Contract |
| --- | --- |
| input | CustomEvent with detail {value:number}, emitted on an actual changed native choice. |
| change | Same snapshot fields, immediately following input for that choice. |
| reset() | Void; silently restores first connected rating bounded by current max. |
| Native form reset/state restore | Restore normalized numeric selection; no synthetic user events. |

The element is form-associated. Enabled named FormData uses the decimal string, including zero. Disabled host/fieldset contributes nothing. No empty/unselected semantic state is introduced. Getters expose the normalized logical state even if a visual transition is in progress. Programmatic assignments don't emit input/change.

The [consumer](examples/consumer.html) deliberately reads actual FormData in a local form. The [declaration](types.d.ts) types the normalized value and custom event payload; it is a global custom-element contract, not an exported JavaScript class. No external service or physical equipment is connected.
