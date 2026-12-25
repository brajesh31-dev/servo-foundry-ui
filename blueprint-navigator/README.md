# Blueprint Navigator

A real local pan-and-zoom viewport containing an original fictional abstract print. The drawn forms are only geometric decorative samples, not a real blueprint, equipment or engineering drawing. The original sheet is transformed by the retained coordinates within a stationary clipped window.

## Contract

Load the script and use `<rf-blueprint-navigator name="view" x="0" y="0" zoom="100"></rf-blueprint-navigator>`. `value={x,y,zoom}` getter returns full independent view state; partial assignments supported. Logical x/y coordinates clamp −120..120 and snap to 5; y positive is visually down. Zoom 50..250 in 10% increments; 100% is actual scale1. Drag physical window with pointer capture; arrows move 5 logical units, Shift 25, +/− 10% zoom, Home centers and sets100%. Three separate native ranges and center button provide keyboard/pointer alternatives. Input preview on changes and change once for final differing pointer/native gesture or accepted keyboard action. Escape/pointercancel/lost capture restores initial gesture state without change commit; disable/reset/disconnect cancel silently. Programmatic state silent. Named form JSON, reset initial state, disabled fieldset omission and state restore.

## Verify

Exact transform for pan/zoom, actual clip fixed, native ranges and keyboard, pointer delta using window-relative logical coordinates, cancellation and no duplicate commit, independent instances, form/reset/disabled, clamping/steps, 320px/reduced motion. No camera, external image, real equipment design, sound or network. Hosted verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only source with `npm pack ./blueprint-navigator --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-blueprint-navigator` is not a publication claim.

## Detailed developer resources

- [API reference](API.md): precise public properties, normalized state and event contracts.
- [Making of](MAKING-OF.md): source-specific visual mechanics and native semantic state.
- [Testing](TESTING.md): actual behavior, boundaries and regression plan.
- [Standalone consumer](examples/consumer.html): independently usable local integration.
- [TypeScript declaration](types.d.ts): strict public custom element interface and event detail.
