# Axis Mode Selector API

## Element and local option model

```html
<script defer src="./axis-mode-selector.js"></script>
<rf-axis-mode-selector name="mode" value="horizontal"></rf-axis-mode-selector>
```

| Attribute | Property | Meaning |
| --- | --- | --- |
| options | options | Array of {id:string,label:string,disabled?:boolean}; normalized getter includes disabled Boolean. JSON attribute accepted. |
| value | value: string | Enabled ID or empty. Invalid/disabled ID uses first enabled option if possible. |
| disabled | disabled: boolean | Host/fieldset disable; native select additionally disabled when no enabled option. |
| label | Attribute only | Custom accessible native select label. |
| name | HTML host attribute | Named native form ID. |

Options consider first eight entries, trim/bound strings and discard duplicate IDs. Only literal true means disabled. Missing options attr uses built-in options; malformed data empty. If an option temporarily disappears, raw stored ID may return on restoration unless assignment to current normalized value commits the fallback. Programmatic changes silent.

## Events, reset and form

Native select actual changed choice emits custom composed input then change with `{value:string}`; unchanged selection or programmatic changes produce none. Unavailable options remain in native list disabled and visibly labeled as unavailable. Native selection uses platform keyboard and pointer UI; SVG knob represents the same index.

`reset():void` restores initial connected ID if currently enabled or usual first available fallback. Named FormData serializes string ID, omitted for no enabled choice or disabled host/fieldset. Serialized state restoration takes the ID and applies the same rules. No external equipment or service is connected.

See [working local consumer](examples/consumer.html), [typed contract](types.d.ts) and [architecture](MAKING-OF.md).
