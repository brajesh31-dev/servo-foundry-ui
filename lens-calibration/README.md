# Lens Calibration

Real split comparison with two original code-authored registered specimens in the same coordinate frame. One fictional specimen is artistically offset and toned, the other aligned. At 0 all unaligned; at 100 all calibrated; clip width and handle reflect exact value.

## Usage and contract
`value` 0–100 calibrated-left percentage, complementary right; native range with `step` positive divisor of 100 (otherwise 1), optional `label`. User input/change, silent programmatic property, disabled/fieldset/reset and named form value decimal. Native pointer and keyboard; no external image/video or actual optical calibration instructions.

## Test plan
Verify 0/50/100 clip widths 0/220/440, complementary text, pointer/keys, step fallback, FormData, independent instances disabled/reset, 320px/reduced motion, no network/media. Local offline pack/install only after reviewed package exists.

## Local package and demo

Open the [standalone demo](index.html) from a static server. Build the private source preview with `npm pack ./lens-calibration --offline --ignore-scripts`. The proposed package name is `@brajesh31-dev/servo-foundry-lens-calibration`; public registry publication has not yet been verified.

## Detailed developer resources

- [Making of](MAKING-OF.md): actual geometry, native interaction, state and lifecycle.
- [Testing](TESTING.md): component-specific regression matrix and dated source evidence.
- [Standalone consumer](examples/consumer.html): real local application or named form.
- [TypeScript declaration](types.d.ts): actual custom element contract and typed input/change events.
