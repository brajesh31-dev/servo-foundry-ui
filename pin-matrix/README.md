# Pin Matrix · RF-055

A reusable multi-cell binary pattern editor with independent physical-looking brass pins. Each raised/sunken visual state is the actual Boolean value. A drag stroke uses the inverse state of the first pin, so one gesture can paint or erase several cells without repeatedly toggling a revisited pin. Keyboard direction keys move focus in the real grid, and Space or Enter toggles the focused pin. Bulk invert, clear and raise actions mutate the same mask.

[Standalone demo](index.html) · [API](API.md) · [Making-of](MAKING-OF.md) · [Testing](TESTING.md)

## One-file embed

```html
<script type="module" src="./pin-matrix.js"></script>
<form>
  <rf-pin-matrix name="mask" rows="4" cols="4"></rf-pin-matrix>
</form>
```

The single runtime owns all visual markup, original programmatic graphics and CSS in its shadow root. No image, audio, other runtime file or dependency is necessary. A classic deferred script also works.

The native form-associated element submits a JSON two-dimensional array of Booleans. Dimension attributes accept 2–8. Row and column changes retain existing overlapping cells; property writes normalize to the active dimensions. Each instance owns its own independent matrix and supports disabled fieldset behavior and actual form reset.

This is a fictional local UI mask editor, not a hardware controller. Original code is MIT licensed; the development package stays private.
