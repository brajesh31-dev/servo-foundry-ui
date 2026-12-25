# Work Log

A real native multiline textarea sits on an illustrated paper roll. The textarea is the paper itself; a user edits literal text, including Enter/newline and punctuation, not a static preview or an artificial card. No notes are persisted externally.

## API and local usage

Load the standalone script and use `<rf-work-log name="notes" maxlength="240" rows="4"></rf-work-log>`. The `value` string normalizes CRLF/CR to LF; other whitespace and literal punctuation are preserved. `maxlength`/maxLength is 1–2000 UTF-16 units (default 240), clipping avoids broken trailing surrogate pairs. `minlength`/minLength is 0..maxLength, `rows` 2–10 (default 4), `required`, `label` and `disabled` configure native editing and validity. Required empty and nonempty too-short values are invalid; optional empty is valid. ElementInternals exposes actual validity/checkValidity/reportValidity. Input fires for genuine edits and change only when native commitment differs from edit start. Programmatic updates are silent; actual named FormData carries the value; fieldset disabling excludes it; reset restores first connected text. State restoration supports serialized text.

## Verification

Type multiple lines, literal markup-looking text and Unicode; verify actual retained value, characters and line breaks, no markup injection. Test maxlength, required/too-short flags, native focus, input versus commitment, form reset, disabled fieldset, FormData, two independent instances, 320px and reduced motion. No network, authentication, equipment control or audio. Hosted verification pending for this draft.

## Standalone and package preview

Open the [standalone demo](index.html) from a static server. Build the private code-only source preview with `npm pack ./work-log --offline --ignore-scripts`. The proposed GitHub Packages name `@brajesh31-dev/servo-foundry-work-log` is not a publication claim.

## Detailed developer resources

- [Making of](MAKING-OF.md): actual native interaction, retained state and boundaries.
- [Testing](TESTING.md): component-specific regression plan and historical evidence.
- [Standalone consumer](examples/consumer.html): independent local sample fields and real form state.
- [API reference](API.md): exact public properties, normalized state and event contract.
- [TypeScript declaration](types.d.ts): native custom element API and typed event detail.
