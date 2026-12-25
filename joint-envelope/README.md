# Joint Envelope

Independent generic fictional angle pair in −135°…+135° abstract range. Two radial physical handles (different radii so equal bounds remain draggable), actual sector and numeric endpoints. Pointer rotation tracks incremental wrapped angle with capture; cancel restores start. Separate native sliders support keyboard and accessible values.

## Usage and contract

`lower`, `upper`, `value={lower,upper}`, step integer 1..30 divisor of 270 else 5, bounds always lower≤upper (pair assignment sorts; single endpoint clamps). Named form JSON/reset/restore/disabled. Input on actual changes and one change per committed pointer/native range gesture; programmatic silent.

## Test plan

Verify equal endpoints/zero arc, crossing restricted, full arc, angle wrap, pointer cancellation, range keyboard, FormData/reset, independent instances/disabled, 320px/reduced motion. Fictional visual UI only, no physical equipment guidance or control. Local offline package commands only once reviewed package exists.

## Local package and demo

Open the [standalone demo](index.html) from a static server. Build the private source preview with `npm pack ./joint-envelope --offline --ignore-scripts`. The proposed package name is `@brajesh31-dev/servo-foundry-joint-envelope`; public registry publication has not yet been verified.

## Detailed developer resources

- [Making of](MAKING-OF.md): actual geometry, native interaction, state and lifecycle.
- [Testing](TESTING.md): component-specific regression matrix and dated source evidence.
- [Standalone consumer](examples/consumer.html): real local application or named form.
- [TypeScript declaration](types.d.ts): actual custom element contract and typed input/change events.
