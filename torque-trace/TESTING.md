# Torque Trace verification

The [eleventh interaction suite](../tools/test-eleventh-controls.cjs) exercised the original chart at 1280, 390 and 320 CSS pixels in [Pages run 51834226986](https://github.com/brajesh31-dev/servo-foundry-ui/actions/runs/51834226986). That historical evidence does not verify the new declaration and consumer example.

| Scenario | Expected actual observation |
| --- | --- |
| Samples [0,10,20], index1 | value10; polyline 44,174 / 200,111 / 356,48; probe x200 |
| End then Home | index2/value20 then index0/value0; native input/change pairs |
| Negative and positive series | index99 clamps to final actual sample |
| Constant series | selected dot and trace at middle ordinate111 |
| Single sample | centered x200, native range disabled |
| Returned array mutation | later getter still exposes original retained values |
| Reset after data replacement | initial captured index, clamped to current data |
| Disabled | native range unavailable, retained value and geometry |

Test the new consumer independently: first data set can change without affecting the second. The singleton action disables only its range; restoring the source returns the initial index. Confirm native keyboard, exact consumer output, programmatic event silence, narrow viewport, reduced motion and no page exceptions. The automated Chromium matrix is not a universal browser or assistive technology certification.
