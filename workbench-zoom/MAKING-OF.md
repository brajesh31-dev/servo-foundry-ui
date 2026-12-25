# Workbench Zoom: real vector magnification inside a fixed viewer

The original graphic is a fictional printed sheet with decorative gear silhouettes, a grid, border, alignment marks and abstract printed labels. Its vector details are authored in the component; no photograph, camera feed, real equipment drawing or downloaded media is involved. The gear paths are simple decorative SVG perimeter points, not manufacturing instructions or a design for an actual mechanism.

The 500 × 270 SVG contains a stationary frame and a fixed clipping window (396 × 202 logical units at x52/y20). The illustrated sheet is its own group inside the clipping region. A selected zoom Z applies the transform translate(250 121) scale(Z/100) translate(−250 −121) to that group. Thus 100% preserves original geometry, 200% doubles its scale about the same center, and 50% halves it when permitted. At high zoom some printed details leave the visible fixed window. No new image is generated; no layer is substituted; actual vector scale changes.

The housing, frame, clipping rectangle and zoom rail are unaffected by the sheet transform. The physical rail knob separately moves from x72.5 to x427.5 based on (value−minimum)/(effective maximum−minimum), or the left end when the range collapses. The native range overlays the rail and shares its actual bounds. It remains the only editor; keyboard users need not manipulate SVG geometry. The readout and aria-valuetext describe actual percentage rather than relying on perceived image size.

## A bounded percentage lattice

Minimum is a normalized integer 50..499, default100. Requested maximum is integer 50..500, default300, and must not effectively fall below minimum. Step is integer 1..450, default25. Effective max equals min + floor((max(requested max,min)−min)/step)×step. The public value is a snapped/clamped integer lattice point. For min50, requested max500, step40, the reachable top is 490 and requested 200 snaps to 210. Degenerate ranges have one possible percentage and no divide-by-zero for knob projection.

Finite values round then snap. Missing or malformed value falls back to minimum. Programmatic bound/value changes synchronize the native range, numeric output, actual SVG scale and rail knob without emitting fake user interactions. The raw value attribute may retain its previous value through a bound change until reassigned; callers may assign the normalized exposed value after narrowing if they do not want a prior larger raw value to reappear later.

## Actual native gesture and form semantics

The native range begins an edit by capturing the first retained value. Input events update actual magnification and emit a composed input on genuine changes. On native commitment, change is emitted only if the final percentage differs from the recorded start. Disconnection, reset and disabling clear stored gesture state. Keyboard arithmetic remains native; visual zoom requires no timing and reduced motion cannot affect the scale.

The component is form-associated: the host name contributes a decimal percentage string, disabled host/fieldset contributes no field, serialized state restore reads that string. Reset restores the first connected value under the current bounds and step; it does not reset configuration. The [consumer example](examples/consumer.html) lets a host select real zoom, read genuine local FormData, adjust bounds and reset with a next-task read after default reset. The result is a fictional local display preference, not a photograph or actual workbench calibration.
