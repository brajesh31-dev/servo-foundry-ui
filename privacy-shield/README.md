# Privacy Shield

A fictional local sample text field and a true native mask/reveal toggle. The illustrated shutter is the native button; pressing it opens/closes the two metal panels and changes the actual input type between password (masked display) and text (revealed display). No password security, authentication, encryption, verification or actual protection is claimed. Do not enter real secrets: the host attribute, JavaScript and form data retain the sample text even when masked.

## Contract

Load the script and use `<rf-privacy-shield value="fictional sample" maxlength="48" name="sample"></rf-privacy-shield>`. The one-line string removes newlines and clips to maxlength 1–128 UTF-16 units (default 48), avoiding broken trailing surrogate pairs. `required`, `label`, `disabled`, `revealed` and `value` are configurable. Empty required sample is invalid; native form validity and reset supported. Named FormData intentionally contains the literal sample, not masking glyphs. Programmatic sample changes are silent; real edits emit input and a committed change with `{value}`. User shutter toggle emits a separate composed `reveal-change` event with `{revealed:boolean}`, never pretending a mask change is a text edit.

The native input uses actual password/text rendering and retains selection when supported during type changes. Reset/state restore masks the display again; disabled host/fieldset hides and disables the editor, omitting its form field. The output shows only count and display status, not a duplicate of sample text. No network, persistence, real device or sound.

## Verification

Inspect actual native input type and value, shutter aria-pressed/accessibility, keyboard/button mask and reveal, unchanged literal sample and form value across toggles, no text change event on reveal, exact reveal event, disabled automatically masks, reset masks/restores initial sample, required/maxlength/Unicode, independent instances, 320px and reduced motion. Use invented sample data only. Hosted verification pending for this draft.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only source preview with `npm pack ./privacy-shield --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-privacy-shield` is not a publication claim.

## Detailed developer resources

- [Making of](MAKING-OF.md): actual native interaction, retained state and boundaries.
- [Testing](TESTING.md): component-specific regression plan and historical evidence.
- [Standalone consumer](examples/consumer.html): independent local sample fields and real form state.
- [API reference](API.md): exact public properties, normalized state and event contract.
- [TypeScript declaration](types.d.ts): native custom element API and typed event detail.
