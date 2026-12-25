# Privacy Shield API reference

This sample-only custom element uses native input masking; it provides no encryption, authentication or security boundary. Use invented sample text only. [TypeScript declaration](types.d.ts) describes its public properties and events.

| API | Type | Contract |
| --- | --- | --- |
| value | string | literal one-line sample, CR/LF removed, clipped to current maximum |
| maxLength / maxlength | number | integer 1–128, default 48 |
| required | boolean | empty sample is invalid when required |
| revealed | boolean | actual visible text type when enabled; disabled masks it |
| disabled | boolean | native control blocked and named form omitted |
| validity, validationMessage | readonly | actual local constraint state |
| checkValidity(), reportValidity() | boolean | native constraint operations |
| reset() | void | restores first sample and masks; silent |
| label, name | host attributes | accessible label and native form association |

Actual user text changes emit bubbling composed input and change with detail.value string. The native shutter emits a separate reveal-change with detail.revealed boolean and never fabricates text-change events. Programmatic property assignment is silent. The actual value remains present in component state and named FormData while native password rendering masks its display. State restore and disabling mask the display again. The component attempts to preserve native selection when changing input type.

[Standalone consumer](examples/consumer.html) reports only presence and length. Review [making of](MAKING-OF.md) and [testing](TESTING.md) for local sample-only boundaries.
