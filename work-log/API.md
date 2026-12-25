# Work Log API reference

Load work-log.js and use the native rf-work-log custom element. The public declaration is in [types.d.ts](types.d.ts). This table describes the current original source, not future methods.

| API | Type | Contract |
| --- | --- | --- |
| value | string | CRLF/CR to LF; literal whitespace and punctuation retained; clipped to current maximum |
| maxLength / maxlength | number | integer 1–2000, default 240 |
| minLength / minlength | number | integer 0..maxLength, default 0; optional empty value is valid |
| rows | number | integer 2–10, default 4 |
| required, disabled | boolean | native constraint and interaction/fieldset state |
| validity, validationMessage, willValidate | readonly | actual ElementInternals state |
| checkValidity(), reportValidity() | boolean | native validity operations |
| reset() | void | restore first connected text under current clip limit, silent |
| label, name | host attributes | native accessible name and named form association; no invented custom property |

Input/change are bubbling composed CustomEvents with detail.value as a string. Input means retained text changed; change occurs at native commitment when retained text differs from edit start. Programmatic assignment does not manufacture user events. A named form receives the actual literal text; disabled fieldset excludes it. State restoration accepts a serialized string. See [consumer example](examples/consumer.html), [making of](MAKING-OF.md) and [testing](TESTING.md).

The component is local-only. Application code owns persistence and external submission; validation at a trust boundary remains separate.
