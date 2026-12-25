# Making Work Log

The original illustrated paper roll is a real native multiline textarea, not a rendered sample of a fake editor. The roller and housing are original SVG; the editable ruled paper uses CSS. The user can insert a line break, select literal text, correct it and resize the native field.

## Text is the state

The host's text value normalizes CRLF and CR into LF. Whitespace, punctuation and markup-looking literal text are not interpreted or trimmed. The maximum defaults to 240 UTF-16 units and can be configured between 1 and 2000; clipping avoids leaving a trailing high surrogate. The minimum defaults to zero and is bounded by the current maximum. Rows range from 2 to 10. Required empty and nonempty short values are invalid; optional empty remains valid.

The native textarea supplies focus and input semantics. Focus captures the current text at the start of an edit. Genuine input normalizes the value and emits input only when the retained text changed. On native commitment, change is emitted if the text differs from the captured start. Programmatic assignment or reset is silent, rather than inventing a user action. Label and name are host attributes, not invented custom getter properties.

## Actual form and validity

ElementInternals supplies the named form value and validity. A named field passes its literal normalized string to FormData. A disabled fieldset omits it. Reset restores the first connected value under the current clip limit. State restoration accepts the serialized text. The displayed count, required/minimum error and accessible invalid state reflect this actual model.

## Material and interaction

The ruled gradient follows the textarea lines, so the paper itself is editable. The border and focused outline identify the actual target. Decorative motion is suppressed under reduced motion; the value and validation do not depend on animation. The [two-editor consumer](examples/consumer.html) uses separate fieldsets and local form reads. No text is sent externally or stored by the component.
