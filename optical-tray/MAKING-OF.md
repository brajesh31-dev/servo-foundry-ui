# File tray geometry and data boundaries

The carrier translates down toward the scanner bed only when an actual File is selected. Opposing clamps close and a translucent beam and lens reflect the same selected state. The native input sits over the illustrated surface, not behind a decorative layer, and the remove action is a native button separate from the carrier.

A drop with exactly one File and valid metadata is treated like a successful picker selection. The component stores the File reference, renders only metadata with textContent and emits actual input/change information; it does not inspect file contents or network paths. Wrong size or type displays an explicit error while preserving an existing valid selection. The rendering does not distinguish actual safe contents from metadata. It should never be used as a content security validation layer. A consumer can generate harmless fixture data in memory, as the example does, to test the same state without touching private files.
