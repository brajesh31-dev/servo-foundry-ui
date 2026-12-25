# Gear Ratio: one native radio choice, three meshing gear pairs

## The semantic mechanism

Every bay contains a native radio input with the same local group name, its own accessible label and original SVG gear pair. The radio overlays the physical bay, not a distant menu or hidden proxy. The fieldset and legend describe one choice. Native checked state drives CSS selectors for the selected teeth, indicator lamp, fork and colored background. Exactly one bay is retained: low, direct or high. Unsupported values normalize to direct rather than leaving the mechanism ambiguous.

The three IDs map to actual displayed tooth counts and labels:

| ID | Driver / driven teeth | Display ratio | Driver / driven angular change |
| --- | --- | --- | --- |
| low | 12 / 24 | 2:1 reduction | +46° / −23° |
| direct | 18 / 18 | 1:1 direct | +46° / −46° |
| high | 24 / 12 | 1:2 overdrive | +46° / −92° |

The tooth count determines the generated path: four perimeter points per tooth alternate between root and tooth tip. The pitch radius used for this visual construction is 1.45 times the tooth count, so the complementary pairs occupy the same housing geometry. Driven phase initially offsets the teeth by half a tooth pitch (180 divided by its tooth count). Center distance is the sum of the two visual pitch radii plus 1.2. Each bay has its own gradient ID, avoiding duplicate references within the same shadow tree.

The selected driver turns +46°, while the driven gear turns −46 times driver teeth divided by driven teeth, added to its initial phase. The sign expresses opposite rotation; the magnitude distinguishes reduction, direct and overdrive. These are original code-authored visual ratios, not a manufacturing design or a real torque controller. The moving fork and the lit lamp indicate the committed choice even when the gear motion is suppressed.

## State, events and accessibility

The native input event is stopped at the shadow boundary; the native radio change commits the selected ID and emits exactly one bubbling/composed input event followed by one change, each with a fresh detail containing value. Rechoosing the already selected radio is not a new application transition. Host property assignment updates radio selection and the mechanical visuals silently.

Native radios supply Tab entry, arrow navigation and Space activation. The SVG is aria-hidden, but each radio has the ratio and choice name; text labels and counts are not replaced by color. Focus-visible is drawn around the physical bay. The reduced-motion query removes transitions, not selection.

The named form host serializes the selected ID via ElementInternals. Its internal radio name groups the shadow inputs, while the host's name determines the outer form field. Disabling a fieldset disables actual internal radios; an enabled form contributes its selected ID. Reset restores the first connected choice. Independent shadow roots ensure two gearbox instances do not share internal checked state.

The [consumer example](examples/consumer.html) uses two separate named gearboxes in one local form. The first selection can change without changing the second; the consumer reads actual FormData, not values inferred from which pictures look active.
