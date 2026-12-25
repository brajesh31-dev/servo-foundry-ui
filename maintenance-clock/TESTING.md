# Maintenance Clock verification

## Historical evidence

The source registry records commit `f21494aad3a3b8c9495285d85534925b30ab8e26` and [Pages run 51830418413](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51830418413) as the original hosted 28-control preview at 1280, 390 and 320 pixels. This evidence applies to that earlier source, not to the new supplemental declarations, documentation and consumer example.

The [ninth browser suite](../tools/test-ninth-controls.cjs) used an actual native time fill from 09:30 to 09:45, checked both dial digit texts, the exact SVG transforms 146.25 and 270 degrees and input/change payloads. It covers step mismatch, invalid 24:00, normalization of fractional seconds, overnight-native validity equivalence, disabled, reset and actual FormData with fieldset behavior. Equal native and host validity is an important assertion, not just a screenshot.

## Regression cases

| Input or action | Required behavior |
| --- | --- |
| 00:00 | Both pointers at 0; hour/minute 00; local value 00:00. |
| 09:45 | Hour pointer 146.25°, minute pointer 270°, exact event value. |
| 09:30:00.050 | Normalize to 09:30:00.05; fractional seconds included in pointer calculation, seconds window still 00 SEC. |
| 23:59:59.500 with step any | Normalize to 23:59:59.5; seconds display 59 SEC, no wrapping to 00:00 until explicit input. |
| 24:00, 12:60, malformed or missing digits | Empty; required yields valueMissing; no invented current time. |
| 09:37 under 08:00–18:00 step 900 | Retain 09:37 but native stepMismatch is true; host invalid. |
| min 22:00 / max 02:00 | Assert actual host validity equals actual native input validity for in/out-of-range samples; do not implement a parallel range engine. |
| Change step or bounds programmatically | Update native constraints and warning, preserve value if otherwise well formatted; no synthetic user event. |
| Native reset, state restore, disabled fieldset | Exact string restored/omitted as appropriate; no schedule side effect. |

Open the [consumer example](examples/consumer.html) from its served component folder. It starts with a local 23:30 value configured for the 22:00 to 02:00 overnight range. Try 23:37 at 900 second step, then select 60 second step and check actual validity before reading FormData. Check an empty required time. Try reset and confirm the initial time returns while the selected step configuration remains.

Test genuine keyboard focus and native input events, multiple independent instances, reduced-motion and 320px layout. Confirm host custom events are bubbling/composed and detail contains value/valid. Assert no page errors, overflow or external network requests. Because native time editor UI can vary by browser, assert the public value, validity and exact derived state rather than a screenshot of a specific picker.
