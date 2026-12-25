# Workbench Zoom API

## Element

```html
<script defer src="./workbench-zoom.js"></script>
<rf-workbench-zoom name="zoom" min="100" max="300" step="25" value="100"></rf-workbench-zoom>
```

| Attribute | Property | Meaning |
| --- | --- | --- |
| min | min: number | Integer 50..499, default100. |
| max | max: number | Setter requests 50..500, default300; getter returns last reachable integer lattice point. |
| step | step: number | Integer 1..450, default25. |
| value | value: number | Snapped/clamped magnification percentage, fallback minimum. |
| disabled | disabled: boolean | Native range disabled, including disabled fieldset. |
| label | Attribute only | Accessible range label. |
| name | HTML host attribute | Named percentage form field. |

100 is actual scale1, 200 scale2. The view's clipping rectangle remains fixed; only the original sheet transform and rail knob depend on the percentage. Effective max is on lattice anchored at min; requested max may differ. Programmatic updates do not emit user events. If bounds change, use the exposed normalized value when a caller needs to persist the new clamp.

## Events, reset and forms

Actual native changed input emits bubbling/composed `input` detail `{value:number}`, then `change` when native gesture ends at a different zoom from its recorded start. Rechoosing the current value is silent. Native range keyboard and pointer remain intact and visually focused. `reset():void` restores initial connected percentage normalized against current configuration.

Named native FormData retains decimal string percentage, while disabled host or disabled fieldset omits it. Serialized state restores string percentage under current bounds. No external image, photograph, camera, real mechanical calibration or connected equipment is involved.

See the [consumer](examples/consumer.html) and [strict declaration](types.d.ts) for local integration, and [making-of](MAKING-OF.md) for the actual transform.
