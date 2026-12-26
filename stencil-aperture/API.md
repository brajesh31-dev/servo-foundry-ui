# Stencil Aperture API

Tag: `rf-stencil-aperture`. The self-contained module registers itself once.

Attributes `left`, `top`, `right` and `bottom` accept edge positions in normalized integer percent. Defaults are 15, 15, 85, 85. Values clamp to 0–100; right and bottom must remain at least ten units greater than left and top, respectively. An invalid attribute value uses its default. During a user gesture, moving one edge cannot displace a different committed edge; travel stops at the minimum gap instead.

The `value` property returns a fresh object with all four edge positions. A partial assignment preserves omitted current edges, then normalizes left and top before constraining right and bottom. The `disabled` Boolean attribute/property and disabled ancestor fieldsets block user edits and native form submission. `name` is the normal custom form-element name. Form reset restores the current declared edge attributes; `reset()` offers the same local behavior.

The `specimen` slot accepts a visual element. The default illustration is an original generated-by-code fictional mechanical study. The element clips presentation only, not the source pixels or data; application logic may read the normalized rectangle and produce its own cropped data separately.

User edits dispatch bubbling composed `input` and `change` CustomEvents with a fresh `detail.value` object. Pointer drag emits intermediate input changes and one final change on release; a cancelled gesture restores the value as it stood when the pointer was captured. Programmatic assignments are silent. The native range can commit through browser keyboard/pointer input; blade handles offer equivalent keyboard commands.
