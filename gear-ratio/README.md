# Gear Ratio

> Development source preview; current hosted browser verification required.

Choose one of three visible meshing gear pairs. A ratio-correct counter-rotation and engaged selector fork follow the committed ID. The object itself is the single-choice radio.

## Installation

Serve the source checkout through a local static server and open [the example](index.html). The independently loadable classic script registers the custom element in the browser.

```html
<script src="gear-ratio.js"></script>
<rf-gear-ratio value="direct" name="sample"></rf-gear-ratio>
```

Local archive: `npm pack ./gear-ratio --offline --ignore-scripts`. Install the resulting tarball with `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz` in a separate disposable consumer. The actual private development manifest is `@brajesh31-dev/servo-foundry-gear-ratio@0.0.1`; no public registry package is claimed. Original SVG mechanisms are embedded software, no external media or runtime dependencies.

## Interface

| Contract | Value |
| --- | --- |
| Tag | `rf-gear-ratio` |
| Native/semantic function | single-choice radio |
| Attributes/properties | `value`, `disabled` |
| Value shape | `'low' | 'direct' | 'high'` |
| Demonstration start | `direct` |
| Reset | `reset()` and native form reset return initial connected value, normalized to current bounds |

The native radio controls emit composed input/change exactly once per actual selection; the form value is the selected ID.

`value` is programmatically assignable and does not emit artificial user events. User events are bubbling and composed with `{value}` details; movement can preview transient values, and `change` indicates actual commitment. Named form value, disabled behavior and form reset are supported with browser ElementInternals.

## Interaction and accessibility

Tab to the gearbox; arrows or Space select an option. Visible focus and accessible native or role-based semantics supplement the artwork. Mechanical motion settles into the actual value. Disabling or cancelling a gesture does not fabricate an application commit. The SVG is original authored vector geometry. Reduced motion suppresses the decorative transition; model state and keyboard operation remain available. No real machine or remote service is connected. Browser QA is pending for this exact source; no full accessibility or production claim is made.

## Detailed developer resources

- [Making of](MAKING-OF.md): actual geometry, native mechanism and lifecycle implementation.
- [Testing](TESTING.md): precise component regression matrix and historical verification.
- [Standalone consumer](examples/consumer.html): real local integration with application-owned state or form.
- [TypeScript declaration](types.d.ts): native element interface and typed user event details.
