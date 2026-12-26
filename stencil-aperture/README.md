# Stencil Aperture · RF-052

An original four-edge viewport crop editor. The physical brass handles move independent metal blades, and the registered image field is actually clipped to the resulting rectangular aperture. This is a normalized browser layout control, not an optical instrument or real-world calibration tool.

[Standalone demo](index.html) · [API](API.md) · [Making-of](MAKING-OF.md) · [Testing](TESTING.md)

## Embed one file

```html
<script type="module" src="./stencil-aperture.js"></script>
<form>
  <rf-stencil-aperture name="crop" left="12" top="18" right="88" bottom="92"></rf-stencil-aperture>
</form>
```

The runtime has zero dependencies: the stylesheet, original fictional blueprint, markup, geometry and native custom-element implementation share the same JavaScript file. It can also load as a classic deferred script. Move any knurled edge with a mouse or touch; arrow keys, Page Up/Down, Home/End and native range alternatives operate the actual state. The minimum opening in either dimension is 10 percentage points.

The native form value is a JSON object containing the four edges. Programmatic updates and form reset are supported. For application content, put a local image or other bounded visual element in the named `specimen` slot; the same clip region applies. No image content is read or transmitted.

No dependencies, additional runtime files, audio or external assets are needed. Original code is MIT licensed; the development package remains private.
