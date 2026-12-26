# Balance Rail · RF-053

A virtual weighted comparator, where the positions of two distinct physical-looking weights determine the actual two products and derived equilibrium. The rail visibly tilts toward the larger moment. Drag the weights along their respective side, or use the native distance range and mass selector. This is a purely local dimensionless mathematical model, not an instrument that controls real equipment.

[Standalone demo](index.html) · [API](API.md) · [Making-of](MAKING-OF.md) · [Testing](TESTING.md)

## One-file embed

```html
<script type="module" src="./balance-rail.js"></script>
<form>
  <rf-balance-rail name="balance" left="45" right="60" left-mass="4" right-mass="3"></rf-balance-rail>
</form>
```

The single script registers a form-associated native custom element. It contains all markup, original programmatic visual graphics, CSS and interaction logic; there are no runtime dependencies, external artwork, audio or network calls. The same file can load as a classic deferred script.

Two independent distances run from 10–100, and virtual masses 1–8. The derived products are not independently writable. Native form data submits a JSON object of current positions and masses. A balanced state means exact integer product equality, rather than visual appearance or tolerance guesses. Programmatic writes normalize silently and native reset restores the declared initial values.

Original runtime code is MIT licensed. The development package remains private.
