# Tool Tagger · RF-25

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/tool-tagger/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html) · [Verification notes](TESTING.md)

Tool Tagger is a real unique, removable tag input represented by a physical label rack. Type a fictional tool label then Enter or Add; the tag becomes a seated tile. Every tile has an actual accessible native remove button. Backspace on an empty draft removes the last committed tag. Empty, duplicate and over-limit additions never commit a value.

## Local use

```sh
npm pack ./tool-tagger --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

The local manifest is private until an independently verified code-only registry release.

```html
<script src="tool-tagger/tool-tagger.js" defer></script>
<rf-tool-tagger name="tools" value='["Caliper","Brush"]' limit="8" maxlength="24"></rf-tool-tagger>
```

| API | Contract |
| --- | --- |
| `value` | Fresh ordered array of normalized unique string labels; corresponding JSON attribute. |
| `limit` | Maximum number of tags, 1–20, default 8. |
| `maxLength` | Maximum label UTF-16 units 1–48, default 24. |
| `required` | At least one committed label; drafts alone do not satisfy validity. |
| `disabled` | Blocks draft edits and user mutation including disabled fieldset. |
| `reset()` | Clears draft and restores first connected committed labels. |
| `input`, `change` | One pair of composed bubbling events on successful add/remove; each detail.value is a fresh array. |

Labels are NFC normalized, surrounding whitespace trimmed and internal whitespace collapsed. Uniqueness comparison is case insensitive. Invalid entries and malformed JSON are normalized. Draft and committed strings are bounded without leaving an incomplete trailing surrogate. The named form contributes each committed label as a repeated FormData entry; unnamed or empty lists contribute none. Required validity is checked with ElementInternals where supported, and state restoration uses JSON. Property assignments emit no fabricated user actions.

## Interaction and artwork

The dark label mandrel includes a native text field and mechanical add button. A successful addition seats a new physical tile into the rack; the removal button releases it. The text is constructed via DOM textContent, including unusual punctuation and markup-looking characters. A user can add through Enter and remove through native keyboard activation or Backspace. Draft input and duplicate/full-rack status never masquerade as commits. Focus is restored to the field after add or removal; when a focused external tile disappears due to app state, focus moves to a surviving removal button or the field. Reduced motion omits the seating effect and preserves all state.

## Verification

Check actual add/remove, duplicate rejection, full-rack rejection, whitespace/case normalization, literal tag labels, Backspace, form repeated entries and validity, length clipping, reset, disabled form fieldset, copied arrays, independent instances, keyboard focus and small-screen overflow. Current hosted evidence belongs in the registry. No external services, sound or actual label-printing equipment is involved.

Original MIT software and original code-native artwork.
