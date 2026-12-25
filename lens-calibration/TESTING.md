# Lens Calibration verification

## Historical source evidence

The registry identifies commit `6dc222816c688dffc14d80db5a5f397376e1f65c` and [Pages run 51834226986](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51834226986) as historical 34-control preview evidence across widths 1280, 390 and 320. The additional declaration, making-of, testing guide and consumer page are new work and require separate compiler/browser verification.

The existing [tenth browser suite](../tools/test-tenth-controls.cjs) inspected the actual SVG clip width at 50%, used the native range Home/End for 0/100%, checked the clip geometry and moved ArrowLeft to 95% with a matching complementary aria-valuetext. The exact six input/change payloads were asserted. The suite also verifies unsupported step 7 falling back to 1, explicit value 42, disabled input, reset, actual FormData and disabled fieldset omission, no page errors and no document overflow.

## Regression matrix

| Interaction or configuration | Assert |
| --- | --- |
| Start 50% | Actual clip width approximately 220 logical px; handle x approximately 250; readout 50/50. |
| Home / End | Clip width 0/440; handle x 30/470; only one layer at each endpoint. |
| ArrowLeft from 100 with step5 | Actual value95; aria-valuetext 95% calibrated, 5% unaligned. |
| Pointer over comparison track | Real value changes and actual divider/clip follow; no image layer displacement. |
| Invalid step7, then set value42 | Effective step1 and value42, silent property assignment. |
| Invalid/nonfinite or out-of-range value | Fallback50 or endpoint clamp, then snap within effective step. |
| Programmatic value assignment | No artificial user input/change; SVG geometry and text still update. |
| Native disable / outer fieldset | Slider disabled, no user edit, field omitted from FormData. |
| Form reset and state restore | Initial normalized percentage restored under current step; independent instances unaffected. |

Compare floating-point clip widths and carriage positions with a small tolerance, not exact decimal formatting. The artwork layer count and shared window geometry should remain unchanged throughout edits. Confirm the SVG contains two code-authored specimen groups and no image/media request.

Open the [consumer example](examples/consumer.html) from its served directory. Try native keyboard and pointer input, observe preview/commit messages, read actual named FormData and reset. Check 320px and 390px widths, visible focus, reduced motion, no horizontal overflow and no uncaught page errors. Avoid claiming an actual calibrated optical result: the subjects are fictional.
