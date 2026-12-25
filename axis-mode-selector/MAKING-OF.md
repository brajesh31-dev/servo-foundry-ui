# Axis Mode Selector: a native finite select drives a numbered rotary switch

The original vector mechanism is a rotary switch with a numbered ring and visible copper knob. The native select beneath it is the only editor. The illustration does not invent a second drag or click model, nor imply that a robot axis is moving. The modes are arbitrary local view labels.

Each option has a literal string ID and label, plus a normalized Boolean disabled flag. The option reader considers the first eight entries, trims nonempty ID/label strings, bounds ID to 48 and label to 64 UTF-16 units, drops duplicate IDs and ignores malformed entries. Only literal true disables an option. Missing options attribute uses the built-in horizontal, vertical, paired and disabled legacy set; malformed JSON or non-array input results in no options. The current options getter yields a fresh normalized array.

## Keep unavailable choices visible without accepting them

The native select is generated with DOM option elements. The displayed label for unavailable choices appends “(unavailable)” and the native option is genuinely disabled. Such choices still occupy numbered positions in the illustration. The selected ID always corresponds to an enabled available option. Invalid or disabled requested values fall back to the first enabled item. If none exist, the value is empty, the native select displays a disabled “No available modes” placeholder, and its field is omitted from FormData.

The value getter normalizes the current raw attribute against current options every time. An option-list edit can expose a fallback without rewriting the raw requested ID. If an old raw ID becomes valid again, it can reappear; code requiring permanent pruning can explicitly assign the normalized value after an option-list replacement. This reflects the actual implementation, not hidden memory or real equipment state.

## Geometry follows native order

The ring positions are −120 + index×240/(count−1) degrees, or zero for a single option. Each tick and numbered position is generated from that same order; disabled choices have dashed, muted marks. Selection rotates the knob to the active enabled option index. Default four options therefore use −120, −40, 40 and 120 degrees; Paired view occupies 40 degrees even though Legacy at 120 is unavailable.

The native select's option list and SVG ticks rebuild only when the normalized option signature changes; ordinary selection synchronizes existing options and rotates the knob. TextContent renders caller-provided labels, not arbitrary HTML. Knob movement is decorative transition, and reduced motion removes it without altering native selection.

Native input is stopped at the shadow boundary; native change on an actual different enabled value emits one composed input followed by change with {value}. Assignments and normalized option changes are silent. Native keyboard and platform chooser remain available, with a meaningful label. Disabled host/fieldset disables the select and excludes its form entry; a no-enabled state also omits the field rather than presenting a fake ID.

The named form field serializes the selected enabled ID. Reset restores the initially connected ID if currently available or the normal first-available fallback. State restoration accepts a serialized ID. The [consumer example](examples/consumer.html) uses caller-defined local view modes and demonstrates no-enabled options, silent option replacement, correct form omission and real reset. No actual axis, hardware or external controller participates.
