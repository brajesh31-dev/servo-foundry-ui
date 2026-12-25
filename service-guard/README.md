# Service Guard

**Development source preview. Current hosted browser verification required.**

Open the protective cover and hold the recessed actuator; completion or explicit review confirms only a fictional digital sample.

## Install locally

Open the [standalone demo](index.html) on a local static server. The self-contained classic script registers its uniquely named custom element; no external dependencies or media.

```html
<script src="service-guard.js"></script>
<rf-service-guard hold-ms="1300"></rf-service-guard>
```

Local package creation: `npm pack ./service-guard --offline --ignore-scripts`. Install the resulting local tarball into a disposable consumer via `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz`. The manifest is currently private and versioned 0.0.1; no public package or release is claimed.

## Actual UI and API

| Contract | Behavior |
| --- | --- |
| Tag | `rf-service-guard` |
| Function | two-stage sample confirmation |
| Public properties | `value (read-only), armed, holdMs, disabled` |
| Initial sample | `false` |
| Value contract | Boolean confirmed; confirm event |

No physical safety device, authorization or hardware connection. A confirmation event occurs once until reset. Early release, outside movement, blur, disabling, page hidden during frame update or pointer cancellation cancels. Separate review/confirm alternative remains keyboard accessible.

## Gesture and accessibility

Native Open, hold Space/Enter or pointer; Escape cancels, Review alternative is explicit. The mechanism itself carries input or status: the cover and actuator, the physical module rail, or the actual supplied robot status. Native controls, visible focus, text and semantic states provide feedback without relying on animation or color alone. System reduced motion disables visual movement, not the actual functional contract. Programmatic assignments do not fabricate user events or remote actions. The preview is fictional and local, not machine control or a connected service. Require exact browser, state and keyboard checks at desktop and narrow widths, disabled/reset and independent instance cases before production.

## Detailed developer resources

- [API reference](API.md): precise public properties, normalized state and event contracts.
- [Making of](MAKING-OF.md): source-specific visual mechanics and native semantic state.
- [Testing](TESTING.md): actual behavior, boundaries and regression plan.
- [Standalone consumer](examples/consumer.html): independently usable local integration.
- [TypeScript declaration](types.d.ts): strict public custom element interface and event detail.
