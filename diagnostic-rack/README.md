# Diagnostic Rack · RF-13

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/diagnostic-rack/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html)

Diagnostic Rack is an original searchable selection control. A fictional inspection scanner looks up finite records presented as removable physical plates. The selected plate is seated in a separate committed slot, with a stable text ID. Typing filters possible plates without replacing the committed record. Explicit Enter or pointer activation commits a new one. No diagnostics or device operations take place.

## Install and use

```sh
npm pack ./diagnostic-rack --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

These are local package commands; the development manifest remains private until actual registry release verification.

```html
<script src="diagnostic-rack/diagnostic-rack.js" defer></script>
<rf-diagnostic-rack name="inspection" value="optic"></rf-diagnostic-rack>
```

An application may set the `options` property to a fresh array of records with string id and label and optional detail. IDs are trimmed, unique, and capped at 100 characters; labels and details are bounded to 160 characters. Only the first 100 supplied entries are considered. Invalid entries are omitted, and invalid JSON supplied through the options attribute produces an empty list. Query comparison is case and accent insensitive across id, label and detail.

| API | Contract |
| --- | --- |
| `options` | Array of safe normalized selectable records, or JSON attribute. |
| `value` | Committed ID string; invalid or absent values read empty. |
| `disabled` | Disables text entry and closes suggestions; fieldset lifecycle respected. |
| `reset()` | Returns to initial ID if still present, otherwise no selection. |
| `input`, `change` | One of each only for a new committed choice; detail.value is an ID. |

A named form value is the committed ID or omitted if there is no selection. Queries are not form data. Programmatic changes are silent, and dynamic labels are rendered via textContent rather than inserted as markup.

## Interaction choreography

Focus or activate the scanner input to reveal matching removable plates. The active plate slides forward; the previously committed plate remains in its own slot until the user chooses a replacement. Enter or click commits; Escape, Tab or blur dismiss without choosing. Press ArrowUp or ArrowDown to cycle matching options; no results produces visible text and does not manufacture a choice. Closing returns the actual committed label to the textbox. Reduced motion removes the plate interpolation without changing selection.

## Accessibility and regression approach

The text box exposes combobox semantics, its expanded state, a labelled listbox and active descendant. Each option indicates whether its ID is committed. Keyboard users can interact without a pointer. Visible metal plate labels and the separate ID readout provide redundant feedback. Test with the intended assistive technologies and browser; a browser regression is not a universal accessibility certification.

Tests exercise filter by label, ID and details, accent matching, zero results, actual keyboard and pointer commits, escape cancellation, options updates, literal untrusted labels, independent instances, named form data and disabled/reset behavior. Exact hosted evidence belongs in the registry. This is a silent independent local control, not a live equipment diagnostic.

Original MIT software and code-rendered artwork.
