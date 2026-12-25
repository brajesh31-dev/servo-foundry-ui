# Code Wheels

A fictional fixed-length local sample digit label, not an authentication code, password, OTP generator or verification system. Each physical drum contains a genuine native digit select plus next/previous buttons. A selected digit is actual retained string state, not a cosmetic rotation.

## Contract

Load the script and use `<rf-code-wheels length="4" value="0127" name="sample"></rf-code-wheels>`. Length is an integer 2–8, default 4. Value is a string of exactly that many ASCII digits: shorter digit strings are right-padded with zero, longer strings truncated, invalid strings normalize to zeros. Leading zeros are retained. Each drum wraps independently 9→0 or 0→9; no carry is implied.

Native selects support keyboard/platform selection; native buttons increment/decrement one digit and emit exactly one bubbling/composed input and change per actually changed sample. Rechoosing an existing digit is silent. Programmatic value/length updates are silent. Disabled fieldset or host prevents editing and omits named FormData; reset returns initial connected string normalized to current length. State restoration uses serialized sample string. Values are not checked against any reference and never authenticate anything.

## Verification

Check initial 0127, previous/next wrap, native select keyboard choice, no carry between drums, leading zeros preserved, count change/invalid normalization, event payloads, form reset/disabled/actual FormData, multiple instances, 320px wrapping and reduced motion. No external services, protected/media assets, sound, actual device or security operation. Hosted verification pending.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only source preview with `npm pack ./code-wheels --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-code-wheels` is not a publication claim.

## Detailed developer resources

- [Making of](MAKING-OF.md): actual native interaction, retained state and boundaries.
- [Testing](TESTING.md): component-specific regression plan and historical evidence.
- [Standalone consumer](examples/consumer.html): independent local sample fields and real form state.
- [API reference](API.md): exact public properties, normalized state and event contract.
- [TypeScript declaration](types.d.ts): native custom element API and typed event detail.
