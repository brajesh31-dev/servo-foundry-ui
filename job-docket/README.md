# Job Docket · RF-22

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/job-docket/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html) · [Verification notes](TESTING.md)

Four fictional task rows contain native checkboxes represented by mechanical stamp plates. Each actual checked state rotates its plate and reveals a checkmark and completion light. A real progress indicator follows the selected count. The checklist is browser-local sample data, not proof that a particular real inspection, repair or safety check has been completed.

## Local use

```sh
npm pack ./job-docket --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

The development manifest is private; source and isolated archives are available for testing.

```html
<script src="job-docket/job-docket.js" defer></script>
<rf-job-docket name="job" value="inspect"></rf-job-docket>
```

| API | Meaning |
| --- | --- |
| `value` | Fresh canonical ordered array of inspect, label, proof and file IDs, reflected as comma-separated attribute. Unknown/duplicate entries are ignored. |
| `name` | Repeated field name in native FormData where ElementInternals is supported. |
| `disabled` | Native checkboxes and bulk actions disabled; disabled fieldset respected. |
| `reset()` | Restore first connection's initial selected IDs without user events. |
| `input`, `change` | Actual user toggle/all/clear only; detail value, completed, total, action and id (null for bulk). |

Each selected ID contributes one repeated named form entry. Empty, unnamed or disabled components contribute none. Native form reset restores original selected IDs, and form state restoration uses JSON. Caller assignments do not emit synthetic events. An unchanged bulk operation has no event.

## Mechanical interaction and semantics

Each stamp row is an actual labelled native checkbox spanning the artwork. Visual checkmarks, text DONE/OPEN and the native checked value all represent the same canonical state. The decorative glyph turns and stamp seats only for the selected row. Mark all and Clear all act on the actual checked state; disabled boundary buttons avoid no-op actions. When a user bulk action disables its active button, focus moves to the other usable one. Native Tab and Space remain supported. The progress bar and live output display the actual number of selected items, without claiming externally verified completion. A reduced-motion preference removes decorative transitions without altering checkboxes or form data.

The example reads native repeated FormData in memory and prevents external submission. Use application-specific task descriptions for the consumer; never treat the visual stamp as authorization or safety validation.

## Verification

Check native pointer and Space, normalized duplicates/unknowns, progress, all/clear and exact event counts, copied event arrays, native FormData repeated name changes, disabled fieldset and reset, independent instances and 320px layout. Current source/host evidence is recorded in the registry.

Original MIT software and vector art, silent and entirely local.
