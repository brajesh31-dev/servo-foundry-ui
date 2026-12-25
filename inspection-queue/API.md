# Inspection Queue API

## Element

`rf-inspection-queue` registers with its independent classic script. The host controls its own content based on the selected one-based page.

```html
<script defer src="./inspection-queue.js"></script>
<rf-inspection-queue pages="4" page="1" label="Sample pages"></rf-inspection-queue>
```

| Attribute | Property | Meaning |
| --- | --- | --- |
| pages | pages: number | Rounded integer 1..500, fallback 1. |
| page | page: number | Rounded integer 1..pages, fallback 1. |
| — | value: number | Alias of page; assigning value sets the page attribute. |
| disabled | disabled: boolean | Disables native navigation buttons. |
| label | Attribute only | Accessible navigation-region name. |

Page getter clamps under the current total. On total reduction, callers that want a permanent clamp may assign queue.page = queue.page after setting pages. Values alone do not fetch records. There is no item-list attribute, form participation or native form reset callback. Programmatic updates are silent.

## Events and interaction

Custom input and change events are bubbling/composed and emitted in that order on actual user page changes. Detail contains `{value:number,page:number,pages:number}` with value equal to page. Current plate, boundary no-op and disabled commands don't produce a commit.

Native First/Previous/Next/Last and up to five numbered plates navigate actual page. Tab and Enter/Space use native button behavior; Left/Right/Home/End inside the navigator follow actual adjacent/boundary state. Current choice exposes aria-current="page".

`reset():void` restores the first connected page under the current total without emitting user events. Explicit redraw remains the application's role. The [consumer](examples/consumer.html) demonstrates a real local dataset with variable page size, while the [types](types.d.ts) describe the public host and event payload. No network or equipment operation.
