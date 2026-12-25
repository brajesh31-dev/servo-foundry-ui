# Accessibility and interaction verification

![Original diagram of native input, state, geometry and lifecycle](../art/servo-control-contract.svg)

This guide records how to evaluate actual control usability. It is not a claim of universal conformance or certification. The functional automated browser gate is one layer of testing; users of assistive technologies, touch devices and diverse browser engines still deserve evaluation.

## A meaningful test matrix

| Surface | What to inspect | Examples |
| --- | --- | --- |
| Native input | Accessible role and name; keyboard interaction; disabled state | Gear Ratio radio choices, Paint Cartridge color input, Workcell Selector tabs |
| Actual data | Exact property, event payload and named FormData | Tool Tagger repeated values, Shift Drum literal calendar date, Routing Matrix edges |
| Visual mechanism | Geometry follows the normalized value, not a separate fake animation | Optic Gantry carriage, Joint Envelope interval, Torque Trace cursor |
| Lifecycle | Reset, independent instances, disabled fieldset, focus restoration | Control Tray menu, Vent Hood disclosure, Inspection Timer |

## Keyboard and focus

1. Traverse the actual gallery at a narrow width using Tab and Shift+Tab. Focus should be visible and remain in logical order.
2. Use the documented native control semantics: Space toggles a radio or checkbox; arrow keys adjust a range; Enter or Space activates a native button. Do not invent shortcuts for controls that do not advertise them.
3. Verify that custom movement supports a keyboard alternative. Joint Envelope supplies distinct native start and end ranges; the gimbal supplies two native axis ranges.
4. For a menu, Escape returns focus to the trigger. Moving outside must not steal focus from the next target. For a disclosure, programmatic closing restores focus when a slotted child would become hidden.
5. Disabled means non-interactive and, where form-associated, excluded data. A dimmed appearance alone is insufficient.

## Text, shape and state

Read status labels alongside artwork. A range must expose its current value; a status flag must have actual text; a graph must present committed connections by name. Text should be literal rather than interpreted as HTML. Accessible labels should describe what a control does, not only the fictional mechanism.

A masked sample field is a demonstration of native display masking, not encryption or authentication. Avoid entering real secrets in sample controls. A fictional timer does not guarantee notification delivery if the browser is suspended.

## Motion and geometry

System reduced motion is exercised by the hosted browser gate at 320 CSS pixels. Verify the underlying value, form data, and event still change when decorative transitions disappear. Where motion is essential to the metaphor (a cursor, physical lever or chart), its final geometry must represent the actual normalized state.

Do not rely on color as the sole selected-state indicator. Printed labels, visible focus, distinct shapes and checked or expanded semantics provide redundant information.

## Native form and validation

Use a real form; inspect named FormData, reset and disabled fieldset behavior. Check empty values, boundary cases and actual invalid states. A custom element's validation and its visible hint should agree. The application must validate at its own trust boundary even when the component reports valid local input.

## Verification procedure

Refer to [TESTING.md](TESTING.md) for exact historical Actions runs and [the Pages workflow](../.github/workflows/pages.yml) for currently executed suites. Check 1280, 390 and 320 CSS pixel layouts with no horizontal overflow and no page exceptions. Follow failures to the specific control or test; do not drop assertions merely to obtain a green badge.

Additional manual work should include actual touch hardware, browser-engine diversity and assistive technology review with people who use those tools. Record limitations explicitly rather than extrapolating from one automated Chromium run.
