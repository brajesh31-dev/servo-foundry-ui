# Optical Tray · RF-15

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/optical-tray/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html)

Optical Tray is a native single-file picker and drop area. The actual local File object is the selected value. A moving illustrated carrier, retention clamps and optical indicator communicate the real selection. Only filename, byte length and MIME hint are displayed; no file bytes are read, uploaded or parsed.

## Local use

```sh
npm pack ./optical-tray --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

Use the local source or reviewed offline archive. The manifest is development-private, not a public registry claim.

```html
<script src="optical-tray/optical-tray.js" defer></script>
<rf-optical-tray accept=".txt,text/plain" max-bytes="10000000"></rf-optical-tray>
```

## Contract

| API | Meaning |
| --- | --- |
| `file`, `value` | Selected actual File or null. Valid caller assignments are silent. |
| `accept` | Comma-separated native extension, MIME or wildcard metadata filters. |
| `maxBytes` / `max-bytes` | Local byte cap, default 10,000,000, bounded to 0–1,000,000,000. |
| `disabled` | Disables native picker, drop and removal. |
| `reset()` | Restores initial supplied File if still within current constraints, otherwise null. |
| `input`, `change` | Composed bubbling user event with `{file,name,size,type,source}`; source picker, drop or remove. |

Invalid replacement preserves an existing valid selection. If changed configuration makes the currently selected File incompatible, it is cleared with an explanatory status, without emitting a synthetic user action. Selecting a file with the native picker does not expose file-system paths. Caller assignment does not populate the native input files: the component holds its own File reference. There is no form association or submission.

## Mechanical interaction

The browser-native input overlays the actual tray; keyboard focus and pointer activation are real. Dropping an actual one-file DataTransfer into the tray commits the same object. A multiple-file drop is rejected, as is an extension/MIME mismatch or excess size. The carrier approaches the inspection chamber only when selected. The clamps close around it and the lens illuminates. Removing the file returns the carrier to a rest pose and restores focus to the picker. Reduced motion removes visual tweening only.

Use an actual harmless local fixture file in development and a meaningful accessible label when embedding. Extension and MIME filters are metadata hints, not content validation or malware checks. Do not send real private files to examples; the runtime does not read, upload or process bytes.

## Verification

Regression cases cover the actual native picker, transfer from a browser-generated one-file fixture, multiple-file rejection, size/type constraints, literal markup-like name, identity and event count, removal, reset, disabled, independent instances and viewport overflow. Check the exact source and hosted record before claiming verification. No external media, telemetry, data reader, object URL or network API.

Original MIT software and original vector geometry.
