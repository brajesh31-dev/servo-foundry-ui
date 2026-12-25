# Pivot Encoder

> Development source preview; current hosted browser verification required.

Rotate the physical detent wheel incrementally; previous/next tabs and number entry share the same integer value. The object itself is the bounded integer stepper.

## Installation

Serve the source checkout through a local static server and open [the example](index.html). The independently loadable classic script registers the custom element in the browser.

```html
<script src="pivot-encoder.js"></script>
<rf-pivot-encoder min="0" max="24" step="1" value="12" name="sample"></rf-pivot-encoder>
```

Local archive: `npm pack ./pivot-encoder --offline --ignore-scripts`. Install the resulting tarball with `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz` in a separate disposable consumer. The actual private development manifest is `@brajesh31-dev/servo-foundry-pivot-encoder@0.0.1`; no public registry package is claimed. Original SVG mechanisms are embedded software, no external media or runtime dependencies.

## Interface

| Contract | Value |
| --- | --- |
| Tag | `rf-pivot-encoder` |
| Native/semantic function | bounded integer stepper |
| Attributes/properties | `min, max, step, value`, `disabled` |
| Value shape | `integer` |
| Demonstration start | `12` |
| Reset | `reset()` and native form reset return initial connected value, normalized to current bounds |

The effective maximum is the last reachable lattice point anchored at min. The wheel ignores unstable center angles, handles ±180° wrap, cancels on Escape or pointer cancellation; named form value is the integer decimal string.

`value` is programmatically assignable and does not emit artificial user events. User events are bubbling and composed with `{value}` details; movement can preview transient values, and `change` indicates actual commitment. Named form value, disabled behavior and form reset are supported with browser ElementInternals.

## Interaction and accessibility

Turn the wheel; keyboard arrows, PageUp/PageDown, Home/End, or native number input and tabs. Visible focus and accessible native or role-based semantics supplement the artwork. Mechanical motion settles into the actual value. Disabling or cancelling a gesture does not fabricate an application commit. The SVG is original authored vector geometry. Reduced motion suppresses the decorative transition; model state and keyboard operation remain available. No real machine or remote service is connected. Browser QA is pending for this exact source; no full accessibility or production claim is made.

## Detailed developer resources

- [Making of](MAKING-OF.md): actual geometry, native mechanism and lifecycle implementation.
- [Testing](TESTING.md): precise component regression matrix and historical verification.
- [Standalone consumer](examples/consumer.html): real local integration with application-owned state or form.
- [TypeScript declaration](types.d.ts): native element interface and typed user event details.
