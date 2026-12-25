# Indexed station mechanism

The three station plates start 120 degrees apart, with a fixed pointer above the circular workbench. The selected ID maps to one of three angular indices. On a change the shortest signed index delta is normalized into one step of either direction, and the accumulated carousel rotation brings the selected plate back to the pointer. Focus traversal alone does not rotate the disc or change the active panel.

The three native buttons are tabs with aria-selected and a roving tab stop. Consumer content lives in named slots, not cloned strings. Only the selected tabpanel is exposed; hidden content retains local control state. The real application can select a different station, which updates the semantic selection and returns focus from a disappearing panel. The example demonstrates a typed draft that remains available after a temporary station change. Reduced motion disables interpolation while preserving the chosen station and actual content.
