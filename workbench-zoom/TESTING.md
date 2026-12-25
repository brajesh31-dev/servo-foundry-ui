# Workbench Zoom verification

## Historical source evidence

The registry identifies commit `3157203e72f0fcc4b2d9de672510895f6ce91611` and [Pages run 51839056926](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51839056926) as historical 43-control source preview evidence at 1280, 390 and 320px. This declaration, documentation and consumer example need a separate hosted check.

The [fourteenth browser suite](../tools/test-fourteenth-controls.cjs) checked actual initial scale1, native ArrowRight to125 with exact SVG scale1.25, native End to300 with scale3, and ordered input/change payloads. It exercised min50/max500/step40, effective max490 and requested200 snapping to210, then scale0.5 at50. It confirmed native disable, reset, exact FormData and disabled fieldset omission plus gallery page errors/overflow at three widths.

## Regression matrix

| Action | Assert |
| --- | --- |
| Initial 100% | Sheet transform translate(250 121) scale(1) translate(-250 -121); stationary viewer clip. |
| Native ArrowRight with step25 | Percent125; actual scale1.25 and rail movement, one input/change. |
| Native End default | Percent300, scale3, final knob x427.5. |
| Native Home | First reachable percentage and knob x72.5. |
| min50, max500, step40 | Effective max490; requested200 snaps210, transform scale2.1. |
| Configure50 then set50 | Actual scale0.5, original sheet remains same graphic. |
| Degenerate range | Single value, left knob, no invalid scale/NaN. |
| Programmatic bounds/value | Update native input and transform silently; actual current lattice respected. |
| Two instances | Each zoom operates its own embedded print and clipping; no shared IDs/state. |
| Disabled/fieldset/reset/state restore | Native range disabled, named value omitted, initial normalized value restored. |

Open the [consumer example](examples/consumer.html) and use the native range via pointer and keyboard. Read actual named FormData, set custom bounds using the explicit application button, inspect the effective maximum and change the zoom. Reset restores initial percentage under current bounds; consumer reads in the next task after native default reset.

Inspect the clip path and housing before/after, and the actual sheet's transform rather than using a screenshot to infer magnification. Verify high zoom is visibly cropped by the same stationary viewport and no media is loaded. Test 320/390 widths, visible focus, reduced motion, no page errors or overflow. No camera or actual calibration is involved.
