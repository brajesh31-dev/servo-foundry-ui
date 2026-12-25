# Paint Cartridge · RF-23

[Live standalone demo](https://brajesh31-dev.github.io/servo-foundry-ui/paint-cartridge/) · [Catalogue](../README.md) · [Making of](MAKING-OF.md) · [Typed contract](types.d.ts) · [Consumer example](examples/consumer.html) · [Verification notes](TESTING.md)

Paint Cartridge embeds a real browser-native color picker in a mechanical pigment drum. The selected value is the actual six-digit hexadecimal color. The drum fill, separate sample and readable label follow the selection rather than pretending a decorative random color is user input.

## Local use

```sh
npm pack ./paint-cartridge --offline --ignore-scripts
npm install --offline --ignore-scripts /absolute/path/to/archive.tgz
```

The manifest is development-private. Load the original local script and instantiate:

```html
<script src="paint-cartridge/paint-cartridge.js" defer></script>
<rf-paint-cartridge name="paint" value="#168b77"></rf-paint-cartridge>
```

| API | Contract |
| --- | --- |
| `value` | Six-digit #RRGGBB normalized lowercase; invalid falls back to #168b77. No alpha channel. |
| `label` | Optional accessible name for native color input. |
| `disabled` | Blocks native interaction, including disabled fieldset. |
| `reset()` | Restore first connected original color. |
| `input`, `change` | Genuine user changes/commit only, composed bubbling detail.value. |

The named form submits the normalized #rrggbb string, and browser form restore accepts that state. Caller assignments are silent. The exact system color chooser varies by platform; the reusable component does not reimplement that chooser or trigger an external selection flow.

## Physical design and interaction

The drum rectangle and independent visible sample share a normalized state. The native color input overlays the drum face exactly, retaining browser-native behavior and keyboard focus. Artwork is decorative and does not intercept the input. The drum face has a visible hover/focus indicator; a readable hexadecimal value identifies the actual color without needing to distinguish hue. Color interpolation is decorative; reduced motion removes it, while exact SVG fill attributes remain the selected value. The sample consumer can programmatically set a color and inspect FormData without network or device operations.

## Verification

Exercise actual native color input value changes, precise two SVG fills, visible hex label, genuine event order, malformed fallback, separate instances, native form data, reset and disabled fieldset, 320px and reduced motion. The system chooser is browser-native, so a hosted interaction test cannot certify every platform's picker. See the exact source and hosted registry record for verification.

Original MIT software and code-rendered art; no sound or hardware.
