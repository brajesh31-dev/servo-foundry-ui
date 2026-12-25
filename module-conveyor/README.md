# Module Conveyor

**Development source preview. Current hosted browser verification required.**

Physical optics, servo, logic and coupler pucks move along a four-slot rail; the committed array changes only when placed.

## Install locally

Open the [standalone demo](index.html) on a local static server. The self-contained classic script registers its uniquely named custom element; no external dependencies or media.

```html
<script src="module-conveyor.js"></script>
<rf-module-conveyor value="optics,servo,logic,coupler"></rf-module-conveyor>
```

Local package creation: `npm pack ./module-conveyor --offline --ignore-scripts`. Install the resulting local tarball into a disposable consumer via `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz`. The manifest is currently private and versioned 0.0.1; no public package or release is claimed.

## Actual UI and API

| Contract | Behavior |
| --- | --- |
| Tag | `rf-module-conveyor` |
| Function | ordered array / reorder |
| Public properties | `value, disabled` |
| Initial sample | `[optics,servo,logic,coupler]` |
| Value contract | ordered string ID array |

Draft movement remains distinct from committed order. Input/change each emits a copied array on valid changed placement. Unknown/duplicate IDs are removed and omitted valid IDs appended; form value JSON, reset and native form reset restore original connection.

## Gesture and accessibility

Pointer pickup, drag/release or Space then arrows and Enter; Escape restores order. The mechanism itself carries input or status: the cover and actuator, the physical module rail, or the actual supplied robot status. Native controls, visible focus, text and semantic states provide feedback without relying on animation or color alone. System reduced motion disables visual movement, not the actual functional contract. Programmatic assignments do not fabricate user events or remote actions. The preview is fictional and local, not machine control or a connected service. Require exact browser, state and keyboard checks at desktop and narrow widths, disabled/reset and independent instance cases before production.

## Detailed developer resources

- [API reference](API.md): precise public properties, normalized state and event contracts.
- [Making of](MAKING-OF.md): source-specific visual mechanics and native semantic state.
- [Testing](TESTING.md): actual behavior, boundaries and regression plan.
- [Standalone consumer](examples/consumer.html): independently usable local integration.
- [TypeScript declaration](types.d.ts): strict public custom element interface and event detail.
