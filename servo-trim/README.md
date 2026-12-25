# Servo Trim

> Development source preview; current hosted browser verification required.

Move the actual gimbal knob inside its square travel zone; signed axis values and linkage follow the gesture. The object itself is the two-axis calibrated vector.

## Installation

Serve the source checkout through a local static server and open [the example](index.html). The independently loadable classic script registers the custom element in the browser.

```html
<script src="servo-trim.js"></script>
<rf-servo-trim x="0" y="0" limit="100" step="5" name="sample"></rf-servo-trim>
```

Local archive: `npm pack ./servo-trim --offline --ignore-scripts`. Install the resulting tarball with `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz` in a separate disposable consumer. The actual private development manifest is `@brajesh31-dev/servo-foundry-servo-trim@0.0.1`; no public registry package is claimed. Original SVG mechanisms are embedded software, no external media or runtime dependencies.

## Interface

| Contract | Value |
| --- | --- |
| Tag | `rf-servo-trim` |
| Native/semantic function | two-axis calibrated vector |
| Attributes/properties | `x, y, limit, step`, `disabled` |
| Value shape | `{x:number,y:number}` |
| Demonstration start | `{x:0,y:0}` |
| Reset | `reset()` and native form reset return initial connected value, normalized to current bounds |

Inputs are bounded by a positive integer limit 1–1000. Step must divide the limit or falls back to 1. Pointer capture tracks the gesture; Escape or cancellation reverts without a change event. The form value is a JSON object.

`value` is programmatically assignable and does not emit artificial user events. User events are bubbling and composed with `{value}` details; movement can preview transient values, and `change` indicates actual commitment. Named form value, disabled behavior and form reset are supported with browser ElementInternals.

## Interaction and accessibility

Drag on the travel square, use arrow keys, Shift×10, Home, or the two native axis inputs. Visible focus and accessible native or role-based semantics supplement the artwork. Mechanical motion settles into the actual value. Disabling or cancelling a gesture does not fabricate an application commit. The SVG is original authored vector geometry. Reduced motion suppresses the decorative transition; model state and keyboard operation remain available. No real machine or remote service is connected. Browser QA is pending for this exact source; no full accessibility or production claim is made.

## Detailed developer resources

- [Making of](MAKING-OF.md): actual geometry, native mechanism and lifecycle implementation.
- [Testing](TESTING.md): precise component regression matrix and historical verification.
- [Standalone consumer](examples/consumer.html): real local integration with application-owned state or form.
- [TypeScript declaration](types.d.ts): native element interface and typed user event details.
