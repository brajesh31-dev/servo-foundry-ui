# Bench Assembly

> **Development source preview; browser verification pending.**

Robot base, arms and optics seat as real progress crosses each assembly threshold. The physical prop is the controlled progress, not an illustration alongside a generic widget.

## Local preview and installation

Open the [standalone demo](index.html) from a local static server. Use the self-contained original script:

```html
<script src="bench-assembly.js"></script>
<rf-assembly value="0"></rf-assembly>
```

From the repository root, build a local tarball with `npm pack ./bench-assembly --offline --ignore-scripts`. The manifest is marked private while this is a source preview; public GitHub Packages and public npm are not claimed. The package name planned for qualified publication is `@brajesh31-dev/servo-foundry-bench-assembly`. No runtime dependency or external assets.

## API and state

| Contract | Behavior |
|---|---|
| Tag | `rf-assembly` |
| Primary UI | controlled progress |
| Attribute/property | `value` |
| Initial example | `0` |
| Example committed value | `100` |
| Keyboard | Controlled programmatically; demo buttons expose progress; it is not a clickable progressbar. |

The host owns progress and sets `.value`; programmatic updates reflect immediately. The demo advances simulated local progress. No claim of a remote task or automatic successful operation.

Progress is display state, not a submitting form control; it has `role=progressbar` with a 0–100 status. Use `reset()` to restore the initial value (the progress component resets to zero). The component owns only its local presentation state, not remote operations.

## Visual choreography

Rest: the moving part is stable at the value; surrounding instrumentation remains stationary. Contact: the actual semantic hit target receives keyboard, pointer or touch activation. Motion follows the value; the committed pose and status reflect it. Reduced motion removes decorative interpolation, never the final state. The geometry and palette are original inline vector rendering. No sound or external media is required.

## Accessibility, integration and verification

The native focus target remains visible and has an accessible name. Labels/status communicate the value without color or animation alone. Use a meaningful name and provide application context as needed. Keep the host inside a responsive container. The preview uses no network, analytics, physical hardware or confidential data. Browser tests must validate the actual state, event and viewport behavior before release; the source does not claim complete accessibility conformance.
