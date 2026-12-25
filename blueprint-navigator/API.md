# Blueprint Navigator API

Local pan and zoom for an original fictional abstract print. No real blueprint, physical dimensions, camera, machine or hardware control.

| Surface | Contract |
| --- | --- |
| Tag/script | `rf-blueprint-navigator`, [blueprint-navigator.js](blueprint-navigator.js) |
| `x`, `y` attr/property | Finite rounded bounded -120..120, snap 5, default 0 |
| `zoom` attr/property | Finite rounded bounded 50..250 percent, snap10, default100 |
| `value` | Fresh full {x,y,zoom}; setter merges partial object, writes normalized attributes atomically before sync |
| `disabled` | Boolean attribute and effective fieldset-disabled state |
| `reset()` | Restore first connected view (not necessarily centered), cancel transient drag/range state |

Missing/empty/nonfinite raw attributes use defaults. Nullish values in a partial object leave existing values unchanged. Setting x/y/zoom uses same normalized value path. Center button and Home set x0,y0,zoom100 rather than resetting custom baseline.

## Gesture and event boundaries

Drag the overlaid keyboard-focusable viewport or use three native labelled ranges. Pointer motion maps CSS pixels to SVG viewport units, updates x/y only, snaps/clamps, emits input on actual changes; pointerup emits change if final differs from start. Escape, pointercancel and lost capture restore initial drag view, issuing input for a real restoration but no change. Disabling or disconnect during a drag restores silently. Native range input updates host state and emits input when changed; change emits once if state differs from that range's first input. Arrow keys on viewport pan 5 (Shift25), +/- (or =) zoom10, Home center. Changed discrete key/button actions emit input then change. Direct assignments and explicit reset emit no user events.

Event detail `{value:{x,y,zoom}}` fresh on each bubbling composed event. Named form value and state are JSON full view, omitted while disabled. Native form reset restores initial view, state restoration accepts JSON strings. No required/custom validity API. [Consumer](examples/consumer.html), [types](types.d.ts) and [testing](TESTING.md).
