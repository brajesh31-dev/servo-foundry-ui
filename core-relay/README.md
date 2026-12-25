# Core Relay

**Development source preview. Current hosted browser verification required.**

The service bot changes its arm, face and indicator pose only from externally supplied idle, working, error or ready state.

## Install locally

Open the [standalone demo](index.html) on a local static server. The self-contained classic script registers its uniquely named custom element; no external dependencies or media.

```html
<script src="core-relay.js"></script>
<rf-core-relay status="idle"></rf-core-relay>
```

Local package creation: `npm pack ./core-relay --offline --ignore-scripts`. Install the resulting local tarball into a disposable consumer via `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz`. The manifest is currently private and versioned 0.0.1; no public package or release is claimed.

## Actual UI and API

| Contract | Behavior |
| --- | --- |
| Tag | `rf-core-relay` |
| Function | application status display |
| Public properties | `status, value, message, disabled` |
| Initial sample | `idle` |
| Value contract | idle | working | error | ready |

The bot does not run an AI or hardware service and never advances status automatically. Literal bounded message, polite status, one optional acknowledge event per error/message, acknowledgement does not change actual status. Reset restores original status and message.

## Gesture and accessibility

State is application assigned. Error acknowledgement is a native keyboard-operable button. The mechanism itself carries input or status: the cover and actuator, the physical module rail, or the actual supplied robot status. Native controls, visible focus, text and semantic states provide feedback without relying on animation or color alone. System reduced motion disables visual movement, not the actual functional contract. Programmatic assignments do not fabricate user events or remote actions. The preview is fictional and local, not machine control or a connected service. Require exact browser, state and keyboard checks at desktop and narrow widths, disabled/reset and independent instance cases before production.

## Detailed developer resources

- [API reference](API.md): precise public properties, normalized state and event contracts.
- [Making of](MAKING-OF.md): source-specific visual mechanics and native semantic state.
- [Testing](TESTING.md): actual behavior, boundaries and regression plan.
- [Standalone consumer](examples/consumer.html): independently usable local integration.
- [TypeScript declaration](types.d.ts): strict public custom element interface and event detail.
