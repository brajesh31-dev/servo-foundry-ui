# Serial Stamp · RF-24

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/serial-stamp/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html) · [Verification notes](TESTING.md)

Serial Stamp is a bounded native one-line text input. The engraved plate shows the exact retained fictional string; punctuation and HTML-looking text are rendered literally, not parsed as markup. The input provides real value, count, and form validity rather than presenting an immutable decorative serial number.

## Local use

```sh
npm pack ./serial-stamp --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

The private development manifest identifies a local package only.

```html
<script src="serial-stamp/serial-stamp.js" defer></script>
<rf-serial-stamp name="serial" value="SF-0127" maxlength="24" minlength="3" required></rf-serial-stamp>
```

| API | Meaning |
| --- | --- |
| `value` | Literal single-line string, clipped to maxlength. |
| `maxLength` / `maxlength` | UTF-16 code unit cap from 1–64, default 24; clipping avoids a dangling high surrogate. |
| `minLength` / `minlength` | 0 through effective maximum; nonempty shorter values are invalid. |
| `required` | Empty value becomes missing. |
| `label` | Optional visible/accessible input label. |
| `disabled` | Native input disabled, including fieldset. |
| `validity`, `validationMessage`, `willValidate`, `checkValidity()`, `reportValidity()` | Native form-associated custom element validity where supported. |
| `reset()` | Restore initial text within current bounds. |
| `input`, `change` | Real native input or commit event with normalized value. |

Line breaks are removed like a native text input. Optional empty strings are valid even when a positive minimum is configured. A required empty value or a nonempty too-short value sets the actual ElementInternals validity flag with an explanatory message. Disabled values are excluded from form submission. Named FormData includes the retained literal string; reset and state restore use normal lifecycle.

## Mechanism

A fixed engraved nameplate sits under a small illustrated stamp head. The real keybed is a native labelled input; the art reflects its text with textContent, never arbitrary HTML. Focus moves the decorative stamp head briefly, not the real value. The visible count and explanatory status identify length and invalidity. An accessible description and aria-invalid connect the input to the same feedback. Reduced motion removes the decorative focus motion.

Use only fictional text in this demo; no hardware marking, sign-in data, remote validation, network or file read is performed. The local example reads FormData if valid and prevents submission.

## Verification

Test literal markup-looking strings retained as text, max length, surrogate boundary, required missing and too-short flags, valid value, native keyboard and pointer focus, form reset, disabled, independent instances and 320px viewport. The registry records exact browser evidence.

Original MIT software, silent and local.
