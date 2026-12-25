# Axis Mode Selector verification

## Historical source evidence

The registry identifies `3157203e72f0fcc4b2d9de672510895f6ce91611` and [Pages run 51839056926](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51839056926) as historical 43-control preview evidence across 1280, 390 and 320 pixels. These supplemental developer files have not been part of that historical check.

The existing [fourteenth browser suite](../tools/test-fourteenth-controls.cjs) verified initial horizontal at −120°, actual native legacy disabled, native selection of paired at 40° and exactly one input/change pair. It checked unknown value fallback, literal HTML-looking labels via textContent, duplicate option deletion, unavailable-only list yielding empty value and disabled select, reset and actual FormData/fieldset omission. Gallery page error/overflow assertions run across all widths.

## Regression matrix

| Condition | Assert |
| --- | --- |
| Default horizontal, four options | Value horizontal, native enabled selection and knob −120°; legacy visibly unavailable and disabled. |
| Select paired natively | Value paired; knob 40°; exactly one composed input/change pair. |
| Attempt disabled option | Native UI prevents choosing it; invalid property assignment uses first enabled fallback. |
| Malformed option array/JSON | Normalized option list empty; no enabled value, no fabricated fallback ID. |
| One enabled item | Exact selected ID and centered knob zero. |
| All options unavailable | Native select disabled, explanatory no-enabled state, named field omitted. |
| Duplicate IDs, literal <img> label | Dedupe, no image node or external request. |
| Programmatic replacement | Exposed fallback normalized immediately, no input/change; caller may explicitly reassign normalized ID to prevent raw old ID reappearing. |
| Native reset/fieldset disable/state restore | Initial valid ID or available fallback, native control disabled/omitted when fieldset disabled. |
| Independent instances | Different option arrays, labels and selected IDs do not cross. |

Open the new [consumer example](examples/consumer.html) from its served folder. Select a fictional view, read actual named FormData, switch to unavailable-only configuration, verify no field, restore defaults and reset. The consumer reads reset state in a next task after default reset action, and demonstrates the absence of synthetic user change when the application replaces options.

Use native keyboard/pointer and verify visible focus, 320/390px layout, long label wrapping, reduced motion and no page errors or overflow. The actual value and native option state are the authoritative test; check final knob angle after transition or with reduced motion. No real axis or equipment operation is involved.
