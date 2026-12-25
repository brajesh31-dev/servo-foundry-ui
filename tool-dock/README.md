# Tool Dock

> **Development source preview; browser verification pending.**

Seat and remove independent tools inside a four-slot modular robot dock. The physical prop is the multiple selection, not an illustration alongside a generic widget.

## Local preview and installation

Open the [standalone demo](index.html) from a local static server. Use the self-contained original script:

```html
<script src="tool-dock.js"></script>
<rf-dock></rf-dock>
```

From the repository root, build a local tarball with `npm pack ./tool-dock --offline --ignore-scripts`. The manifest is marked private while this is a source preview; public GitHub Packages and public npm are not claimed. The package name planned for qualified publication is `@brajesh31-dev/servo-foundry-tool-dock`. No runtime dependency or external assets.

## API and state

| Contract | Behavior |
|---|---|
| Tag | `rf-dock` |
| Primary UI | multiple selection |
| Attribute/property | `value` |
| Initial example | `empty / false` |
| Example committed value | `SEN,CLP` |
| Keyboard | Tab to a tool, then Space; each selection is independent. |

Emits composed bubbling `input` and `change` events on a user interaction; `event.detail.value` contains the value. Programmatic assignment updates the view without an artificial user event.

The form-associated custom element exposes a form value when it has a `name`, subject to browser support. Disabled and reset behavior are provided. Use `reset()` to restore the initial value (the progress component resets to zero). The component owns only its local presentation state, not remote operations.

## Visual choreography

Rest: the moving part is stable at the value; surrounding instrumentation remains stationary. Contact: the actual semantic hit target receives keyboard, pointer or touch activation. Motion follows the value; the committed pose and status reflect it. Reduced motion removes decorative interpolation, never the final state. The geometry and palette are original inline vector rendering. No sound or external media is required.

## Accessibility, integration and verification

The native focus target remains visible and has an accessible name. Labels/status communicate the value without color or animation alone. Use a meaningful name and provide application context as needed. Keep the host inside a responsive container. The preview uses no network, analytics, physical hardware or confidential data. Browser tests must validate the actual state, event and viewport behavior before release; the source does not claim complete accessibility conformance.
