# Tray Transfer verification

The [fifteenth browser suite](../tools/test-fifteenth-controls.cjs) checks initial caliper selection; candidate highlight with four IDs changes neither value nor host events; transfer respects capacity and actual item order; returning caliper yields exact retained and available arrays; input/change detail lengths and ordering; named JSON FormData, reset and fieldset disabled. Historical [registry](../registry.json) evidence is commit d8b4c8389fa0f2f505ef6389e27b334d00b1a348 / Pages 51840808686, 1280,390,320. New docs/examples remain unverified in hosted browser.

| Regression | Expected |
| --- | --- |
| omitted catalog, invalid JSON, >40 entries | default six, empty, first40 inspected |
| duplicate/blank/overlong IDs and labels | cleaned bounded unique entries |
| limit0, fractional, oversized or invalid | 0, rounded, count-clamped, count fallback |
| highlight candidates without transfer | unchanged committed getter and FormData, zero host events |
| multi-add exceeds capacity | keeps existing retained order, appends earliest eligible available candidates |
| return subset | relative order of survivors stays |
| literal label markup | text, no injection |
| change limit/catalog, re-expand | raw suppressed values may reappear until reassigned normalized |
| set property directly | normalized, no input/change |
| fieldset disable | native controls unavailable and FormData omitted |
| form reset | first connected retained selection bounded by live config |
| two instances | separate candidate and selected state |

Use [consumer](examples/consumer.html) to highlight candidates, click Read before transfer and compare actual FormData after explicit button; return an item, inspect pair events, assign a preset, toggle fieldset and reset form (read next task after native reset). Check narrow widths, both motion preferences, keyboard multi-selection and explicit transfer without drag. Browser-native option text rendering differs by platform; verify usable short labels and focus. Test screen-reader names manually. New example syntax and links checked locally, hosted and compiler verification pending.
